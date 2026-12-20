# PaddleOCR Model Files

This directory contains PaddleOCR v4 ONNX models for browser-based optical character recognition.

## Files

- **ch_PP-OCRv4_det_infer.onnx** (4.5 MB) - Text detection model
- **ch_PP-OCRv4_rec_infer.onnx** (10.3 MB) - Text recognition model  
- **ppocr_keys_v1.txt** (26 KB) - Character dictionary

## Usage

These models are loaded by the Web Worker (`src/workers/pdfExtract.worker.ts`) when processing scanned bank statement PDFs.

## Automatic Setup

Models are automatically copied from `node_modules/@gutenye/ocr-models/assets/` to this directory via the `postinstall` script:

```bash
npm install  # Runs: node scripts/copy-ocr-models.js
```

## Manual Setup

If models are missing, run:

```bash
node scripts/copy-ocr-models.js
```

## Performance

- **Digital PDFs**: 0ms OCR overhead (pure text extraction via pdfjs-dist)
- **Scanned PDFs**: 
  - WebGPU: ~2-3 seconds per page
  - Multi-threaded WASM: ~5-8 seconds per page
  - Single-threaded WASM: ~15-20 seconds per page

## Table Accuracy

PaddleOCR excels at structured table extraction with:
- Accurate bounding box detection (88x44 point boxes)
- Multi-column layout preservation
- Row/column sorting with configurable gap thresholds

## Browser Compatibility

- Chrome 109+: Full WebGPU + multi-threaded WASM
- Firefox 109+: Multi-threaded WASM
- Safari 16.4+: Multi-threaded WASM
- Mobile browsers: Single-threaded WASM fallback

## License

PaddleOCR models are licensed under Apache 2.0.

## Credits

- **PaddleOCR**: https://github.com/PaddlePaddle/PaddleOCR
- **@gutenye/ocr-browser**: https://github.com/gutenye/ocr-browser
- **ONNX Runtime Web**: https://github.com/microsoft/onnxruntime
