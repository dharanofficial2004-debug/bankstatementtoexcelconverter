import "server-only";
import crypto from "crypto";
import { SignJWT, importPKCS8 } from "jose";
import { supabaseAdmin } from "./supabaseServer";

export const VERTEX_MODEL = "gemini-2.5-flash-lite";
export const VERTEX_LOCATION = "global";
export const PRICING_VERSION = "gemini-2.5-flash-lite:2026-06-01";

export async function getVertexAccessToken(): Promise<string> {
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKeyRaw = process.env.GOOGLE_PRIVATE_KEY;
  if (!serviceAccountEmail || !privateKeyRaw) {
    throw new Error("vertex_unconfigured");
  }
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n").replace(/\\r/g, "").trim();
  const now = Math.floor(Date.now() / 1000);
  const key = await importPKCS8(privateKey, "RS256");
  const jwt = await new SignJWT({ scope: "https://www.googleapis.com/auth/cloud-platform" })
    .setProtectedHeader({ alg: "RS256" })
    .setIssuer(serviceAccountEmail)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key);

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!tokenRes.ok) throw new Error("vertex_token_failed");
  const { access_token } = await tokenRes.json();
  return access_token as string;
}

export function estimateCostUsd(inputTokens: number | null, outputTokens: number | null): number | null {
  if (inputTokens == null && outputTokens == null) return null;
  const input = inputTokens ?? 0;
  const output = outputTokens ?? 0;
  return (input / 1_000_000) * 0.10 + (output / 1_000_000) * 0.40;
}

export interface GeminiCallResult {
  text: string;
  usage: {
    input_tokens: number | null;
    output_tokens: number | null;
    total_tokens: number | null;
    cached_tokens: number | null;
    thinking_tokens: number | null;
    raw: unknown;
  };
  providerResponseId: string | null;
  finishReason: string | null;
}

const PARSE_PROMPT = `You are a passive text parser. Organize the statement text into the JSON schema.

CRITICAL RULES:
- Do NOT modify, re-calculate, scale, or assume decimal positions
- If a row reads '2.00', the amount MUST be 2.00 exactly
- Output plain numeric strings ONLY for debit, credit, and balance (no commas, no currency symbols, no Cr/Dr suffixes, e.g. "48501.00", not "48,501.00 Cr")
- Preserve the complete transaction description: if a description wraps across multiple lines in the statement, merge all lines into the full description without truncating
- Preserve the running balance on every row where a balance is printed in the statement (only leave balance "" if the statement does not print one for that row)
- Extract Cheque Number if present, otherwise leave empty string ""
- Do NOT invent transactions - if unreadable, omit it
- OUTPUT STRICTLY VALID JSON ONLY

Each transaction row MUST be an exact 7-element array: [date, description, debit, credit, balance, cheque_number, uncertain]
- uncertain should be "true" or "false" string (not boolean)`;

