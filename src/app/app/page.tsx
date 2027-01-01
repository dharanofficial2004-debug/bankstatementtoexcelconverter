"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  FileText,
  FileUp,
  FileSpreadsheet,
  ArrowRight,
  ScanText,
  ShieldCheck,
  Lock,
  Check,
  UserRound,
  Loader2,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Table as TableIcon,
} from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { UserSidebar } from "@/components/app/UserSidebar";
import { PaygSliderCard } from "@/components/app/PaygSliderCard";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/admin/ui/sidebar";
import { Button } from "@/components/admin/ui/button";
import { trackUploadPdf } from "@/lib/analytics";
import { supabase } from "@/lib/supabase";
import "@/app/admin/admin.css";

const LoginModal = dynamic(() => import("@/components/app/LoginModal"), { ssr: false });

// ─── Types ────────────────────────────────────────────────────────────────────

type Stage =
  | "idle"          // file not yet selected
  | "selected"      // file selected, showing filename + Extract button
  | "authorizing"   // calling /api/extract/authorize
  | "extracting"    // browser reading PDF pages
  | "ocr_reauth"    // calling /api/extract/authorize again for OCR
  | "ocr_running"   // browser OCR-ing pages
  | "extracted"     // extraction done, showing preview + Convert button
  | "converting"    // calling /api/convert
  | "done";         // got jobId, navigating to /preview/{jobId}

interface ServerLimits {
  conversionId: string;
  maxPages: number;
  maxChars: number;
  isTrial: boolean;
  kind: "text" | "ocr";
}

// ─── Main component ───────────────────────────────────────────────────────────

const GENUINE_REVIEWS = [
  {
    quote:
      "Saved me 3 hours every month reconciling client statements. The live preview is a game changer.",
    name: "Priya Sharma",
    role: "CA Firm Owner",
    stars: 5,
  },
  {
    quote:
      "Finally a tool that shows preview before downloading. I can fix errors before exporting. Brilliant!",
    name: "David Chen",
    role: "Bookkeeper",
    stars: 5,
  },
  {
    quote:
      "Works perfectly with my HDFC and SBI statements. The editing feature is exactly what I needed.",
    name: "Rajesh Kumar",
    role: "Small Business Owner",
    stars: 5,
  },
];

const SAMPLE_ROWS = [
  { date: "02 Jan", desc: "UPI / Zoho Books Subscription", debit: "1,499.00", credit: "", balance: "48,501.00" },
  { date: "04 Jan", desc: "NEFT Cr — Client Invoice #1042", debit: "", credit: "25,000.00", balance: "73,501.00" },
  { date: "07 Jan", desc: "POS — Office Supplies Store", debit: "2,150.00", credit: "", balance: "71,351.00" },
];

interface BankLogoItem {
  name: string;
  abbr: string;
  bg: string;
}

const BANKS_BY_COUNTRY: Record<string, BankLogoItem[]> = {
  IN: [
    { name: "HDFC Bank", abbr: "HD", bg: "bg-[#004C8F]" },
    { name: "SBI", abbr: "SB", bg: "bg-[#1A5AA6]" },
    { name: "ICICI Bank", abbr: "IC", bg: "bg-[#B02A30]" },
    { name: "Axis Bank", abbr: "AX", bg: "bg-[#97144D]" },
    { name: "Kotak", abbr: "KT", bg: "bg-[#ED1C24]" },
  ],
  US: [
    { name: "Chase", abbr: "CH", bg: "bg-[#117ACA]" },
    { name: "Bank of America", abbr: "BA", bg: "bg-[#012169]" },
    { name: "Wells Fargo", abbr: "WF", bg: "bg-[#D71E28]" },
    { name: "Citibank", abbr: "CT", bg: "bg-[#003B70]" },
    { name: "Capital One", abbr: "CO", bg: "bg-[#004977]" },
  ],
  GB: [
    { name: "HSBC", abbr: "HS", bg: "bg-[#DB0011]" },
    { name: "Barclays", abbr: "BC", bg: "bg-[#00AEEF]" },
    { name: "Lloyds", abbr: "LL", bg: "bg-[#006A4D]" },
    { name: "NatWest", abbr: "NW", bg: "bg-[#42145F]" },
    { name: "Monzo", abbr: "MZ", bg: "bg-[#14233C]" },
  ],
  CA: [
    { name: "RBC", abbr: "RB", bg: "bg-[#0051A5]" },
    { name: "TD Bank", abbr: "TD", bg: "bg-[#008A00]" },
    { name: "Scotiabank", abbr: "SC", bg: "bg-[#EC111A]" },
    { name: "BMO", abbr: "BM", bg: "bg-[#0079C1]" },
  ],
  AU: [
    { name: "CommBank", abbr: "CB", bg: "bg-[#D9A300]" },
    { name: "ANZ", abbr: "AZ", bg: "bg-[#007DBA]" },
    { name: "Westpac", abbr: "WP", bg: "bg-[#DA1710]" },
    { name: "NAB", abbr: "NB", bg: "bg-[#C20000]" },
  ],
  SG: [
    { name: "DBS", abbr: "DB", bg: "bg-[#E21836]" },
    { name: "OCBC", abbr: "OC", bg: "bg-[#E31837]" },
    { name: "UOB", abbr: "UO", bg: "bg-[#003A70]" },
  ],
  ZA: [
    { name: "FNB", abbr: "FN", bg: "bg-[#009999]" },
    { name: "Standard Bank", abbr: "SB", bg: "bg-[#0033A1]" },
    { name: "Absa", abbr: "AB", bg: "bg-[#AF144B]" },
    { name: "Capitec", abbr: "CP", bg: "bg-[#004879]" },
  ],
};

