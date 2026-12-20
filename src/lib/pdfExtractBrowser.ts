/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * Browser-side PDF extraction
 * - Uses PDF.js for digital text
 * - Falls back to PaddleOCR for scanned PDFs
 */

export async function extractPdfText(file: File, onProgress?: (page: number, total: number) => void): Promise<{ text: string; pages: number; usedOCR: boolean }> {
  // Load PDF.js dynamically from CDN to avoid webpack issues
  const pdfjsLib = await loadPdfJs();
  
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  
  console.log(`[PDF Extract] Processing ${pageCount} pages`);
  
  let fullText = '';
  
  for (let i = 1; i <= pageCount; i++) {
    if (onProgress) onProgress(i, pageCount);
    
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    
    // Group by Y coordinate
    const lineMap = new Map<number, Array<{ x: number; text: string }>>();
    
    for (const item of textContent.items as any[]) {
      const y = Math.round(item.transform[5]);
      const x = Math.round(item.transform[4]);
      const text = item.str?.trim();
      
      if (!text) continue;
      
      if (!lineMap.has(y)) {
        lineMap.set(y, []);
      }
      lineMap.get(y)!.push({ x, text });
    }
    
    // Sort lines top to bottom
    const sortedLines = Array.from(lineMap.entries()).sort((a, b) => b[0] - a[0]);
    
    let pageText = '';
    for (const [_y, lineItems] of sortedLines) {
      // Sort items left to right
      lineItems.sort((a, b) => a.x - b.x);
      
      let lineText = '';
      for (let j = 0; j < lineItems.length; j++) {
        const item = lineItems[j];
        const nextItem = lineItems[j + 1];
        
        lineText += item.text;
        
        // Add separator for wide gaps
        if (nextItem && (nextItem.x - item.x) > 50) {
          lineText += ' | ';
        } else if (nextItem) {
          lineText += ' ';
        }
      }
      
      pageText += lineText.trim() + '\n';
    }
    
    fullText += pageText;
  }
  
  // Check if extraction was successful
  if (fullText.trim().length < 100) {
    console.warn('[PDF Extract] Insufficient text, switching to OCR...');
    
    // Fall back to OCR with PaddleOCR
    const ocrText = await extractWithPaddleOCR(pdf, pageCount, onProgress);
    return { text: ocrText, pages: pageCount, usedOCR: true };
  }
  
  return { text: fullText, pages: pageCount, usedOCR: false };
}

// Extract text from scanned PDF using PaddleOCR
async function extractWithPaddleOCR(pdf: any, pageCount: number, onProgress?: (page: number, total: number) => void): Promise<string> {
  console.log('[OCR] Loading PaddleOCR models...');
  
  // Load ONNX Runtime Web and OCR library from CDN
  await loadOnnxRuntime();
  const { recognize } = await loadPaddleOCR();
  
  let fullText = '';
  
  for (let i = 1; i <= pageCount; i++) {
    console.log(`[OCR] Processing page ${i}/${pageCount}...`);
    if (onProgress) onProgress(i, pageCount);
    
    const page = await pdf.getPage(i);
    
    // Render page to canvas
    const viewport = page.getViewport({ scale: 2.0 }); // Higher scale for better OCR
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const context = canvas.getContext('2d')!;
    
    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;
    
    // Get image data
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    
    // Run OCR
    console.log(`[OCR] Running PaddleOCR on page ${i}...`);
    const result = await recognize(imageData.data, canvas.width, canvas.height);
    
    // Sort results by Y position (top to bottom) then X position (left to right)
    const sortedResults = result.sort((a: any, b: any) => {
      const yDiff = a.box[0][1] - b.box[0][1];
      if (Math.abs(yDiff) > 10) return yDiff; // Different lines
      return a.box[0][0] - b.box[0][0]; // Same line, sort by X
    });
    
    // Group into lines by Y coordinate
    const lines: string[] = [];
    let currentLine: any[] = [];
    let lastY = -1;
    
    for (const item of sortedResults) {
      const y = item.box[0][1];
      
      if (lastY !== -1 && Math.abs(y - lastY) > 10) {
        // New line
        const lineText = currentLine.map(it => it.text).join(' ');
        lines.push(lineText);
        currentLine = [];
      }
      
      currentLine.push(item);
      lastY = y;
    }
    
    // Add last line
    if (currentLine.length > 0) {
      const lineText = currentLine.map(it => it.text).join(' ');
      lines.push(lineText);
    }
    
    fullText += lines.join('\n') + '\n\n';
  }
  
  console.log(`[OCR] Completed! Extracted ${fullText.length} characters`);
  return fullText;
}

// Load ONNX Runtime from CDN
async function loadOnnxRuntime(): Promise<void> {
  if ((window as any).ort) {
    return;
  }
  
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/ort.min.js';
    script.onload = () => {
      console.log('[OCR] ONNX Runtime loaded');
      
      // Set WASM paths
      const ort = (window as any).ort;
      ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/';
      
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load ONNX Runtime'));
    document.head.appendChild(script);
  });
}

// Load PaddleOCR from CDN
async function loadPaddleOCR(): Promise<any> {
  if ((window as any).paddleOCR) {
    return (window as any).paddleOCR;
  }
  
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-browser@1.0.3/dist/index.umd.js';
    script.onload = async () => {
      console.log('[OCR] PaddleOCR library loaded');
      
      const ocrBrowser = (window as any).ocrBrowser;
      
      // Initialize with model paths from CDN
      const ocr = await ocrBrowser.init({
        detModelUrl: 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.0.0/models/ch_PP-OCRv4_det_infer.onnx',
        recModelUrl: 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.0.0/models/ch_PP-OCRv4_rec_infer.onnx',
        keysUrl: 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.0.0/models/ppocr_keys_v1.txt',
      });
      
      console.log('[OCR] PaddleOCR initialized');
      (window as any).paddleOCR = ocr;
      resolve(ocr);
    };
    script.onerror = () => reject(new Error('Failed to load PaddleOCR'));
    document.head.appendChild(script);
  });
}

// Load PDF.js from CDN
async function loadPdfJs(): Promise<any> {
  if ((window as any).pdfjsLib) {
    return (window as any).pdfjsLib;
  }
  
  // Load PDF.js from CDN
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.onload = () => {
      const pdfjsLib = (window as any)['pdfjs-dist/build/pdf'];
      if (!pdfjsLib) {
        reject(new Error('PDF.js failed to load'));
        return;
      }
      
      // Set worker
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      
      (window as any).pdfjsLib = pdfjsLib;
      resolve(pdfjsLib);
    };
    script.onerror = () => reject(new Error('Failed to load PDF.js from CDN'));
    document.head.appendChild(script);
  });
}

export function chunkText(text: string, chunkSize: number = 2): string[] {
  const pages = text.split(/\n\n+|\f/).filter(p => p.trim().length > 0);
  const chunks: string[] = [];
  
  for (let i = 0; i < pages.length; i += chunkSize) {
    chunks.push(pages.slice(i, i + chunkSize).join('\n\n'));
  }
  
  return chunks;
}
