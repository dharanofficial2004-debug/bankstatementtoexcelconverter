"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import LoginModal from "@/components/app/LoginModal";
import { PaygSliderCard } from "@/components/app/PaygSliderCard";
import { useToast } from "@/components/ui/Toast";
import { CheckCircle2, ShieldCheck, ArrowRight, FileSpreadsheet } from "lucide-react";
import "@/app/admin/admin.css";

export default function PricingPage() {
  const { showToast } = useToast();
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-4">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Simple Pay-As-You-Go Pricing
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Pay only for the pages you convert
            </h1>
            <p className="mt-3 text-base text-slate-600 max-w-xl mx-auto">
              No subscriptions, no fixed packs, no expiry. Slide to choose your pages or upload your PDF to auto-detect normal and scanned (OCR) pages instantly.
            </p>
          </div>

          {/* Interactive PAYG Slider Card */}
          <PaygSliderCard
            onNeedsAuth={() => setShowLoginModal(true)}
            onPaymentSuccess={() => {
              showToast("Payment verified! Your unused page value is ready in your account.", "success");
            }}
          />

          {/* Transparent guarantees */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3 text-center">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <CheckCircle2 className="mx-auto h-5 w-5 text-emerald-600 mb-2" />
              <h2 className="text-xs font-bold text-slate-900">Unused Value Carries Forward</h2>
              <p className="mt-1 text-[11px] text-slate-500">
                Any unused balance stays in your account for future conversions.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <ShieldCheck className="mx-auto h-5 w-5 text-blue-600 mb-2" />
              <h2 className="text-xs font-bold text-slate-900">Secured by Razorpay</h2>
              <p className="mt-1 text-[11px] text-slate-500">
                UPI &amp; cards in India (INR) and international cards (USD), verified server-side.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <ArrowRight className="mx-auto h-5 w-5 text-indigo-600 mb-2" />
              <h2 className="text-xs font-bold text-slate-900">Free Trial Included</h2>
              <p className="mt-1 text-[11px] text-slate-500">
                Try up to 3 text pages or 1 scanned page free before you pay.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/app"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Go to Converter
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />

      {showLoginModal && (
        <LoginModal
          isOpen
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setShowLoginModal(false);
            showToast("Signed in! You can now complete your checkout.", "success");
          }}
        />
      )}
    </div>
  );
}
