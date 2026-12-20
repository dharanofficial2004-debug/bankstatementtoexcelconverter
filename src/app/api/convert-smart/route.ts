import { NextRequest, NextResponse } from "next/server";
import { parseStatementChunk } from "@/lib/vertexGemini";

/**
 * Smart PDF Converter API
 * 
 * TEMPORARY: Accepts plain text instead of PDF to bypass PDF parsing issues
 * Flow:
 * 1. Upload text content (extracted elsewhere)
 * 2. Send to Gemini for structuring  
 * 3. Return structured transactions
 */

export const maxDuration = 60;
export const dynamic = "force-dynamic";

interface Transaction {
  date: string;
  description: string;
  debit: string;
  credit: string;
  balance: string;
}

function formatTextWithColumns(text: string): string {
  // Add column separators for wide gaps
  const lines = text.split('\n');
  return lines.map(line => {
    return line.replace(/\s{3,}/g, ' | ');
  }).join('\n');
}

// ─── Main Handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    // Accept either form data with text or JSON
    let extractedText = "";
    
    const contentType = req.headers.get("content-type") || "";
    
    if (contentType.includes("application/json")) {
      const body = await req.json();
      extractedText = body.text || "";
    } else {
      const formData = await req.formData();
      extractedText = (formData.get("text") as string) || "";
    }

    console.log(`\n${"=".repeat(80)}`);
    console.log(`[Convert] Processing text input`);
    console.log(`${"=".repeat(80)}\n`);

    console.log(`\n${"─".repeat(80)}`);
    console.log(`[Convert] ✓ RECEIVED ${extractedText.length} CHARACTERS`);
    console.log(`${"─".repeat(80)}`);
    console.log(`[Convert] INPUT TEXT (first 1000 chars):\n`);
    console.log(extractedText.substring(0, 1000));
    if (extractedText.length > 1000) {
      console.log(`\n... (${extractedText.length - 1000} more chars)`);
    }
    console.log(`\n${"─".repeat(80)}\n`);

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json(
        { error: "Insufficient text provided (need at least 50 characters)" },
        { status: 400 }
      );
    }

    // ─── Step 1: Format Text with Column Detection ───────────────────────────

    const formattedText = formatTextWithColumns(extractedText);

    // ─── Step 2: Send to Gemini for Structuring ──────────────────────────────

    console.log("[Convert] Sending to Gemini for structuring...");
    
    const result = await parseStatementChunk(formattedText);
    
    console.log(`\n${"─".repeat(80)}`);
    console.log(`[Convert] ✓ GEMINI RESPONSE`);
    console.log(`${"─".repeat(80)}`);
    console.log(`[Convert] GEMINI OUTPUT:\n`);
    console.log(result.text);
    console.log(`\n${"─".repeat(80)}\n`);
    
    // Parse JSON response
    const parsed = JSON.parse(result.text);
    
    if (!parsed.rows || !Array.isArray(parsed.rows)) {
      return NextResponse.json(
        { error: "Failed to parse transactions from Gemini response" },
        { status: 500 }
      );
    }

    // ─── Step 3: Format Response ──────────────────────────────────────────────

    // Convert 2D array to transaction objects
    const transactions: Transaction[] = parsed.rows.map((row: string[]) => ({
      date: row[0] || "",
      description: row[1] || "",
      debit: row[2] || "",
      credit: row[3] || "",
      balance: row[4] || "",
    }));

    console.log(`[Convert] ✓ Successfully parsed ${transactions.length} transactions\n`);

    return NextResponse.json({
      success: true,
      transactions,
      metadata: {
        extractedChars: formattedText.length,
        transactionCount: transactions.length,
      },
    });

  } catch (error) {
    console.error("\n[Convert] ❌ ERROR:", error);
    console.error(`${"=".repeat(80)}\n`);
    
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Conversion failed",
        details: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
