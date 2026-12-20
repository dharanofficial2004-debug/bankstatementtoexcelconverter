#!/usr/bin/env node

/**
 * Copy OCR models from node_modules to public/ for static serving
 * 
 * Run this after npm install:
 * node scripts/copy-ocr-models.js
 */

const fs = require("fs");
const path = require("path");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
}

function copyFile(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`⚠️  Source file not found: ${src}`);
    return false;
  }
  fs.copyFileSync(src, dest);
  const stats = fs.statSync(dest);
  const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
  console.log(`✅ Copied: ${path.basename(dest)} (${sizeMB} MB)`);
  return true;
}

console.log("\n🚀 Copying OCR models and ONNX WASM files...\n");

// 1. Create directories
ensureDir("public/ocr-models");
ensureDir("public/onnx");

// 2. Copy PaddleOCR model files
console.log("\n📦 PaddleOCR Models:");
const models = [
  "ch_PP-OCRv4_det_infer.onnx",
  "ch_PP-OCRv4_rec_infer.onnx",
  "ppocr_keys_v1.txt",
];

let modelsCopied = 0;
for (const model of models) {
  const src = path.join("node_modules", "@gutenye", "ocr-models", "assets", model);
  const dest = path.join("public", "ocr-models", model);
  if (copyFile(src, dest)) {
    modelsCopied++;
  }
}

// 3. Copy ONNX Runtime WASM files
console.log("\n📦 ONNX Runtime WASM:");
const wasmFiles = fs
  .readdirSync(path.join("node_modules", "onnxruntime-web", "dist"))
  .filter((f) => f.endsWith(".wasm"));

let wasmCopied = 0;
for (const wasm of wasmFiles) {
  const src = path.join("node_modules", "onnxruntime-web", "dist", wasm);
  const dest = path.join("public", "onnx", wasm);
  if (copyFile(src, dest)) {
    wasmCopied++;
  }
}

console.log(`\n✨ Done! Copied ${modelsCopied} model files and ${wasmCopied} WASM files.\n`);
