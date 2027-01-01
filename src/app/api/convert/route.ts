import { NextRequest, NextResponse } from "next/server";
import { resolveIdentity, withIdentityHeaders } from "@/lib/identity";
import { assertJobOwner } from "@/lib/jobs";
import { loadEntitlement, extractionLimits } from "@/lib/entitlements";
import {
  parseStatementChunk,
  recordAttempt,
  completeAttempt,
  estimateCostUsd,
  VERTEX_MODEL,
  VERTEX_LOCATION,
  PRICING_VERSION,
} from "@/lib/vertexGemini";
import { customerMessage } from "@/lib/customerErrors";
import { trackEvent } from "@/lib/analyticsServer";
import { supabaseAdmin } from "@/lib/supabaseServer";
import { LIMITS, allowRate } from "@/lib/rateLimit";
import crypto from "crypto";

export const dynamic = "force-dynamic";
// Sync Gemini call can take up to 55s — give it a 60s window
export const maxDuration = 60;

interface RawTx {
  date?: string;
  description?: string;
  debit?: number | string;
  credit?: number | string;
  balance?: number | string;
  cheque_number?: string;
  category?: string | null;
  uncertain?: boolean;
}

function parseNumericAmount(raw: number | string | undefined): number | null {
  if (raw === undefined || raw === null) return null;
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
  const cleaned = String(raw)
    .replace(/,/g, "")
    .replace(/[^\d.-]/g, "")
    .trim();
  if (!cleaned || cleaned === "-" || cleaned === ".") return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function formatTx(tx: RawTx, idx: number) {
  const debitVal = parseNumericAmount(tx.debit);
  const creditVal = parseNumericAmount(tx.credit);
  const balanceVal = parseNumericAmount(tx.balance);
  return {
    id: crypto.randomUUID(),
    date: String(tx.date || ""),
    description: String(tx.description || `Transaction ${idx + 1}`),
    debit:
      debitVal !== null && debitVal > 0
        ? debitVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
    credit:
      creditVal !== null && creditVal > 0
        ? creditVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
    balance:
      balanceVal !== null
        ? balanceVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
    cheque_number: tx.cheque_number ? String(tx.cheque_number) : "",
    category: tx.category ? String(tx.category) : "",
    uncertain: tx.uncertain ? "true" : undefined,
  };
}

export async function POST(request: NextRequest) {
  try {
    const { identity, setCookie } = await resolveIdentity(request);
    const body = await request.json();
    const jobId = typeof body.conversionId === "string" ? body.conversionId : "";
    const rawText = typeof body.text === "string" ? body.text : "";
    const pages = Number(body.pagesSubmitted) || 0;
    const kind = body.kind === "ocr" ? "ocr" : "text";

    if (!jobId || !rawText.trim()) {
      return NextResponse.json({ ok: false, error: customerMessage("convert_failed") }, { status: 400 });
    }

    // ── 1. Verify job ownership ────────────────────────────────────────────
    if (!supabaseAdmin) {
      return NextResponse.json({ ok: false, error: customerMessage("server_busy") }, { status: 503 });
    }
    const job = await assertJobOwner(jobId, identity);
    if (!job) {
      return NextResponse.json({ ok: false, error: customerMessage("convert_failed") }, { status: 404 });
    }
    // If already ready, just return success (idempotent)
    if (job.status === "ready") {
      return withIdentityHeaders(
        NextResponse.json({ ok: true, jobId, status: "ready" }),
        setCookie
      );
    }
    if (!["extract_authorized", "failed"].includes(job.status)) {
      return withIdentityHeaders(
        NextResponse.json({ ok: true, jobId, status: job.status }),
        setCookie
      );
    }

    // ── 2. Rate limit ──────────────────────────────────────────────────────
    const convertOk = await allowRate(
      `convert:${identity.ownerType}:${identity.ownerId}`,
      LIMITS.convertHour.window,
      LIMITS.convertHour.max
    );
    if (!convertOk) {
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("too_many"), code: "too_many", retryAfterSec: 30 }, { status: 429 }),
        setCookie
      );
    }

    // ── 3. Server-side entitlement check & text truncation ────────────────
    // This is the enforcement point — client cannot bypass this
    const ent = await loadEntitlement(identity);
    const limits = extractionLimits(ent, kind);

    // Reject if no entitlement at all (trial finished, no credits, not lifetime)
    if (ent.plan !== "lifetime" && ent.plan !== "monthly" && ent.paidCredits <= 0 && ent.trialFinished) {
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("trial_complete"), code: "trial_complete" }, { status: 402 }),
        setCookie
      );
    }

    // Hard-enforce page limit: reject if they submitted more pages than allowed
    if (pages > limits.maxPages) {
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("convert_failed"), code: "convert_failed" }, { status: 400 }),
        setCookie
      );
    }

    // Hard-enforce char limit: truncate text server-side — client cannot bypass
    const text = rawText.length > limits.maxChars
      ? rawText.slice(0, limits.maxChars)
      : rawText;

    // ── 4. Mark job as processing ──────────────────────────────────────────
    await supabaseAdmin
      .from("conversion_jobs")
      .update({
        status: "processing",
        progress_stage: "processing",
        extracted_text: text,
        extracted_char_count: text.length,
        pages_submitted: pages,
        extraction_kind: kind,
        updated_at: new Date().toISOString(),
      })
      .eq("id", jobId);

    // ── 5. Call Gemini synchronously & record token usage ──────────────────
    const attemptId = await recordAttempt({
      job_id: jobId,
      owner_type: identity.ownerType,
      owner_id: identity.ownerId,
      attempt_no: 1,
      operation: "parse_statement",
      model: VERTEX_MODEL,
      location: VERTEX_LOCATION,
      endpoint: "generateContent",
      status: "started",
      pricing_version: PRICING_VERSION,
    });
    const geminiStarted = Date.now();
    let parsed: { transactions?: RawTx[]; rows?: string[][]; bank_name?: string; currency_symbol?: string; notices?: string[] };
    try {
      const result = await parseStatementChunk(text);
      let raw: { transactions?: RawTx[]; rows?: string[][]; bank_name?: string; currency_symbol?: string; notices?: string[] };
      try {
        raw = JSON.parse(result.text);
      } catch {
        await completeAttempt(attemptId, {
          status: "invalid_json",
          ended_at: new Date().toISOString(),
          duration_ms: Date.now() - geminiStarted,
          input_tokens: result.usage.input_tokens,
          output_tokens: result.usage.output_tokens,
          total_tokens: result.usage.total_tokens,
          cached_tokens: result.usage.cached_tokens,
          thinking_tokens: result.usage.thinking_tokens,
          raw_usage: result.usage.raw,
          estimated_cost_usd: estimateCostUsd(result.usage.input_tokens, result.usage.output_tokens),
          sanitized_error: "invalid_json",
          finish_reason: result.finishReason,
          provider_response_id: result.providerResponseId,
        });
        throw new Error("invalid_json");
      }
      await completeAttempt(attemptId, {
        status: "succeeded",
        ended_at: new Date().toISOString(),
        duration_ms: Date.now() - geminiStarted,
        input_tokens: result.usage.input_tokens,
        output_tokens: result.usage.output_tokens,
        total_tokens: result.usage.total_tokens,
        cached_tokens: result.usage.cached_tokens,
        thinking_tokens: result.usage.thinking_tokens,
        raw_usage: result.usage.raw,
        estimated_cost_usd: estimateCostUsd(result.usage.input_tokens, result.usage.output_tokens),
        finish_reason: result.finishReason,
        provider_response_id: result.providerResponseId,
      });
      // Gemini returns rows: [[date, desc, debit, credit, balance, cheque, uncertain], ...]
      // Normalize to transactions array of objects
      if (Array.isArray(raw?.rows) && raw.rows.length > 0 && !Array.isArray(raw?.transactions)) {
        raw.transactions = (raw.rows as string[][]).map((row) => ({
          date: row[0] ?? "",
          description: row[1] ?? "",
          debit: row[2] ?? "",
          credit: row[3] ?? "",
          balance: row[4] ?? "",
          cheque_number: row[5] ?? "",
          uncertain: row[6] === "true",
        }));
      }
      parsed = raw;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "failed";
      if (msg !== "invalid_json") {
        await completeAttempt(attemptId, {
          status: "failed",
          ended_at: new Date().toISOString(),
          duration_ms: Date.now() - geminiStarted,
          sanitized_error: msg.slice(0, 120),
        });
      }
      await supabaseAdmin
        .from("conversion_jobs")
        .update({ status: "failed", progress_stage: "failed", last_error_code: "convert_failed", updated_at: new Date().toISOString() })
        .eq("id", jobId);
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("convert_failed"), code: "convert_failed" }, { status: 502 }),
        setCookie
      );
    }

    if (!Array.isArray(parsed?.transactions) || parsed.transactions.length === 0) {
      await supabaseAdmin
        .from("conversion_jobs")
        .update({ status: "failed", progress_stage: "failed", last_error_code: "convert_failed", updated_at: new Date().toISOString() })
        .eq("id", jobId);
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("convert_failed"), code: "convert_failed" }, { status: 422 }),
        setCookie
      );
    }

    const transactions = parsed.transactions.map((tx, i) => formatTx(tx, i));
    const resultPayload = {
      bank_detected: parsed.bank_name || "",
      currency_symbol: parsed.currency_symbol || "₹",
      transactions,
      notices: Array.isArray(parsed.notices) ? parsed.notices : [],
    };

    // ── 6. Write result & mark ready (direct update — no RPC needed) ────────
    const { error: writeErr } = await supabaseAdmin
      .from("conversion_jobs")
      .update({
        status: "ready",
        progress_stage: "ready",
        result_json: resultPayload,
        validation_notices: resultPayload.notices,
        lease_owner: null,
        lease_expires_at: null,
        extracted_text: null,
        result_expires_at: new Date(Date.now() + 90 * 24 * 60 * 60_000).toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", jobId);

    if (writeErr) {
      console.error("[convert] failed to write result for job", jobId, writeErr.message);
      return withIdentityHeaders(
        NextResponse.json({ ok: false, error: customerMessage("server_busy"), code: "server_busy" }, { status: 503 }),
        setCookie
      );
    }

    // ── 6b. Mark trial used / increment conversions_used on completion ──────
    if (identity.ownerType === "guest" && identity.guestSessionId) {
      await supabaseAdmin
        .from("guest_sessions")
        .update({ trial_used: true })
        .eq("id", identity.guestSessionId);
    } else if (identity.ownerType === "user" && identity.userId) {
      const { data: uRow } = await supabaseAdmin
        .from("user_usage")
        .select("conversions_used, paid_credits, trial_consumed_at")
        .eq("user_id", identity.userId)
        .maybeSingle();
      const prevUsed = Number(uRow?.conversions_used) || 0;
      const prevCredits = Number(uRow?.paid_credits) || 0;
      const patch: Record<string, unknown> = {
        user_id: identity.userId,
        conversions_used: prevUsed + 1,
      };
      if (limits.isTrial && !uRow?.trial_consumed_at) {
        patch.trial_consumed_at = new Date().toISOString();
      } else if (!limits.isTrial && ent.plan !== "lifetime" && ent.plan !== "monthly" && prevCredits > 0) {
        patch.paid_credits = Math.max(0, prevCredits - 1);
      }
      await supabaseAdmin.from("user_usage").upsert(patch, { onConflict: "user_id" });
    }

    // ── 7. Track event fire-and-forget ────────────────────────────────────
    trackEvent({
      eventType: "convert",
      request,
      ownerType: identity.ownerType,
      ownerId: identity.ownerId,
      userId: identity.userId ?? null,
      guestSessionId: identity.guestSessionId ?? null,
      metadata: { jobId, kind, pages, isTrial: limits.isTrial },
    });

    return withIdentityHeaders(
      NextResponse.json({ ok: true, jobId, status: "ready" }),
      setCookie
    );
  } catch {
    return NextResponse.json({ ok: false, error: customerMessage("server_busy") }, { status: 503 });
  }
}
