/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
/**
 * PDF Extraction Web Worker
 * 
 * Runs 100% in the browser:
 * - Extracts text from digital PDFs using pdfjs-dist
 * - Returns text chunks optimized for Gemini API (2-page chunks)
 * 
 * Note: OCR for scanned PDFs will be added in a future update
 */

import * as pdfjsLib from "pdfjs-dist";

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

// ─── Types ────────────────────────────────────────────────────────────────────

interface WorkerMessage {
  type: "EXTRACT_PDF";
  fileBuffer: ArrayBuffer;
  maxPages: number;
  maxChars: number;
  password?: string;
}

interface ProgressMessage {
  type: "DOWNLOAD_PROGRESS" | "PAGE_PROGRESS";
  page?: number;
  total?: number;
  percent?: number;
}

interface ChunkMessage {
  type: "TEXT_CHUNK";
  chunk: string;
  chunkIndex: number;
  totalChunks: number;
  pages: number;
}

interface ErrorMessage {
  type: "ERROR";
  error: string;
  code?: string;
}

interface CompleteMessage {
  type: "COMPLETE";
  totalText: string;
  totalPages: number;
  chunks: string[];
}

type WorkerResponse = ProgressMessage | ChunkMessage | ErrorMessage | CompleteMessage;

// ─── PDF Text Extraction ──────────────────────────────────────────────────────

async function extractTextFromPDF(
  fileBuffer: ArrayBuffer,
  maxPages: number,
  maxChars: number,
  password?: string
): Promise<{ text: string; pages: number }> {
  const loadingTask = pdfjsLib.getDocument({
    data: fileBuffer,
    password: password || undefined,
  });

  const pdf = await loadingTask.promise;
  const pageCount = Math.min(pdf.numPages, maxPages);
  
  let fullText = "";

  for (let i = 1; i <= pageCount; i++) {
    postMessage({ type: "PAGE_PROGRESS", page: i, total: pageCount } as ProgressMessage);
    
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    
    // Extract text items and reconstruct layout with column separators
    const items = textContent.items as Array<{ str: string; transform: number[] }>;
    
    // Group items by Y coordinate (horizontal lines)
    const lineMap = new Map<number, Array<{ x: number; text: string }>>();
    
    for (const item of items) {
      const y = Math.round(item.transform[5]); // Y coordinate
      const x = Math.round(item.transform[4]); // X coordinate
      const text = item.str.trim();
      
      if (!text) continue;
      
      if (!lineMap.has(y)) {
        lineMap.set(y, []);
      }
      lineMap.get(y)!.push({ x, text });
    }
    
    // Sort lines top-to-bottom, sort items in each line left-to-right
    const sortedLines = Array.from(lineMap.entries())
      .sort((a, b) => b[0] - a[0]); // Higher Y = top of page
    
    let pageText = "";
    
    for (const [_y, lineItems] of sortedLines) {
      // Sort items in line by X coordinate
      lineItems.sort((a, b) => a.x - b.x);
      
      // Insert | separator for wide gaps (likely column boundaries)
      let lineText = "";
      for (let j = 0; j < lineItems.length; j++) {
        const item = lineItems[j];
        const nextItem = lineItems[j + 1];
        
        lineText += item.text;
        
        if (nextItem) {
          const gap = nextItem.x - item.x;
          // If gap is > 50 units, insert column separator
          if (gap > 50) {
            lineText += " | ";
          } else {
            lineText += " ";
          }
        }
      }
      
      pageText += lineText.trim() + "\n";
    }
    
    fullText += pageText;
    
    // Stop if we hit char limit
    if (fullText.length >= maxChars) {
      break;
    }
  }
  
  return { text: fullText, pages: pageCount };
}

// ─── Chunk Text for API ───────────────────────────────────────────────────────

function chunkText(text: string, chunkSize: number = 2): string[] {
  // Split by page breaks (double newlines or form feeds)
  const pages = text.split(/\n\n+|\f/).filter((p) => p.trim().length > 0);
  
  // Group into chunks of N pages
  const chunks: string[] = [];
  for (let i = 0; i < pages.length; i += chunkSize) {
    const chunk = pages.slice(i, i + chunkSize).join("\n\n");
    chunks.push(chunk);
  }
  
  return chunks;
}

// ─── Main Worker Handler ──────────────────────────────────────────────────────

self.onmessage = async (e: MessageEvent<WorkerMessage>) => {
  const { type, fileBuffer, maxPages, maxChars, password } = e.data;

  if (type !== "EXTRACT_PDF") {
    postMessage({ type: "ERROR", error: "Invalid message type" } as ErrorMessage);
    return;
  }

  try {
    // Extract digital text from PDF
    console.log(`[Worker] Starting PDF extraction (max ${maxPages} pages, ${maxChars} chars)`);
    const result = await extractTextFromPDF(fileBuffer, maxPages, maxChars, password);
    
    console.log(`[Worker] Extracted ${result.text.length} chars from ${result.pages} pages`);
    
    // Check if we got enough text
    if (result.text.trim().length < 100) {
      postMessage({
        type: "ERROR",
        error: "Could not extract enough text from PDF. It may be a scanned image (OCR coming soon!)",
        code: "insufficient_text",
      } as ErrorMessage);
      return;
    }
    
    // Chunk text for API (2-page chunks)
    const chunks = chunkText(result.text, 2);
    console.log(`[Worker] Split into ${chunks.length} chunks`);
    
    // Send chunks back to main thread
    for (let i = 0; i < chunks.length; i++) {
      postMessage({
        type: "TEXT_CHUNK",
        chunk: chunks[i],
        chunkIndex: i,
        totalChunks: chunks.length,
        pages: result.pages,
      } as ChunkMessage);
    }
    
    // Send completion message
    postMessage({
      type: "COMPLETE",
      totalText: result.text,
      totalPages: result.pages,
      chunks,
    } as CompleteMessage);
    
  } catch (err: any) {
    console.error("[Worker] Extraction failed:", err);
    
    let errorCode = "extraction_failed";
    let errorMessage = "Failed to read PDF";
    
    if (err?.message?.includes("password")) {
      errorCode = "password_required";
      errorMessage = "This PDF is password protected";
    }
    
    postMessage({
      type: "ERROR",
      error: errorMessage,
      code: errorCode,
    } as ErrorMessage);
  }
};

export {};