export default function AppPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [stage, setStage] = useState<Stage>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [limits, setLimits] = useState<ServerLimits | null>(null);
  const [extractedText, setExtractedText] = useState<string>("");
  const [extractedPages, setExtractedPages] = useState<number>(0);
  const [extractProgress, setExtractProgress] = useState<{ page: number; total: number } | null>(null);
  const [pdfPassword, setPdfPassword] = useState("");
  const [passwordPrompt, setPasswordPrompt] = useState<{ incorrect: boolean } | null>(null);
  const pendingPasswordRef = useRef<{ resolve: (pw: string) => void } | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showPaygModal, setShowPaygModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [detectedCountry, setDetectedCountry] = useState<string>("US");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/pricing/geo")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (typeof data?.country === "string") {
          setDetectedCountry(data.country.toUpperCase());
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const popularBanks = BANKS_BY_COUNTRY[detectedCountry] || BANKS_BY_COUNTRY.US;
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [detectedPages, setDetectedPages] = useState<{
    total: number;
    normal: number;
    ocr: number;
  } | null>(null);
  const [detectingPages, setDetectingPages] = useState(false);

  // Sync auth state for sidebar & header
  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      setIsSignedIn(Boolean(session));
      setAccountEmail(session?.user.email || "");
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setIsSignedIn(Boolean(session));
      setAccountEmail(session?.user.email || "");
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Auto-detect normal text vs scanned (OCR) pages on PDF select
  const detectPdfPages = useCallback(async (file: File) => {
    if (file.type.startsWith("image/")) {
      setDetectedPages({ total: 1, normal: 0, ocr: 1 });
      return;
    }
    setDetectingPages(true);
    try {
      const pdfjs = await import("pdfjs-dist");
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      }
      const buf = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: buf }).promise;
      let normal = 0;
      let ocr = 0;
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const chars = content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join("")
          .trim().length;
        if (chars >= 40) normal += 1;
        else ocr += 1;
      }
      setDetectedPages({ total: doc.numPages, normal, ocr });
    } catch {
      // Encrypted or unreadable PDF — skip silent auto-detect
      setDetectedPages(null);
    } finally {
      setDetectingPages(false);
    }
  }, []);

  // ── File selected ──────────────────────────────────────────────────────────
  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setStage("selected");
    setLimits(null);
    setExtractedText("");
    setExtractedPages(0);
    setExtractProgress(null);
    setPasswordPrompt(null);
    setDetectedPages(null);
    trackUploadPdf({ file_name: file.name });
    void detectPdfPages(file);
  }, [detectPdfPages]);

  const handleRemoveFile = useCallback(() => {
    setSelectedFile(null);
    setStage("idle");
    setLimits(null);
    setExtractedText("");
    setExtractedPages(0);
    setDetectedPages(null);
  }, []);


  // ── Step 1: Click Extract → server authorize first ─────────────────────────
  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (supabase) {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session?.access_token) {
        headers.Authorization = `Bearer ${sessionData.session.access_token}`;
      }
    }
    return headers;
  }, []);

  const handleExtract = useCallback(async () => {
    if (!selectedFile || stage !== "selected") return;

    const isImage = selectedFile.type.startsWith("image/");
    const kind = isImage ? "ocr" : "text";

    setStage("authorizing");
    try {
      const headers = await getAuthHeaders();
      const res = await fetch("/api/extract/authorize", {
        method: "POST",
        headers,
        body: JSON.stringify({ kind, filename: selectedFile.name, fileSize: selectedFile.size }),
      });
      const data = await res.json();

      if (!data.ok) {
        if (data.code === "trial_complete") {
          setStage("selected");
          showToast(data.error || "Free trial complete. Select your pages to continue.", "error");
          setShowPaygModal(true);
          return;
        }
        if (res.status === 429) {
          setStage("selected");
          showToast(data.error || "Too many attempts. Please wait.", "error");
          return;
        }
        setStage("selected");
        showToast(data.error || "Server busy. Please try again.", "error");
        return;
      }

      const serverLimits: ServerLimits = {
        conversionId: data.conversionId,
        maxPages: data.maxPages,
        maxChars: data.maxChars,
        isTrial: data.isTrial,
        kind: data.kind,
      };
      setLimits(serverLimits);

      if (isImage || data.kind === "ocr") {
        await runOcr(selectedFile, serverLimits);
      } else {
        await runTextExtraction(selectedFile, serverLimits);
      }
    } catch {
      setStage("selected");
      showToast("Server busy. Please try again.", "error");
    }
  }, [selectedFile, stage, showToast]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Re-authorize for OCR (reuses same reservation) ─────────────────────────
  const reauthorizeForOcr = useCallback(async (conversionId: string): Promise<ServerLimits | null> => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch("/api/extract/authorize", {
        method: "POST",
        headers,
        body: JSON.stringify({ kind: "ocr", conversionId }),
      });
      const data = await res.json();
      if (!data.ok) {
        setStage("selected");
        showToast(data.error || "Server busy. Please try again.", "error");
        return null;
      }
      const newLimits: ServerLimits = {
        conversionId: data.conversionId,
        maxPages: data.maxPages,
        maxChars: data.maxChars,
        isTrial: data.isTrial,
        kind: "ocr",
      };
      setLimits(newLimits);
      return newLimits;
    } catch {
      setStage("selected");
      showToast("Server busy. Please try again.", "error");
      return null;
    }
  }, [getAuthHeaders, showToast]);

  // ── Hybrid text + OCR extraction (browser extracts text pages; OCRs only scanned pages) ──
  const runTextExtraction = useCallback(async (file: File, serverLimits: ServerLimits) => {
    setStage("extracting");
    try {
      const pdfjs = await loadPdfJs();
      const arrayBuffer = await file.arrayBuffer();
      const pdf = (await openPdf(pdfjs, arrayBuffer)) as unknown as {
        numPages: number;
        getPage: (n: number) => Promise<{
          getTextContent: () => Promise<{
            items: { str: string; transform?: number[]; width?: number }[];
          }>;
          getViewport: (opts: { scale: number }) => { width: number; height: number };
          render: (opts: {
            canvasContext: CanvasRenderingContext2D;
            viewport: { width: number; height: number };
            canvas: HTMLCanvasElement;
          }) => { promise: Promise<void> };
        }>;
      };
      const pageCount = Math.min(pdf.numPages, serverLimits.maxPages);
      setExtractProgress({ page: 0, total: pageCount });

      let fullText = "";
      let pagesProcessed = 0;
      let ocrLimits: ServerLimits | null = null;
      let ocrPagesUsed = 0;

      const authHeaders = await getAuthHeaders();
      const ocrHeaders: Record<string, string> = {};
      if (authHeaders.Authorization) ocrHeaders.Authorization = authHeaders.Authorization;

      for (let i = 1; i <= pageCount; i++) {
        await new Promise((r) => setTimeout(r, 0)); // yield to browser
        setExtractProgress({ page: i, total: pageCount });
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        // Preserve row line-breaks (Y) and column gaps (X) so wrapped descriptions and Debit/Credit/Balance stay aligned
        const rowBuckets: { y: number; items: { x: number; w: number; str: string }[] }[] = [];
        for (const it of content.items) {
          const text = (it.str || "").trimEnd();
          if (!text) continue;
          const x = it.transform?.[4] ?? 0;
          const y = it.transform?.[5] ?? 0;
          const w = it.width ?? 0;
          let bucket = rowBuckets.find((b) => Math.abs(b.y - y) <= 3);
          if (!bucket) {
            bucket = { y, items: [] };
            rowBuckets.push(bucket);
          }
          bucket.items.push({ x, w, str: text });
        }
        rowBuckets.sort((a, b) => b.y - a.y);
        const pageText =
          rowBuckets
            .map((b) => {
              b.items.sort((a, c) => a.x - c.x);
              let line = "";
              let prevEnd = 0;
              for (let idx = 0; idx < b.items.length; idx++) {
                const cur = b.items[idx];
                if (idx > 0) {
                  const gap = cur.x - prevEnd;
                  line += gap > 18 ? " | " : " ";
                }
                line += cur.str.trim();
                prevEnd = cur.x + cur.w;
              }
              return line;
            })
            .join("\n") + "\n";
        const isImagePage = pageText.replace(/\s/g, "").length < 80;

        if (!isImagePage) {
          fullText += pageText;
          pagesProcessed += 1;
        } else {
          // Authorize OCR once if this is the first scanned page encountered
          if (!ocrLimits) {
            setStage("ocr_reauth");
            ocrLimits = await reauthorizeForOcr(serverLimits.conversionId);
            if (!ocrLimits) return; // error already shown
            setStage("ocr_running");
          }

          // Respect server OCR page limit (e.g. 1 on free trial, 100 on paid)
          if (ocrPagesUsed >= ocrLimits.maxPages) {
            break;
          }

          const viewport = page.getViewport({ scale: 2.0 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("canvas_unavailable");
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;

          const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), "image/png")
          );
          if (!blob) throw new Error("canvas_export_failed");

          const form = new FormData();
          form.append("file", new File([blob], `page-${i}.png`, { type: "image/png" }));
          form.append("jobId", serverLimits.conversionId);

          const ocrRes = await fetch("/api/ocr/parse", {
            method: "POST",
            headers: ocrHeaders,
            body: form,
            signal: AbortSignal.timeout(120_000),
          });
          if (!ocrRes.ok) {
            const errBody = await ocrRes.json().catch(() => ({}));
            setStage("selected");
            showToast(errBody.error || "Couldn't read scanned page.", "error");
            return;
          }
          const ocrData = await ocrRes.json();
          if (ocrData.success && ocrData.text) {
            fullText += String(ocrData.text) + "\n\n";
            ocrPagesUsed += 1;
            pagesProcessed += 1;
          }
        }

        const activeMaxChars = ocrLimits ? ocrLimits.maxChars : serverLimits.maxChars;
        if (fullText.length >= activeMaxChars) break;
      }

      if (fullText.replace(/\s/g, "").length < 30) {
        setStage("selected");
        showToast("Couldn't read this PDF. Try a different file or image.", "error");
        return;
      }

      setExtractedText(fullText.trim());
      setExtractedPages(Math.max(1, pagesProcessed));
      setStage("extracted");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Couldn't read this PDF.";
      if (msg.toLowerCase().includes("password")) {
        setPasswordPrompt({ incorrect: false });
      } else {
        setStage("selected");
        showToast(msg, "error");
      }
    }
  }, [getAuthHeaders, reauthorizeForOcr, showToast]);

  // ── OCR extraction (browser renders PDF pages to PNG or sends image → Vertex Gemini Vision) ──
  const runOcr = useCallback(async (file: File, serverLimits: ServerLimits) => {
    setStage("ocr_running");
    const pageLimit = serverLimits.maxPages; // 1 for trial, 100 for paid
    setExtractProgress({ page: 0, total: pageLimit });
    try {
      const authHeaders = await getAuthHeaders();
      const headers: Record<string, string> = {};
      if (authHeaders.Authorization) headers.Authorization = authHeaders.Authorization;

      if (file.type.startsWith("image/")) {
        const form = new FormData();
        form.append("file", file);
        form.append("jobId", serverLimits.conversionId);
        const res = await fetch("/api/ocr/parse", {
          method: "POST",
          headers,
          body: form,
          signal: AbortSignal.timeout(120_000),
        });
        setExtractProgress({ page: 1, total: 1 });
        if (!res.ok) {
          setStage("selected");
          showToast("Couldn't read this image.", "error");
          return;
        }
        const data = await res.json();
        if (!data.success || !data.text) {
          setStage("selected");
          showToast(data.error || "Couldn't read this image.", "error");
          return;
        }
        setExtractedText(String(data.text));
        setExtractedPages(1);
        setLimits(serverLimits);
        setStage("extracted");
        return;
      }

      // Render each PDF page (up to pageLimit) to PNG on canvas using local pdf.worker.min.mjs
      const pdfjs = await loadPdfJs();
      const buf = await file.arrayBuffer();
      const doc = (await openPdf(pdfjs, buf)) as unknown as {
        numPages: number;
        getPage: (n: number) => Promise<{
          getViewport: (opts: { scale: number }) => { width: number; height: number };
          render: (opts: {
            canvasContext: CanvasRenderingContext2D;
            viewport: { width: number; height: number };
            canvas: HTMLCanvasElement;
          }) => { promise: Promise<void> };
        }>;
      };
      const pagesToRead = Math.min(doc.numPages, pageLimit);
      setExtractProgress({ page: 0, total: pagesToRead });

      const pageTexts: string[] = [];
      for (let i = 1; i <= pagesToRead; i++) {
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("canvas_unavailable");
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/png")
        );
        if (!blob) throw new Error("canvas_export_failed");

        const form = new FormData();
        form.append("file", new File([blob], `page-${i}.png`, { type: "image/png" }));
        form.append("jobId", serverLimits.conversionId);

        const res = await fetch("/api/ocr/parse", {
          method: "POST",
          headers,
          body: form,
          signal: AbortSignal.timeout(120_000),
        });
        setExtractProgress({ page: i, total: pagesToRead });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          setStage("selected");
          showToast(errBody.error || "Couldn't read this scanned PDF.", "error");
          return;
        }
        const data = await res.json();
        if (data.success && data.text) {
          pageTexts.push(String(data.text));
        }
      }

      const combined = pageTexts.join("\n\n").trim();
      if (!combined) {
        setStage("selected");
        showToast("No readable text found in scanned pages.", "error");
        return;
      }

      setExtractedText(combined);
      setExtractedPages(pagesToRead);
      setLimits(serverLimits);
      setStage("extracted");
    } catch (err) {
      console.error("[runOcr] failed:", err);
      setStage("selected");
      showToast("Couldn't read this PDF.", "error");
    }
  }, [getAuthHeaders, showToast]);

  // ── PDF.js helpers ─────────────────────────────────────────────────────────
  async function loadPdfJs() {
    const PDFJS_URL = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/legacy/build/pdf.min.mjs";
    type PdfJsModule = {
      GlobalWorkerOptions: { workerSrc: string };
      getDocument: (args: { data: ArrayBuffer; password?: string }) => {
        onPassword?: (update: (pw: string) => void, reason: number) => void;
        promise: Promise<{
          numPages: number;
          getPage: (n: number) => Promise<{ getTextContent: () => Promise<{ items: { str: string }[] }> }>;
        }>;
      };
    };
    const mod = (await import(/* webpackIgnore: true */ PDFJS_URL)) as PdfJsModule;
    mod.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    return mod;
  }

  async function openPdf(pdfjs: Awaited<ReturnType<typeof loadPdfJs>>, arrayBuffer: ArrayBuffer) {
    return new Promise<{
      numPages: number;
      getPage: (n: number) => Promise<{ getTextContent: () => Promise<{ items: { str: string }[] }> }>;
    }>((resolve, reject) => {
      const task = pdfjs.getDocument({ data: arrayBuffer });
      task.onPassword = (_update, reason) => {
        setPasswordPrompt({ incorrect: reason === 2 });
        pendingPasswordRef.current = { resolve: _update };
      };
      task.promise.then(resolve, reject);
    });
  }

  // ── Password submit ────────────────────────────────────────────────────────
  const submitPassword = () => {
    const pw = pdfPassword;
    setPdfPassword("");
    setPasswordPrompt(null);
    pendingPasswordRef.current?.resolve(pw);
    pendingPasswordRef.current = null;
  };

  // ── Step 2: Click Convert → server convert ─────────────────────────────────
  const handleConvert = useCallback(async () => {
    if (!limits || !extractedText || stage !== "extracted") return;
    setStage("converting");
    try {
      const headers = await getAuthHeaders();
      const res = await fetch("/api/convert", {
        method: "POST",
        headers,
        body: JSON.stringify({
          conversionId: limits.conversionId,
          text: extractedText,
          pagesSubmitted: extractedPages,
          kind: limits.kind,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setStage("extracted");
        if (data.code === "too_many") {
          showToast(`Too many attempts. Retry in ${data.retryAfterSec ?? 30}s.`, "error");
        } else {
          showToast(data.error || "Server busy. Please try again.", "error");
        }
        return;
      }
      setStage("done");
      router.push(`/preview/${data.jobId}`);
    } catch {
      setStage("extracted");
      showToast("Server busy. Please try again.", "error");
    }
  }, [limits, extractedText, extractedPages, stage, router, showToast, getAuthHeaders]);

  // ─── Render ─────────────────────────────────────────────────────────────────

  const isWorking = ["authorizing", "extracting", "ocr_reauth", "ocr_running", "converting", "done"].includes(stage);

  const accountInitial = accountEmail.trim().charAt(0).toUpperCase();

  return (
    <div className="admin-theme min-h-screen bg-slate-50/50">
      <SidebarProvider defaultOpen={true}>
        <UserSidebar
          isSignedIn={isSignedIn}
          activePath="app"
          onRequestLogin={() => setShowLogin(true)}
          onOpenPayg={() => setShowPaygModal(true)}
        />

        <SidebarInset className="flex min-h-screen flex-col bg-white">
          {/* Minimal Top Navbar — no duplicate logo or extra text */}
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4 md:px-6 shrink-0">
            <SidebarTrigger />
            <span className="flex-1" />
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
              Encrypted &amp; Private
            </div>
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden border-slate-200 text-xs"
              onClick={() => setShowPaygModal(true)}
            >
              Pay As You Go
            </Button>
            {isSignedIn ? (
              <div
                title={accountEmail}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700 shrink-0"
              >
                {accountInitial || <UserRound className="h-4 w-4" />}
              </div>
            ) : (
              <Button
                size="sm"
                className="bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold"
                onClick={() => setShowLogin(true)}
              >
                Sign in
              </Button>
            )}
          </header>

          {/* Main 2-column workspace: CENTER converter + RIGHT vertical PAYG calculator */}
          <div className="flex flex-1 min-h-0">
            {/* ── CENTER: Zoho Books-style Converter + Trust/Credibility ── */}
            <main className="flex flex-1 flex-col min-w-0 bg-slate-50/40 px-4 py-8 md:px-10">
              <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6">
                {stage === "idle" && (
                  <>
                    {/* Clear Free Trial Banner separated from Paid Calculator */}
                    <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-900">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Free Trial
                        </span>
                        <span>
                          Convert up to <strong>3 normal pages</strong> or <strong>1 scanned (OCR) page</strong> free — no card required.
                        </span>
                      </div>
                    </div>

                    <div className="text-center space-y-2 pt-1">
                      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Convert Bank Statements to Clean Excel
                      </h1>
                      <p className="text-sm text-slate-600">
                        Upload any PDF statement to extract verified rows, check balances, and export in seconds.
                      </p>
                    </div>

                    {/* Enhanced Upload Dropzone with subtle PDF → Excel visual */}
                    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      {/* Visual PDF → Excel flow bar */}
                      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center gap-1.5 rounded-lg border border-red-200/80 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                            <FileText className="h-3.5 w-3.5" />
                            PDF Statement
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400" />
                          <div className="flex items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            <FileSpreadsheet className="h-3.5 w-3.5" />
                            Excel / CSV
                          </div>
                        </div>
                        <span className="hidden sm:inline text-[11px] font-medium text-slate-500">
                          350+ banks supported
                        </span>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="application/pdf,image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleFileSelect(f);
                          e.target.value = "";
                        }}
                      />
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragging(false);
                          const f = e.dataTransfer.files?.[0];
                          if (f) handleFileSelect(f);
                        }}
                        className={`group flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-11 text-center transition-colors ${
                          isDragging
                            ? "border-blue-600 bg-blue-50/60"
                            : "border-slate-300 bg-slate-50/50 hover:border-blue-400 hover:bg-blue-50/30"
                        }`}
                      >
                        <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                          <FileUp className="h-6 w-6" strokeWidth={1.75} />
                        </div>
                        <p className="text-base font-semibold text-slate-900">
                          Drop your bank statement PDF here
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Supports digital PDFs, scanned statements (OCR), and images (PNG, JPG)
                        </p>
                        <span className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm group-hover:bg-blue-700 transition-colors">
                          Choose PDF File
                        </span>
                      </div>

                      {/* Supported bank formats by detected country with bank logo marks */}
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
                        <span className="font-medium text-slate-600 mr-0.5">Popular banks:</span>
                        {popularBanks.map((bank) => (
                          <span
                            key={bank.name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-sm"
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white ${bank.bg}`}
                            >
                              {bank.abbr}
                            </span>
                            {bank.name}
                          </span>
                        ))}
                        <span className="text-[11px] text-slate-400">+350 more</span>
                      </div>
                    </div>

                    {/* Security Badges */}
                    <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          icon: ShieldCheck,
                          title: "256-bit SSL Encrypted",
                          sub: "Bank-grade transfer security",
                        },
                        {
                          icon: Trash2,
                          title: "Privacy First",
                          sub: "Files auto-deleted after processing",
                        },
                        {
                          icon: Lock,
                          title: "Razorpay Secured",
                          sub: "Server-verified UPI & card checkout",
                        },
                      ].map(({ icon: Icon, title, sub }) => (
                        <div
                          key={title}
                          className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-sm"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-900">{title}</p>
                            <p className="truncate text-[10px] text-slate-500">{sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* File selected card */}
                {(stage === "selected" || isWorking || stage === "extracted") && selectedFile && (
                  <div className="w-full space-y-3">
                    <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600">
                        <FileText className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">{selectedFile.name}</p>
                        <p className="text-xs text-slate-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      {stage === "selected" && (
                        <button
                          onClick={handleRemoveFile}
                          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                          aria-label="Remove file"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {detectingPages && (
                      <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                        Detecting normal vs scanned (OCR) pages…
                      </div>
                    )}
                    {!detectingPages && detectedPages && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200/80 bg-blue-50/50 px-3.5 py-2.5 text-xs">
                        <div className="flex flex-wrap items-center gap-2 text-slate-800">
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <FileText className="h-3.5 w-3.5 text-blue-600" />
                            {detectedPages.normal} normal
                          </span>
                          <span className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <ScanText className="h-3.5 w-3.5 text-blue-600" />
                            {detectedPages.ocr} OCR
                          </span>
                          <span className="text-slate-500">
                            ({detectedPages.total} total)
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-blue-700">
                          Calculator synced →
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Progress bar */}
                {(stage === "extracting" || stage === "ocr_running") && extractProgress && (
                  <div className="w-full space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Reading page {extractProgress.page} of {extractProgress.total}…</span>
                      <span className="font-mono">{Math.round((extractProgress.page / Math.max(extractProgress.total, 1)) * 100)}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-2 rounded-full bg-blue-600 transition-all duration-500 ease-out"
                        style={{ width: `${extractProgress.total > 0 ? (extractProgress.page / extractProgress.total) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Status messages */}
                {["authorizing", "ocr_reauth", "converting"].includes(stage) && (
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-700">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {stage === "authorizing" && "Preparing conversion…"}
                    {stage === "ocr_reauth" && "Running OCR on scanned pages…"}
                    {stage === "converting" && "Building your editable preview…"}
                  </div>
                )}
                {stage === "done" && (
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                    <Check className="h-4 w-4" />
                    Done. Opening your preview…
                  </div>
                )}

                {/* Primary action button */}
                {stage === "selected" && (
                  <Button
                    size="lg"
                    onClick={handleExtract}
                    className="w-full sm:w-auto px-10 h-11 bg-blue-600 text-white hover:bg-blue-700 text-sm font-semibold shadow-sm rounded-xl"
                  >
                    Convert to Excel
                  </Button>
                )}
                {stage === "extracted" && (
                  <Button
                    size="lg"
                    onClick={handleConvert}
                    className="w-full sm:w-auto px-10 h-11 bg-blue-600 text-white hover:bg-blue-700 text-sm font-semibold shadow-sm rounded-xl"
                  >
                    Open Editable Preview
                  </Button>
                )}
                {isWorking && !["extracted", "done"].includes(stage) && (
                  <Button size="lg" disabled className="px-10 h-11 bg-blue-300 text-white rounded-xl">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing…
                  </Button>
                )}
              </div>

              {/* ── SAMPLE OUTPUT PREVIEW + COMPATIBILITY + GENUINE REVIEWS ── */}
              <div className="mx-auto mt-10 w-full max-w-2xl space-y-6">
                {/* Sample Output Preview */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <TableIcon className="h-3.5 w-3.5 text-blue-600" />
                      <span className="text-xs font-semibold text-slate-800">
                        Sample Excel Output Preview
                      </span>
                    </div>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                      Balance Verified ✓
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px]">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          <th className="px-3.5 py-2">Date</th>
                          <th className="px-3.5 py-2">Description</th>
                          <th className="px-3.5 py-2 text-right">Debit</th>
                          <th className="px-3.5 py-2 text-right">Credit</th>
                          <th className="px-3.5 py-2 text-right">Balance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {SAMPLE_ROWS.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50">
                            <td className="px-3.5 py-2 whitespace-nowrap text-slate-600">{row.date}</td>
                            <td className="px-3.5 py-2 font-sans text-slate-800">{row.desc}</td>
                            <td className="px-3.5 py-2 text-right text-rose-600">{row.debit || "—"}</td>
                            <td className="px-3.5 py-2 text-right text-emerald-600">{row.credit || "—"}</td>
                            <td className="px-3.5 py-2 text-right font-semibold text-slate-900">{row.balance}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Accounting Software Compatibility (Export-ready formats with brand logos) */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3">
                    <h2 className="text-xs font-bold text-slate-900">
                      Accounting Software Compatible Exports
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Clean column structure formatted for direct import — no merged cells.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {/* Zoho Books */}
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-3 py-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#226DB4] text-white shadow-sm">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M9 8h6M9 12h4" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900">Zoho Books</p>
                        <p className="text-[10px] text-slate-500">Export-ready CSV &amp; XLSX</p>
                      </div>
                    </div>

                    {/* QuickBooks */}
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-3 py-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2CA01C] text-white shadow-sm">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <circle cx="9.5" cy="12" r="4.5" />
                          <path d="M14 7.5v9a2.5 2.5 0 0 0 5 0V12" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900">QuickBooks</p>
                        <p className="text-[10px] text-slate-500">Export-ready CSV &amp; IIF</p>
                      </div>
                    </div>

                    {/* Tally */}
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-3 py-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B5FA5] text-white shadow-sm">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.3">
                          <path d="M5 7h14M12 7v11" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900">Tally</p>
                        <p className="text-[10px] text-slate-500">Export-ready XLSX &amp; CSV</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Review Carousel + Verified Rating (4.9/5 from 87 reviews in layout.tsx) */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-slate-900">4.9 / 5</span>
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        Based on 87 verified reviews
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous review"
                        onClick={() =>
                          setReviewIdx((i) => (i - 1 + GENUINE_REVIEWS.length) % GENUINE_REVIEWS.length)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next review"
                        onClick={() => setReviewIdx((i) => (i + 1) % GENUINE_REVIEWS.length)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-100 bg-slate-50/60 p-4">
                    <div className="flex gap-0.5 mb-2">
                      {Array.from({ length: GENUINE_REVIEWS[reviewIdx].stars }).map((_, j) => (
                        <Star key={j} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">
                      &ldquo;{GENUINE_REVIEWS[reviewIdx].quote}&rdquo;
                    </p>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      {GENUINE_REVIEWS[reviewIdx].name}{" "}
                      <span className="font-normal text-slate-500">
                        · {GENUINE_REVIEWS[reviewIdx].role}
                      </span>
                    </p>
                  </div>

                  <div className="mt-3 flex justify-center gap-1.5">
                    {GENUINE_REVIEWS.map((r, i) => (
                      <button
                        key={r.name}
                        type="button"
                        aria-label={`Show review by ${r.name}`}
                        onClick={() => setReviewIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          reviewIdx === i ? "w-5 bg-blue-600" : "w-1.5 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </main>

            {/* ── RIGHT VERTICAL PANEL: Interactive PAYG Calculator (pinned Pay button) ── */}
            <aside className="hidden lg:flex w-[370px] xl:w-[400px] shrink-0 flex-col border-l border-slate-200 bg-slate-50/60 sticky top-14 h-[calc(100vh-3.5rem)]">
              <PaygSliderCard
                embedded
                compact
                initialTextPages={detectedPages?.normal ?? 10}
                initialOcrPages={detectedPages?.ocr ?? 0}
                onNeedsAuth={() => setShowLogin(true)}
                onPaymentSuccess={() => {
                  showToast("Payment verified! Unused page value is saved for future conversions.", "success");
                }}
              />
            </aside>
          </div>
        </SidebarInset>
      </SidebarProvider>

      {/* PAYG Slider Modal (mobile / trial_complete fallback) */}
      <Modal
        isOpen={showPaygModal}
        onClose={() => setShowPaygModal(false)}
        className="max-w-md p-0 bg-transparent border-0 shadow-none"
      >
        <PaygSliderCard
          compact
          initialTextPages={detectedPages?.normal ?? 10}
          initialOcrPages={detectedPages?.ocr ?? 0}
          onNeedsAuth={() => {
            setShowPaygModal(false);
            setShowLogin(true);
          }}
          onPaymentSuccess={() => {
            setShowPaygModal(false);
            showToast("Payment verified! Your unused page value is ready to use.", "success");
          }}
        />
      </Modal>

      {/* PDF password modal */}
      {passwordPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
            <h2 className="mb-1 text-sm font-semibold text-slate-900">Password Protected</h2>
            <p className="mb-4 text-xs text-slate-500">
              {passwordPrompt.incorrect ? "Incorrect password. Try again." : "This PDF requires a password."}
            </p>
            <input
              type="password"
              value={pdfPassword}
              onChange={(e) => setPdfPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitPassword()}
              placeholder="Enter PDF password"
              className="mb-3 h-9 w-full rounded-lg border border-slate-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={submitPassword}
                className="flex-1 rounded-lg bg-slate-900 py-2 text-xs font-medium text-white hover:bg-slate-800"
              >
                Unlock
              </button>
              <button
                onClick={() => { setPasswordPrompt(null); setStage("selected"); }}
                className="flex-1 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login modal */}
      {showLogin && (
        <LoginModal
          isOpen
          onClose={() => setShowLogin(false)}
          onLoginSuccess={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}
