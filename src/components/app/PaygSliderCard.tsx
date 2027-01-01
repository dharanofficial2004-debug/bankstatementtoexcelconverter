"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FileUp,
  Lock,
  Loader2,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Wallet,
} from "lucide-react";
import {
  calculatePaygPrice,
  formatCurrencyAmount,
  formatRate,
  PAYG_PRICING,
  type SupportedCurrency,
} from "@/lib/pricing";
import { startPaygPageCheckout } from "@/lib/checkout";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Separator } from "@/components/admin/ui/separator";

interface PaygSliderCardProps {
  initialTextPages?: number;
  initialOcrPages?: number;
  onNeedsAuth?: () => void;
  onPaymentSuccess?: (details: { currency: string; amount: number }) => void;
  compact?: boolean;
  embedded?: boolean;
}

const DESIGNATIONS = [
  "Accountant",
  "CA / CPA",
  "Business Owner",
  "Bookkeeper",
  "Finance Analyst",
  "Student",
  "Other",
];

export function PaygSliderCard({
  initialTextPages = 10,
  initialOcrPages = 0,
  onNeedsAuth,
  onPaymentSuccess,
  compact = false,
  embedded = false,
}: PaygSliderCardProps) {
  const [currency, setCurrency] = useState<SupportedCurrency>("USD");
  const [country, setCountry] = useState<string>("US");
  const [textPages, setTextPages] = useState<number>(initialTextPages);
  const [ocrPages, setOcrPages] = useState<number>(initialOcrPages);

  // Auth sync: hide signup fields once signed in anywhere
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  // Inline signup details (shown only when NOT signed in)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [designation, setDesignation] = useState("Accountant");
  const [customDesignation, setCustomDesignation] = useState("");

  const [detecting, setDetecting] = useState(false);
  const [detectedLabel, setDetectedLabel] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Fetch server-side geo currency only (no user currency toggle)
  useEffect(() => {
    let active = true;
    fetch("/api/pricing/geo")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data?.currency === "INR" || data?.currency === "USD") {
          setCurrency(data.currency);
        }
        if (typeof data?.country === "string") {
          setCountry(data.country);
        }
      })
      .catch(() => {
        /* fallback to USD */
      });
    return () => {
      active = false;
    };
  }, []);

  // Stay synced with Supabase auth state
  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      setSignedInEmail(session?.user?.email ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setSignedInEmail(session?.user?.email ?? null);
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setTextPages(initialTextPages);
  }, [initialTextPages]);

  useEffect(() => {
    setOcrPages(initialOcrPages);
  }, [initialOcrPages]);

  const cfg = PAYG_PRICING[currency];
  const calc = useMemo(
    () => calculatePaygPrice(textPages, ocrPages, currency),
    [textPages, ocrPages, currency]
  );

  const effectiveDesignation =
    designation === "Other" ? customDesignation.trim() || "Other" : designation;

  const handleAutoDetectPdf = async (file: File) => {
    setDetecting(true);
    setError(null);
    setDetectedLabel(null);
    try {
      const pdfjs = await import("pdfjs-dist");
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      }
      const buf = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: buf }).promise;
      let normal = 0;
      let scanned = 0;
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const chars = content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join("")
          .trim().length;
        if (chars >= 40) normal += 1;
        else scanned += 1;
      }
      setTextPages(normal);
      setOcrPages(scanned);
      setDetectedLabel(
        `${doc.numPages} page${doc.numPages === 1 ? "" : "s"} detected (${normal} normal, ${scanned} OCR)`
      );
    } catch {
      setError("Could not read PDF automatically. Adjust the sliders below.");
    } finally {
      setDetecting(false);
    }
  };

  const handleCheckout = async () => {
    setError(null);
    setSuccessMsg(null);

    if (!supabase) {
      setError("Authentication service is not configured.");
      return;
    }

    setProcessing(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      let activeSession = sessionData.session;

      if (!activeSession) {
        const trimmedName = fullName.trim();
        const trimmedEmail = email.trim();
        if (!trimmedName) {
          setError("Please enter your full name.");
          setProcessing(false);
          return;
        }
        if (!trimmedEmail || !trimmedEmail.includes("@")) {
          setError("Please enter a valid email address.");
          setProcessing(false);
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          setProcessing(false);
          return;
        }
        if (designation === "Other" && !customDesignation.trim()) {
          setError("Please type your designation.");
          setProcessing(false);
          return;
        }

        const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              full_name: trimmedName,
              profession: effectiveDesignation,
            },
          },
        });

        if (signUpErr) {
          if (/already registered|already exists/i.test(signUpErr.message)) {
            const { data: signInData, error: signInErr } =
              await supabase.auth.signInWithPassword({
                email: trimmedEmail,
                password,
              });
            if (signInErr) {
              setError("This email already exists. Check your password to sign in and pay.");
              setProcessing(false);
              return;
            }
            activeSession = signInData.session;
          } else {
            setError(signUpErr.message);
            setProcessing(false);
            return;
          }
        } else {
          activeSession = signUpData.session;
        }

        if (!activeSession) {
          setSuccessMsg("Account created! Please confirm your email, then click Pay again.");
          setProcessing(false);
          return;
        }

        await fetch("/api/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${activeSession.access_token}`,
          },
          body: JSON.stringify({}),
        }).catch(() => {});

        setSignedInEmail(activeSession.user.email ?? trimmedEmail);
      }

      const { needsAuth } = await startPaygPageCheckout(
        {
          textPages: calc.textPages,
          ocrPages: calc.ocrPages,
          customerName: fullName.trim() || activeSession.user.user_metadata?.full_name || "",
          customerEmail: activeSession.user.email || email.trim(),
          designation: effectiveDesignation,
        },
        {
          onProcessing: setProcessing,
          onSuccess: (details) => {
            setSuccessMsg(
              `Payment confirmed (${formatCurrencyAmount(details.amount, details.currency as SupportedCurrency)}). Balance saved.`
            );
            onPaymentSuccess?.(details);
          },
          onError: (msg) => setError(msg),
        }
      );
      if (needsAuth) {
        onNeedsAuth?.();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setProcessing(false);
    }
  };

  return (
    <div
      className={
        embedded
          ? "admin-theme flex h-full w-full flex-col"
          : "admin-theme w-full rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-4"
      }
    >
      {/* Scrollable top area when embedded so the Pay button below is ALWAYS visible */}
      <div className={embedded ? "flex-1 overflow-y-auto px-5 pt-5 pb-3 space-y-4" : "space-y-4"}>
        {/* Header + Server-Detected Currency Badge */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-700 border border-blue-200/80 mb-1">
              Pay-As-You-Go Top-Up
            </span>
            <h2 className={compact ? "text-base font-bold text-slate-900" : "text-lg font-bold text-slate-900"}>
              Page Credits Calculator
            </h2>
          </div>

          <span className="shrink-0 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
            {currency === "INR" ? "₹ INR · India" : `$ USD · ${country}`}
          </span>
        </div>

        {/* Inline Account / Signup fields — hidden once signed in */}
        {signedInEmail ? (
          <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs text-blue-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
            <span className="truncate">
              Account: <strong>{signedInEmail}</strong>
            </span>
          </div>
        ) : (
          <div className="space-y-2 rounded-xl border border-slate-200/90 bg-white p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              1. Account Details
            </p>
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-8 text-xs border-slate-200 bg-white focus-visible:border-blue-600"
              />
              <Input
                type="email"
                placeholder="Work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-8 text-xs border-slate-200 bg-white focus-visible:border-blue-600"
              />
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-8 pr-9 text-xs border-slate-200 bg-white focus-visible:border-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                aria-label="Designation"
                className="flex h-8 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 focus-visible:border-blue-600"
              >
                {DESIGNATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {designation === "Other" && (
                <Input
                  type="text"
                  placeholder="Enter your designation"
                  value={customDesignation}
                  onChange={(e) => setCustomDesignation(e.target.value)}
                  className="h-8 text-xs border-slate-200 bg-white focus-visible:border-blue-600"
                  autoFocus
                />
              )}
            </div>
          </div>
        )}

        {/* Page Selection Sliders */}
        <div className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {signedInEmail ? "1. Select Paid Pages" : "2. Select Paid Pages"}
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleAutoDetectPdf(f);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              disabled={detecting}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline disabled:opacity-50"
            >
              {detecting ? <Loader2 className="h-3 w-3 animate-spin" /> : <FileUp className="h-3 w-3" />}
              {detecting ? "Reading…" : "Auto-detect PDF"}
            </button>
          </div>

          {detectedLabel && (
            <div className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/70 px-2.5 py-1.5 text-[11px] text-blue-900">
              <Check className="h-3 w-3 shrink-0 text-blue-600" />
              <span className="truncate">{detectedLabel}</span>
            </div>
          )}

          {/* Normal PDF Pages Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="payg-text-pages" className="font-semibold text-slate-800">
                Normal PDF pages
              </label>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500">
                  {formatRate(cfg.textPageRate, currency)}/pg
                </span>
                <span className="min-w-[2.25rem] rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-center font-mono text-[11px] font-semibold text-blue-700">
                  {calc.textPages}
                </span>
              </div>
            </div>
            <input
              id="payg-text-pages"
              type="range"
              min={0}
              max={200}
              step={1}
              value={Math.min(200, calc.textPages)}
              onChange={(e) => setTextPages(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600"
            />
          </div>

          {/* Scanned / OCR Pages Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="payg-ocr-pages" className="font-semibold text-slate-800">
                Scanned / OCR pages
              </label>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500">
                  {formatRate(cfg.ocrPageRate, currency)}/pg
                </span>
                <span className="min-w-[2.25rem] rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-center font-mono text-[11px] font-semibold text-blue-700">
                  {calc.ocrPages}
                </span>
              </div>
            </div>
            <input
              id="payg-ocr-pages"
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.min(100, calc.ocrPages)}
              onChange={(e) => setOcrPages(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600"
            />
          </div>
        </div>
      </div>

      {/* Pinned bottom checkout bar — ALWAYS visible without scrolling */}
      <div
        className={
          embedded
            ? "shrink-0 border-t border-slate-200 bg-white px-5 py-4 space-y-3"
            : "space-y-3"
        }
      >
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Conversion cost</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              {formatCurrencyAmount(calc.rawSubtotal, currency)}
            </span>
          </div>

          <div className="flex justify-between text-slate-600">
            <span>Minimum {formatCurrencyAmount(cfg.minPurchase, currency)} top-up</span>
            <span
              className={`font-mono tabular-nums font-medium ${
                calc.minApplied ? "text-amber-700" : "text-slate-400"
              }`}
            >
              {calc.minApplied ? `+${formatCurrencyAmount(calc.minAdjustment, currency)}` : "Met"}
            </span>
          </div>

          <div className="flex justify-between text-emerald-700">
            <span className="inline-flex items-center gap-1 font-medium">
              <Wallet className="h-3 w-3 shrink-0" />
              Remaining balance
            </span>
            <span className="font-mono tabular-nums font-semibold">
              {formatCurrencyAmount(calc.minAdjustment, currency)}
            </span>
          </div>

          <Separator className="my-1.5 bg-slate-200" />

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">Total Payable</span>
            <span className="font-mono text-xl font-extrabold tabular-nums text-blue-600">
              {formatCurrencyAmount(calc.total, currency)}
            </span>
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        <Button
          type="button"
          disabled={processing}
          onClick={() => void handleCheckout()}
          className="w-full h-11 bg-blue-600 text-white hover:bg-blue-700 text-sm font-semibold shadow-sm rounded-xl"
        >
          {processing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Lock className="h-4 w-4" />
              {signedInEmail
                ? `Pay ${formatCurrencyAmount(calc.total, currency)} securely`
                : `Create Account & Pay ${formatCurrencyAmount(calc.total, currency)}`}
            </>
          )}
        </Button>

        <p className="text-center text-[11px] text-slate-500">
          {currency === "INR" ? "UPI, Cards & NetBanking" : "Visa, Mastercard & Amex"} via Razorpay · 256-bit SSL
        </p>
      </div>
    </div>
  );
}
