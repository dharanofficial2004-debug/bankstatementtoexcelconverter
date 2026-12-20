/**
 * Standalone PDF + OCR Worker (loaded from /public)
 * Loads all dependencies from CDN to avoid webpack bundling issues
 */

// Load PDF.js legacy build from cdnjs
importScripts('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');

// Set worker source
if (typeof pdfjsLib !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

console.log('[PDF Worker] Loaded PDF.js from CDN', typeof pdfjsLib);

// ─── PDF Text Extraction ──────────────────────────────────────────────────────

async function extractTextFromPDF(fileBuffer, maxPages, maxChars) {
  const loadingTask = pdfjsLib.getDocument({ data: fileBuffer });
  const pdf = await loadingTask.promise;
  const pageCount = Math.min(pdf.numPages, maxPages);
  
  let fullText = '';

  for (let i = 1; i <= pageCount; i++) {
    self.postMessage({ type: 'PAGE_PROGRESS', page: i, total: pageCount });
    
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    
    // Extract text with column detection
    const lineMap = new Map();
    
    for (const item of textContent.items) {
      const y = Math.round(item.transform[5]);
      const x = Math.round(item.transform[4]);
      const text = item.str.trim();
      
      if (!text) continue;
      
      if (!lineMap.has(y)) {
        lineMap.set(y, []);
      }
      lineMap.get(y).push({ x, text });
    }
    
    const sortedLines = Array.from(lineMap.entries()).sort((a, b) => b[0] - a[0]);
    let pageText = '';
    
    for (const [_y, lineItems] of sortedLines) {
      lineItems.sort((a, b) => a.x - b.x);
      
      let lineText = '';
      for (let j = 0; j < lineItems.length; j++) {
        const item = lineItems[j];
        const nextItem = lineItems[j + 1];
        
        lineText += item.text;
        
        if (nextItem && (nextItem.x - item.x) > 50) {
          lineText += ' | ';
        } else if (nextItem) {
          lineText += ' ';
        }
      }
      
      pageText += lineText.trim() + '\n';
    }
    
    fullText += pageText;
    
    if (fullText.length >= maxChars) break;
  }
  
  return { text: fullText, pages: pageCount };
}

// ─── Chunk Text ───────────────────────────────────────────────────────────────

function chunkText(text, chunkSize = 2) {
  const pages = text.split(/\n\n+|\f/).filter(p => p.trim().length > 0);
  const chunks = [];
  
  for (let i = 0; i < pages.length; i += chunkSize) {
    chunks.push(pages.slice(i, i + chunkSize).join('\n\n'));
  }
  
  return chunks;
}

// ─── Message Handler ──────────────────────────────────────────────────────────

self.onmessage = async (e) => {
  const { type, fileBuffer, maxPages, maxChars } = e.data;

  if (type !== 'EXTRACT_PDF') {
    self.postMessage({ type: 'ERROR', error: 'Invalid message type' });
    return;
  }

  try {
    console.log(`[Worker] Extracting PDF (${maxPages} pages, ${maxChars} chars max)`);
    
    const result = await extractTextFromPDF(fileBuffer, maxPages, maxChars);
    
    if (result.text.trim().length < 100) {
      self.postMessage({
        type: 'ERROR',
        error: 'Could not extract enough text. This may be a scanned PDF.',
        code: 'insufficient_text'
      });
      return;
    }
    
    const chunks = chunkText(result.text, 2);
    console.log(`[Worker] Extracted ${result.text.length} chars, split into ${chunks.length} chunks`);
    
    for (let i = 0; i < chunks.length; i++) {
      self.postMessage({
        type: 'TEXT_CHUNK',
        chunk: chunks[i],
        chunkIndex: i,
        totalChunks: chunks.length,
        pages: result.pages
      });
    }
    
    self.postMessage({
      type: 'COMPLETE',
      totalText: result.text,
      totalPages: result.pages,
      chunks
    });
    
  } catch (err) {
    console.error('[Worker] Error:', err);
    self.postMessage({
      type: 'ERROR',
      error: err.message || 'Failed to extract PDF',
      code: 'extraction_failed'
    });
  }
};
