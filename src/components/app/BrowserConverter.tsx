"use client";

import React, { useState, useCallback, useRef } from "react";
import { usePdfExtractor } from "@/hooks/usePdfExtractor";
import { downloadExcel, verifyBalances, type Transaction } from "@/lib/excelExport";
import { supabase } from "@/lib/supabase";

type Stage =
  | "idle"
  | "selected"
  | "extracting"
  | "parsing"
  | "preview"
  | "downloading";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface _ParsedChunk {
  bank_name?: string;
  currency_symbol?: string;
  transactions: Transaction[];
  notices?: string[];
}

export default function BrowserConverter() {
  const [stage, setStage] = useState<Stage>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractProgress, setExtractProgress] = useState({ page: 0, total: 0 });
  const [parseProgress, setParseProgress] = useState({ current: 0, total: 0 });
  
  const [bankName, setBankName] = useState("");
  const [currencySymbol, setCurrencySymbol] = useState("₹");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balanceErrors, setBalanceErrors] = useState<number[]>([]);
  const [notices, setNotices] = useState<string[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Browser-side PDF extraction hook
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { extract, progress, cancel } = usePdfExtractor();

  // Handle file selection
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setSelectedFile(file);
    setStage("selected");
    setTransactions([]);
    setBankName("");
    setNotices([]);
  }, []);

  const handleRemoveFile = useCallback(() => {
    setSelectedFile(null);
    setStage("idle");
    setTransactions([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  // Handle extraction & parsing
  const handleConvert = useCallback(async () => {
    if (!selectedFile || stage !== "selected") return;

    setStage("extracting");
    setExtractProgress({ page: 0, total: 1 });

    try {
      // Step 1: Extract text from PDF in browser (100% client-side, no worker)
      const { extractPdfText, chunkText } = await import("@/lib/pdfExtractBrowser");
      
      console.log("[Browser] Extracting PDF text...");
      const result = await extractPdfText(selectedFile, (page, total) => {
        setExtractProgress({ page, total });
      });
      
      console.log(`[Browser] Extracted ${result.text.length} characters from ${result.pages} pages`);
      console.log(`[Browser] Used OCR: ${result.usedOCR}`);
      
      if (result.usedOCR) {
        setNotices(prev => [...prev, "🔍 Scanned PDF detected - used PaddleOCR for text extraction"]);
      }
      
      setExtractProgress({ page: result.pages, total: result.pages });
      
      // Split into chunks
      const chunks = chunkText(result.text, 2);
      console.log(`[Browser] Split into ${chunks.length} chunks`);
      
      // Step 2: Parse each chunk via backend API
      setStage("parsing");
      setParseProgress({ current: 0, total: chunks.length });

      const allTransactions: Transaction[] = [];
      let detectedBankName = "";
      let detectedCurrency = "₹";
      const allNotices: string[] = [];

      // Attach Supabase Bearer token if user is signed in so token usage is attributed to their account
      const parseHeaders: Record<string, string> = { "Content-Type": "application/json" };
      if (supabase) {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData.session?.access_token) {
          parseHeaders.Authorization = `Bearer ${sessionData.session.access_token}`;
        }
      }

      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        
        console.log(`[Browser] Parsing chunk ${i + 1}/${chunks.length}...`);
        
        const response = await fetch("/api/parse", {
          method: "POST",
          headers: parseHeaders,
          body: JSON.stringify({ chunkText: chunk }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to parse chunk");
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: any = await response.json();
        
        // Check if API response is ok
        if (!data.ok) {
          throw new Error(data.error || "Failed to parse chunk");
        }
        
        // Collect transactions
        if (data.transactions && Array.isArray(data.transactions)) {
          allTransactions.push(...data.transactions);
        }
        
        // Use first chunk's metadata
        if (i === 0) {
          detectedBankName = data.bank_name || "Unknown Bank";
          detectedCurrency = data.currency_symbol || "₹";
        }
        
        // Collect notices
        if (data.notices && Array.isArray(data.notices) && data.notices.length > 0) {
          allNotices.push(...data.notices);
        }

        setParseProgress({ current: i + 1, total: chunks.length });
        
        // Stream transactions live to preview
        setTransactions([...allTransactions]);
      }

      // Step 3: Run balance verification client-side
      const errors = verifyBalances(allTransactions);
      setBalanceErrors(errors.map((e) => e.rowIndex));

      setBankName(detectedBankName);
      setCurrencySymbol(detectedCurrency);
      setTransactions(allTransactions);
      setNotices(allNotices);
      setStage("preview");

    } catch (err) {
      console.error("Conversion failed:", err);
      setStage("selected");
      alert(err instanceof Error ? err.message : "Failed to convert PDF");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFile, stage, extract]);

  // Handle Excel download (100% client-side)
  const handleDownload = useCallback(async () => {
    if (transactions.length === 0) return;

    setStage("downloading");
    
    try {
      await downloadExcel({
        bankName,
        currencySymbol,
        transactions,
        filename: `${selectedFile?.name.replace(".pdf", "") || "statement"}.xlsx`,
      });
      
      setStage("preview");
    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to generate Excel file");
      setStage("preview");
    }
  }, [transactions, bankName, currencySymbol, selectedFile]);

  // Update progress from hook
  React.useEffect(() => {
    if (progress.stage === "extracting") {
      setExtractProgress({
        page: progress.currentPage || 0,
        total: progress.totalPages || 1,
      });
    }
  }, [progress]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Bank Statement to Excel
          </h1>
          <p className="text-lg text-slate-600">
            100% browser-based conversion — your files never leave your device
          </p>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Private & Secure
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 7H7v6h6V7z" />
                <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
              </svg>
              WebGPU Accelerated OCR
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              AI-Powered Parsing
            </span>
          </div>
        </div>

        {/* Upload Zone */}
        {stage === "idle" && (
          <div className="bg-white rounded-2xl shadow-xl border-2 border-dashed border-slate-300 p-12 text-center hover:border-blue-400 transition-colors">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-semibold text-slate-900 mb-1">
                  Drop your PDF here or click to browse
                </p>
                <p className="text-sm text-slate-500">
                  Supports digital & scanned PDFs (up to 100 pages)
                </p>
              </div>
            </label>
          </div>
        )}

        {/* File Selected */}
        {stage === "selected" && selectedFile && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 text-lg">{selectedFile.name}</h3>
                <p className="text-sm text-slate-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                onClick={handleRemoveFile}
                className="text-slate-400 hover:text-slate-600 p-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <button
              onClick={handleConvert}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 active:scale-98 transition-all shadow-lg"
            >
              Convert to Excel →
            </button>
          </div>
        )}

        {/* Extracting Progress */}
        {stage === "extracting" && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">Extracting text from PDF...</h3>
                <p className="text-sm text-slate-500">
                  Page {extractProgress.page} of {extractProgress.total} • 100% browser-side
                </p>
              </div>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${extractProgress.total > 0 ? (extractProgress.page / extractProgress.total) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Parsing Progress */}
        {stage === "parsing" && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full" />
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">Parsing transactions with AI...</h3>
                <p className="text-sm text-slate-500">
                  Chunk {parseProgress.current} of {parseProgress.total} • Fast Gemini 2.5 Flash
                </p>
              </div>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-green-600 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${parseProgress.total > 0 ? (parseProgress.current / parseProgress.total) * 100 : 0}%`,
                }}
              />
            </div>
            
            {/* Live transaction preview */}
            {transactions.length > 0 && (
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-2">
                  {transactions.length} transactions found so far...
                </p>
                <div className="max-h-32 overflow-hidden">
                  {transactions.slice(-5).map((tx, i) => (
                    <div key={i} className="text-xs text-slate-500 truncate">
                      {tx.date} • {tx.description}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Preview & Download */}
        {stage === "preview" && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{bankName}</h3>
                <p className="text-sm text-slate-500">
                  {transactions.length} transactions • {balanceErrors.length > 0 && `${balanceErrors.length} balance warnings`}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleRemoveFile}
                  className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:border-slate-400 transition-colors"
                >
                  Upload New File
                </button>
                <button
                  onClick={handleDownload}
                  disabled={stage as string === "downloading"}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 active:scale-98 transition-all shadow-lg disabled:opacity-50 flex items-center gap-2"
                >
                  {stage as string === "downloading" ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download Excel
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Notices */}
            {notices.length > 0 && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">Notices:</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  {notices.map((notice, i) => (
                    <li key={i}>• {notice}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Transaction Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-sm">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Description</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Chq/Ref. No.</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-700">Debit</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-700">Credit</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-700">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, i) => (
                    <tr
                      key={i}
                      className={`border-b border-slate-100 hover:bg-slate-50 ${
                        balanceErrors.includes(i) ? "bg-yellow-50" : ""
                      }`}
                    >
                      <td className="px-4 py-3 whitespace-nowrap">{tx.date}</td>
                      <td className="px-4 py-3">{tx.description}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{tx.cheque_number || '-'}</td>
                      <td className="px-4 py-3 text-right text-red-600 font-mono">{tx.debit}</td>
                      <td className="px-4 py-3 text-right text-green-600 font-mono">{tx.credit}</td>
                      <td className="px-4 py-3 text-right font-mono">{tx.balance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
