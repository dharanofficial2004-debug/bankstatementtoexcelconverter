import { NextRequest, NextResponse } from "next/server";
import { resolveIdentity, withIdentityHeaders } from "@/lib/identity";
import { parseStatementChunk } from "@/lib/vertexGemini";
import { customerMessage } from "@/lib/customerErrors";
import { LIMITS, allowRate } from "@/lib/rateLimit";
import crypto from "crypto";

export const dynamic = "force-dynamic";
export const maxDuration = 10; // Should finish in 2-3s, 10s max

// ─── Helper: Parse 2D Array Rows into Transaction Objects ────────────────────

interface ParsedResponse {
  bank_name?: string;
  currency_symbol?: string;
  uncertainty?: boolean;
  notices?: string[];
  rows?: string[][];
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  debit: string;
  credit: string;
  balance: string;
  cheque_number: string;
  category: string;
  uncertain?: string;
}

function categorizeDescription(desc: string): string | null {
  const lower = desc.toLowerCase();
  if (/\bupi\b/.test(lower)) return "UPI";
  if (/\b(neft|imps|rtgs)\b/.test(lower)) return "Bank Transfer";
  return null;
}

function parseRows(rows: string[][]): Transaction[] {
  return rows.map((row) => {
    // Row format: [date, description, debit, credit, balance, cheque_number, uncertain]
    const [date, description, debitStr, creditStr, balanceStr, chequeNumber, uncertainStr] = row;
    
    const debitVal = parseFloat(debitStr) || 0;
    const creditVal = parseFloat(creditStr) || 0;
    const balanceVal = parseFloat(balanceStr) || 0;
    
    return {
      id: crypto.randomUUID(),
      date: String(date || ""),
      description: String(description || "Transaction"),
      debit: debitVal > 0 
        ? debitVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
      credit: creditVal > 0 
        ? creditVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
      balance: balanceVal !== 0 
        ? balanceVal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "",
      cheque_number: String(chequeNumber || ""),
      category: categorizeDescription(description) || "",
      uncertain: uncertainStr === "true" ? "true" : undefined,
    };
  });
}

// ─── API Route ────────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const { identity, setCookie } = await resolveIdentity(request);
    const body = await request.json();
    const chunkText = typeof body.chunkText === "string" ? body.chunkText : "";

    // Validate input
    if (!chunkText.trim()) {
      return NextResponse.json(
        { ok: false, error: customerMessage("convert_failed") },
        { status: 400 }
      );
    }

    // Hard limit: 15,000 chars max
    if (chunkText.length > 15_000) {
      return NextResponse.json(
        { ok: false, error: "Text chunk too large (max 15,000 chars)" },
        { status: 400 }
      );
    }

    // Rate limit
    const parseOk = await allowRate(
      `parse:${identity.ownerType}:${identity.ownerId}`,
      LIMITS.convertHour.window,
      LIMITS.convertHour.max * 10 // Allow more parse calls since they're chunked
    );
    
    if (!parseOk) {
      return withIdentityHeaders(
        NextResponse.json(
          { ok: false, error: customerMessage("too_many"), code: "too_many" },
          { status: 429 }
        ),
        setCookie
      );
    }

    // Call Gemini
    let parsed: ParsedResponse;
    let usage: {
      input_tokens: number | null;
      output_tokens: number | null;
      total_tokens: number | null;
      cached_tokens: number | null;
      thinking_tokens: number | null;
      raw: unknown;
    };
    
    try {
      const result = await parseStatementChunk(chunkText);
      parsed = JSON.parse(result.text);
      usage = result.usage;
    } catch (err) {
      console.error("[parse] Gemini call failed:", err);
      return withIdentityHeaders(
        NextResponse.json(
          { ok: false, error: customerMessage("convert_failed"), code: "convert_failed" },
          { status: 502 }
        ),
        setCookie
      );
    }

    // Validate response has rows
    if (!Array.isArray(parsed?.rows) || parsed.rows.length === 0) {
      return withIdentityHeaders(
        NextResponse.json(
          { ok: false, error: "No transactions found in this chunk", code: "no_transactions" },
          { status: 422 }
        ),
        setCookie
      );
    }

    // Parse 2D array rows into transaction objects
    const transactions = parseRows(parsed.rows);

    // Return normalized response
    return withIdentityHeaders(
      NextResponse.json({
        ok: true,
        bank_name: parsed.bank_name || "",
        currency_symbol: parsed.currency_symbol || "₹",
        transactions,
        notices: Array.isArray(parsed.notices) ? parsed.notices : [],
        usage: {
          input_tokens: usage.input_tokens,
          output_tokens: usage.output_tokens,
          total_tokens: usage.total_tokens,
        },
      }),
      setCookie
    );
  } catch (err) {
    console.error("[parse] Exception:", err);
    return NextResponse.json(
      { ok: false, error: customerMessage("server_busy") },
      { status: 503 }
    );
  }
}
