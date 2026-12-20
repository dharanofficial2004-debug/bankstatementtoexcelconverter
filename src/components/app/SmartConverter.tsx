"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import * as XLSX from "xlsx";

interface Transaction {
  date: string;
  description: string;
  debit: string;
  credit: string;
  balance: string;
}

interface ConversionResult {
  success: boolean;
  transactions: Transaction[];
  metadata: {
    extractedChars: number;
    transactionCount: number;
  };
}

export function SmartConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      console.log("File selected:", selectedFile.name, selectedFile.type);
      setFile(selectedFile);
      setError(null);
      setResult(null);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Read PDF file as text (simple extraction)
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      // Convert to string to extract any visible text
      let extractedText = "";
      for (let i = 0; i < uint8Array.length; i++) {
        const char = String.fromCharCode(uint8Array[i]);
        if (char.match(/[\x20-\x7E\n]/)) { // Printable ASCII + newline
          extractedText += char;
        }
      }
      
      console.log(`Extracted ${extractedText.length} chars from PDF`);
      
      if (extractedText.length < 100) {
        throw new Error("Could not extract text from PDF. Try using the main /app page for better PDF support.");
      }
      
      const response = await fetch("/api/convert-smart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: extractedText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Conversion failed");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadExcel = () => {
    if (!result) return;

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(result.transactions);

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Transactions");

    // Download
    XLSX.writeFile(wb, `${file?.name.replace(".pdf", "")}_transactions.xlsx`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Smart Bank Statement Converter</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Upload PDF → Auto-detect digital/scanned → Extract → Get Excel
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
          />
          <label 
            htmlFor="pdf-upload"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 h-10 px-4 py-2 cursor-pointer"
          >
            📄 Choose PDF
          </label>

          {file && (
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium">{file.name}</span>
              <span className="text-gray-500">
                ({(file.size / 1024).toFixed(1)} KB)
              </span>
            </div>
          )}
        </div>

        <Button
          onClick={handleConvert}
          disabled={!file || loading}
          className="w-full"
        >
          {loading ? "⏳ Converting..." : "🚀 Convert to Excel"}
        </Button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <span className="text-red-600 dark:text-red-400">⚠️</span>
            <div className="space-y-1">
              <p className="font-semibold text-red-900 dark:text-red-100">Error</p>
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Metadata */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div className="space-y-2">
              <p className="font-semibold text-green-900 dark:text-green-100">
                ✓ Conversion Successful
              </p>
              <div className="text-sm space-y-1 text-green-800 dark:text-green-200">
                <p>Extracted: {result.metadata.extractedChars.toLocaleString()} characters</p>
                <p>Transactions: {result.metadata.transactionCount}</p>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <Button
            onClick={handleDownloadExcel}
            className="w-full"
            variant="primary"
          >
            ⬇️ Download Excel
          </Button>

          {/* Preview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
            <h3 className="font-semibold mb-3">Preview (First 10 rows)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b dark:border-gray-700">
                    <th className="text-left p-2">Date</th>
                    <th className="text-left p-2">Description</th>
                    <th className="text-right p-2">Debit</th>
                    <th className="text-right p-2">Credit</th>
                    <th className="text-right p-2">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.transactions.slice(0, 10).map((txn, idx) => (
                    <tr key={idx} className="border-b dark:border-gray-700">
                      <td className="p-2">{txn.date}</td>
                      <td className="p-2">{txn.description}</td>
                      <td className="p-2 text-right">{txn.debit}</td>
                      <td className="p-2 text-right">{txn.credit}</td>
                      <td className="p-2 text-right">{txn.balance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
