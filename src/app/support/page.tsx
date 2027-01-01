"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ChevronLeft,
  LifeBuoy,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  ShieldCheck,
  UserRound,
  Clock,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { UserSidebar } from "@/components/app/UserSidebar";
import { PaygSliderCard } from "@/components/app/PaygSliderCard";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/admin/ui/sidebar";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Badge } from "@/components/admin/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import "@/app/admin/admin.css";

const LoginModal = dynamic(() => import("@/components/app/LoginModal"), { ssr: false });

const CATEGORIES = [
  "Conversion / OCR Issue",
  "Billing & Payment",
  "Account & Credits",
  "Bug Report",
  "Feature Request",
];

const GUEST_TICKET_KEY = "ste_last_support_ref";

interface SupportTicket {
  id?: string;
  ticket_ref: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

function ticketBadgeVariant(status: string) {
  if (status === "resolved" || status === "closed") return "success" as const;
  if (status === "in_progress") return "default" as const;
  return "warning" as const;
}

export default function SupportPage() {
  const { showToast } = useToast();
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showPaygModal, setShowPaygModal] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [referenceId, setReferenceId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTickets = useCallback(async (accessToken?: string) => {
    setLoadingTickets(true);
    try {
      const headers: Record<string, string> = {};
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
      const guestRef =
        typeof window !== "undefined" ? localStorage.getItem(GUEST_TICKET_KEY) || "" : "";
      const url = !accessToken && guestRef
        ? `/api/support?ref=${encodeURIComponent(guestRef)}`
        : "/api/support";

      const res = await fetch(url, { headers });
      const data = await res.json();
      if (data?.ok && Array.isArray(data.tickets)) {
        setTickets(data.tickets);
      }
    } catch {
      /* ignore */
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      void loadTickets();
      return;
    }
    let mounted = true;
    const sync = (session: { access_token: string; user: { email?: string; user_metadata?: Record<string, unknown> } } | null) => {
      if (!mounted) return;
      setIsSignedIn(Boolean(session));
      const userEmail = session?.user?.email || "";
      setAccountEmail(userEmail);
      if (userEmail) setEmail((prev) => prev || userEmail);
      const fullName =
        (session?.user?.user_metadata?.full_name as string | undefined) ||
        (session?.user?.user_metadata?.name as string | undefined) ||
        "";
      if (fullName) setName((prev) => prev || fullName);
      void loadTickets(session?.access_token);
    };

    supabase.auth.getSession().then(({ data: { session } }) => sync(session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => sync(session));

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadTickets]);

  const activeTicket = tickets.find(
    (t) => t.status === "open" || t.status === "in_progress"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      let token: string | undefined;
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          token = session.access_token;
          headers.Authorization = `Bearer ${token}`;
        }
      }

      const res = await fetch("/api/support", {
        method: "POST",
        headers,
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          referenceId: referenceId.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data?.existingTicket) {
          setTickets((prev) =>
            prev.some((t) => t.ticket_ref === data.existingTicket.ticket_ref)
              ? prev
              : [data.existingTicket, ...prev]
          );
        }
        setError(data.error || "Failed to send support ticket.");
        return;
      }

      if (typeof window !== "undefined" && data.ticketRef) {
        localStorage.setItem(GUEST_TICKET_KEY, data.ticketRef);
      }
      const created: SupportTicket = {
        ticket_ref: data.ticketRef,
        category,
        subject: subject.trim(),
        message: message.trim(),
        status: "open",
        created_at: new Date().toISOString(),
      };
      setTickets((prev) => [created, ...prev]);
      setSubject("");
      setMessage("");
      setReferenceId("");
      showToast("Support ticket submitted!", "success");
    } catch {
      setError("Network error. Please try again or email support@bankstatementtoexcelconverter.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const accountInitial = accountEmail.trim().charAt(0).toUpperCase();

  return (
    <div className="admin-theme min-h-screen bg-slate-50/50">
      <SidebarProvider defaultOpen={true}>
        <UserSidebar
          isSignedIn={isSignedIn}
          activePath="support"
          onRequestLogin={() => setShowLogin(true)}
          onOpenPayg={() => setShowPaygModal(true)}
        />

        <SidebarInset className="flex min-h-screen flex-col bg-slate-50/40">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4 md:px-6 shrink-0">
            <SidebarTrigger />
            <div className="h-4 w-px bg-slate-200" />
            <Link
              href="/app"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Converter
            </Link>
            <span className="flex-1" />
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
              Priority Support
            </div>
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

          <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                <LifeBuoy className="h-3.5 w-3.5" />
                Help &amp; Support
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Support Center
              </h1>
              <p className="text-sm text-slate-600">
                Raise one active support ticket at a time and track your ticket status below.
              </p>
            </div>

            {loadingTickets ? (
              <div className="flex items-center gap-2 text-xs text-slate-500 py-4">
                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                Loading your support tickets…
              </div>
            ) : activeTicket ? (
              /* Active ticket exists — block raising another until resolved */
              <Card className="border-blue-200 bg-white shadow-sm">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                      <CardTitle className="text-base font-bold text-slate-900">
                        Active Ticket: {activeTicket.ticket_ref}
                      </CardTitle>
                    </div>
                    <Badge variant={ticketBadgeVariant(activeTicket.status)} className="capitalize">
                      {activeTicket.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <CardDescription>
                    You already have an open ticket. Our team will reply to your email before a new ticket can be raised.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4 space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{activeTicket.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(activeTicket.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{activeTicket.subject}</p>
                    <p className="text-xs leading-relaxed text-slate-600 whitespace-pre-wrap">
                      {activeTicket.message}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              /* No active ticket — show ticket form */
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Raise a Support Ticket
                  </CardTitle>
                  <CardDescription>
                    Delivered directly to{" "}
                    <a
                      href="mailto:support@bankstatementtoexcelconverter.com"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      support@bankstatementtoexcelconverter.com
                    </a>
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-5">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="sup-name" className="text-xs font-semibold text-slate-700">
                          Your Name
                        </label>
                        <Input
                          id="sup-name"
                          required
                          placeholder="Full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="h-9 text-sm border-slate-200"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="sup-email" className="text-xs font-semibold text-slate-700">
                          Email Address
                        </label>
                        <Input
                          id="sup-email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-9 text-sm border-slate-200"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="sup-cat" className="text-xs font-semibold text-slate-700">
                          Category
                        </label>
                        <select
                          id="sup-cat"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 focus-visible:border-blue-600"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="sup-ref" className="text-xs font-semibold text-slate-700">
                          Payment / Order ID <span className="font-normal text-slate-400">(optional)</span>
                        </label>
                        <Input
                          id="sup-ref"
                          placeholder="e.g. order_Qx... or job ref"
                          value={referenceId}
                          onChange={(e) => setReferenceId(e.target.value)}
                          className="h-9 text-sm border-slate-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sup-subject" className="text-xs font-semibold text-slate-700">
                        Subject
                      </label>
                      <Input
                        id="sup-subject"
                        required
                        maxLength={200}
                        placeholder="Brief summary of your issue"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="h-9 text-sm border-slate-200"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sup-msg" className="text-xs font-semibold text-slate-700">
                        Message
                      </label>
                      <textarea
                        id="sup-msg"
                        required
                        rows={5}
                        maxLength={4000}
                        placeholder="Describe what happened, bank name, or any error message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 focus-visible:border-blue-600"
                      />
                    </div>

                    {error && (
                      <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        Typical response within 24 hours
                      </span>
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Submit Ticket
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Past / All Ticket History */}
            {tickets.length > 0 && (
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader className="border-b border-slate-100 pb-3">
                  <CardTitle className="text-sm font-semibold text-slate-900">
                    Your Support Tickets
                  </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-slate-100 p-0">
                  {tickets.map((t) => (
                    <div key={t.ticket_ref} className="flex items-start justify-between gap-3 px-5 py-3.5">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-800">
                            {t.ticket_ref}
                          </span>
                          <span className="text-[11px] text-slate-400">· {t.category}</span>
                        </div>
                        <p className="truncate text-xs font-medium text-slate-800">{t.subject}</p>
                        <p className="text-[11px] text-slate-500">
                          {new Date(t.created_at).toLocaleString()}
                        </p>
                      </div>
                      <Badge variant={ticketBadgeVariant(t.status)} className="shrink-0 capitalize">
                        {t.status.replace("_", " ")}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>

      <Modal
        isOpen={showPaygModal}
        onClose={() => setShowPaygModal(false)}
        className="max-w-md p-0 bg-transparent border-0 shadow-none"
      >
        <PaygSliderCard
          compact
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