export async function parseStatementChunk(text: string): Promise<GeminiCallResult> {
  const project = process.env.GOOGLE_CLOUD_PROJECT_ID || "";
  if (!project) throw new Error("vertex_unconfigured");
  const accessToken = await getVertexAccessToken();
  const vertexUrl = `https://aiplatform.googleapis.com/v1/projects/${project}/locations/${VERTEX_LOCATION}/publishers/google/models/${VERTEX_MODEL}:generateContent`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 55000);

  const callStart = Date.now();
  console.log("\n┌─────────────────────────────────────────────");
  console.log(`│ 🤖 GEMINI API CALL`);
  console.log(`│ Model   : ${VERTEX_MODEL}`);
  console.log(`│ Location: ${VERTEX_LOCATION}`);
  console.log(`│ Input   : ${text.length.toLocaleString()} chars`);
  console.log(`│ Time    : ${new Date().toISOString()}`);
  console.log("└─────────────────────────────────────────────");

  try {
    const response = await fetch(vertexUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${PARSE_PROMPT}\n\nExtract transactions from this bank statement:\n\n${text}` }] }],
        generationConfig: {
          temperature: 0,
          thinkingConfig: { thinkingBudget: 0 }, // Disable thinking tokens for faster response
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              bank_name: { type: "STRING" },
              currency_symbol: { type: "STRING" },
              uncertainty: { type: "BOOLEAN" },
              notices: { type: "ARRAY", items: { type: "STRING" } },
              rows: {
                type: "ARRAY",
                description: "Each row is [date, description, debit, credit, balance, cheque_number, uncertain]",
                items: {
                  type: "ARRAY",
                  items: { type: "STRING" },
                },
              },
            },
            required: ["bank_name", "currency_symbol", "rows"],
          },
        },
      }),
    });

    const durationMs = Date.now() - callStart;

    if (!response.ok) {
      const errText = await response.text();
      console.log("\n┌─────────────────────────────────────────────");
      console.log(`│ ❌ GEMINI API ERROR`);
      console.log(`│ Status  : ${response.status} ${response.statusText}`);
      console.log(`│ Duration: ${durationMs}ms`);
      console.log(`│ Body    : ${errText.slice(0, 200)}`);
      console.log("└─────────────────────────────────────────────\n");
      const err = new Error(`vertex_http_${response.status}`);
      (err as Error & { body?: string }).body = errText.slice(0, 300);
      throw err;
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!content) throw new Error("vertex_empty");

    const meta = data.usageMetadata || {};
    const input = typeof meta.promptTokenCount === "number" ? meta.promptTokenCount : null;
    const output = typeof meta.candidatesTokenCount === "number" ? meta.candidatesTokenCount : null;
    const total =
      typeof meta.totalTokenCount === "number"
        ? meta.totalTokenCount
        : input != null && output != null
          ? input + output
          : null;
    const cached = typeof meta.cachedContentTokenCount === "number" ? meta.cachedContentTokenCount : null;
    const thinking = typeof meta.thoughtsTokenCount === "number" ? meta.thoughtsTokenCount : null;
    const finishReason = data.candidates?.[0]?.finishReason || null;
    const costUsd = estimateCostUsd(input, output);

    // Parse response to count transactions
    let txCount = 0;
    try { 
      const parsed = JSON.parse(content);
      txCount = (parsed?.rows?.length) ?? 0;
    } catch { /* ignore */ }

    console.log("\n┌─────────────────────────────────────────────");
    console.log(`│ ✅ GEMINI API RESPONSE`);
    console.log(`│ Duration     : ${durationMs}ms`);
    console.log(`│ Finish reason: ${finishReason}`);
    console.log(`│ ─── Tokens ───────────────────────────────`);
    console.log(`│ Input tokens : ${input ?? "n/a"}`);
    console.log(`│ Output tokens: ${output ?? "n/a"}`);
    console.log(`│ Total tokens : ${total ?? "n/a"}`);
    if (cached)   console.log(`│ Cached tokens: ${cached}`);
    if (thinking) console.log(`│ Think tokens : ${thinking}`);
    console.log(`│ ─── Result ───────────────────────────────`);
    console.log(`│ Transactions : ${txCount}`);
    console.log(`│ Output chars : ${content.length.toLocaleString()}`);
    console.log(`│ Est. cost    : $${costUsd?.toFixed(6) ?? "n/a"}`);
    console.log("└─────────────────────────────────────────────\n");

    return {
      text: content,
      usage: {
        input_tokens: input,
        output_tokens: output,
        total_tokens: total,
        cached_tokens: cached,
        thinking_tokens: thinking,
        raw: meta,
      },
      providerResponseId: data.responseId || data.candidates?.[0]?.index != null ? String(data.responseId || "") : null,
      finishReason,
    };
  } catch (err) {
    const durationMs = Date.now() - callStart;
    if ((err as Error).message !== "vertex_empty" && !(err as Error).message.startsWith("vertex_http_")) {
      console.log("\n┌─────────────────────────────────────────────");
      console.log(`│ ❌ GEMINI API EXCEPTION`);
      console.log(`│ Duration: ${durationMs}ms`);
      console.log(`│ Error   : ${(err as Error).message}`);
      console.log("└─────────────────────────────────────────────\n");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function recordAttempt(row: Record<string, unknown>): Promise<string | null> {
  if (!supabaseAdmin) {
    console.error("[gemini_attempts] supabaseAdmin is not configured");
    return null;
  }
  const { data, error } = await supabaseAdmin.from("gemini_attempts").insert(row).select("id").single();
  if (error) {
    console.error("[gemini_attempts] insert failed:", error.code, error.message, error.details);
    return null;
  }
  return data?.id ?? null;
}

export async function completeAttempt(id: string | null, patch: Record<string, unknown>) {
  if (!supabaseAdmin || !id) return;
  const { error } = await supabaseAdmin.from("gemini_attempts").update(patch).eq("id", id);
  if (error) {
    console.error("[gemini_attempts] update failed:", error.code, error.message, error.details);
  }
}

export function newIdempotencyKey(jobId: string, chunkSeq: number, attempt: number) {
  return crypto.createHash("sha256").update(`${jobId}:${chunkSeq}:${attempt}`).digest("hex").slice(0, 32);
}

const OCR_PROMPT = `Extract ALL visible text from this scanned bank statement page accurately, preserving every row, date, description, debit amount, credit amount, balance, and cheque number line by line.
Do NOT modify, round, or invent numbers. Output plain text only.`;

/**
 * OCR a single scanned PDF page or image using Vertex AI Gemini Vision.
 * Feed the returned `text` into `parseStatementChunk(text)` to get the
 * standard structured transaction JSON array.
 */
export async function ocrPageImageWithGemini(
  base64Data: string,
  mimeType: string = "image/png",
  tracking?: {
    jobId?: string;
    ownerType?: "user" | "guest";
    ownerId?: string;
  }
): Promise<GeminiCallResult> {
  const project = process.env.GOOGLE_CLOUD_PROJECT_ID || "";
  if (!project) throw new Error("vertex_unconfigured");
  const accessToken = await getVertexAccessToken();
  const vertexUrl = `https://aiplatform.googleapis.com/v1/projects/${project}/locations/${VERTEX_LOCATION}/publishers/google/models/${VERTEX_MODEL}:generateContent`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 55000);

  const cleanBase64 = base64Data.includes(",") ? base64Data.split(",")[1] : base64Data;
  const attemptId = tracking
    ? await recordAttempt({
        job_id: tracking.jobId ?? null,
        owner_type: tracking.ownerType ?? null,
        owner_id: tracking.ownerId ?? null,
        attempt_no: 1,
        operation: "ocr_page_vision",
        model: VERTEX_MODEL,
        location: VERTEX_LOCATION,
        endpoint: "generateContent",
        status: "started",
        pricing_version: PRICING_VERSION,
      })
    : null;
  const callStart = Date.now();

  try {
    const response = await fetch(vertexUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              { text: OCR_PROMPT },
              {
                inlineData: {
                  mimeType,
                  data: cleanBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });

    const durationMs = Date.now() - callStart;
    if (!response.ok) {
      const errText = await response.text();
      await completeAttempt(attemptId, {
        status: "failed",
        ended_at: new Date().toISOString(),
        duration_ms: durationMs,
        sanitized_error: `vertex_http_${response.status}`,
      });
      const err = new Error(`vertex_http_${response.status}`);
      (err as Error & { body?: string }).body = errText.slice(0, 300);
      throw err;
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    const meta = data.usageMetadata || {};
    const input = typeof meta.promptTokenCount === "number" ? meta.promptTokenCount : null;
    const output = typeof meta.candidatesTokenCount === "number" ? meta.candidatesTokenCount : null;
    const total =
      typeof meta.totalTokenCount === "number"
        ? meta.totalTokenCount
        : input != null && output != null
          ? input + output
          : null;
    const cached = typeof meta.cachedContentTokenCount === "number" ? meta.cachedContentTokenCount : null;
    const thinking = typeof meta.thoughtsTokenCount === "number" ? meta.thoughtsTokenCount : null;
    const finishReason = data.candidates?.[0]?.finishReason || null;
    const costUsd = estimateCostUsd(input, output);
    const providerResponseId = data.responseId ? String(data.responseId) : null;

    await completeAttempt(attemptId, {
      status: "succeeded",
      ended_at: new Date().toISOString(),
      duration_ms: durationMs,
      input_tokens: input,
      output_tokens: output,
      total_tokens: total,
      cached_tokens: cached,
      thinking_tokens: thinking,
      raw_usage: meta,
      estimated_cost_usd: costUsd,
      finish_reason: finishReason,
      provider_response_id: providerResponseId,
    });

    return {
      text: content,
      usage: {
        input_tokens: input,
        output_tokens: output,
        total_tokens: total,
        cached_tokens: cached,
        thinking_tokens: thinking,
        raw: meta,
      },
      providerResponseId,
      finishReason,
    };
  } catch (err) {
    if (attemptId && !(err instanceof Error && err.message.startsWith("vertex_http_"))) {
      await completeAttempt(attemptId, {
        status: "failed",
        ended_at: new Date().toISOString(),
        duration_ms: Date.now() - callStart,
        sanitized_error: (err instanceof Error ? err.message : "failed").slice(0, 120),
      });
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
