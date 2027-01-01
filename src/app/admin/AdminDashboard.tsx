"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Cpu,
  DollarSign,
  RefreshCw,
  Search,
  Calendar,
  Zap,
  Clock,
  Activity,
  BarChart2,
  CreditCard,
  Download,
  Filter,
  Globe,
  AlertCircle,
} from "lucide-react";
import { AdminSidebar, type AdminTab } from "@/components/admin/AdminSidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/admin/ui/sidebar";
import { Separator } from "@/components/admin/ui/separator";
import { Button } from "@/components/admin/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import { Badge } from "@/components/admin/ui/badge";
import { Input } from "@/components/admin/ui/input";
import { Skeleton } from "@/components/admin/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/admin/ui/table";

// ── Types ─────────────────────────────────────────────────────────────────────

interface AdminUserStat {
  sno: number;
  userId: string;
  email: string;
  country: string | null;
  createdAt: string;
  lastSignInAt: string | null;
  conversionsUsed: number;
  plan: string;
  profession: string | null;
  paidCredits: number;
  trialConsumed: boolean;
  hasPaid: boolean;
  totalPaidAmount: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  aiCalls: number;
}

interface AdminGuestSession {
  id: string;
  country: string | null;
  city: string | null;
  region: string | null;
  createdAt: string;
  trialUsed: boolean;
  linked: boolean;
  conversions: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  aiCalls: number;
}

interface AiUsageLog {
  jobId: string;
  ownerType: string;
  email: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  durationMs: number;
  model: string;
  startedAt: string;
  status: string;
}

interface RecentJob {
  id: string;
  email: string;
  status: string;
  filename: string | null;
  extractionKind: string | null;
  createdAt: string;
  country: string | null;
  city: string | null;
}

interface AdminSummary {
  totalUsers: number;
  totalConversions: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  paidUsers: number;
  freeUsers: number;
}

interface AnalyticsData {
  funnel: {
    page_view: number;
    extract: number;
    convert: number;
    export: number;
    signup: number;
  };
  topCountries: { country: string; count: number }[];
  eventsPerDay: { date: string; count: number }[];
  topCtaPages?: { page: string; ctaSlot: string; clicks: number }[];
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
const fmtTime = (d: string) =>
  new Date(d).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
const formatCountry = (country: string | null) =>
  country ? countryNames.of(country.toUpperCase()) || country : "";

function exportCsv(data: Record<string, unknown>[], filename: string) {
  if (!data.length) return;
  const keys = Object.keys(data[0]);
  const rows = [
    keys.join(","),
    ...data.map((r) => keys.map((k) => JSON.stringify(r[k] ?? "")).join(",")),
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const tabMeta: Record<AdminTab, { title: string; subtitle: string }> = {
  overview: {
    title: "Overview",
    subtitle: "Key metrics, plan distribution, and recent conversion activity",
  },
  users: {
    title: "Users",
    subtitle: "Registered accounts, plans, credits, and AI token consumption",
  },
  guests: {
    title: "Guest Sessions",
    subtitle: "Anonymous trial sessions and account linking status",
  },
  ai: {
    title: "AI Usage",
    subtitle: "Last 100 Gemini API calls from gemini_attempts",
  },
  conversions: {
    title: "Conversions",
    subtitle: "Last 50 conversion jobs from conversion_jobs",
  },
  analytics: {
    title: "Analytics",
    subtitle: "Last 7 days of product funnel events and top countries",
  },
};

function statusBadgeVariant(status: string) {
  if (status === "ready" || status === "succeeded") return "success" as const;
  if (status === "failed") return "destructive" as const;
  return "warning" as const;
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [users, setUsers] = useState<AdminUserStat[]>([]);
  const [guestSessions, setGuestSessions] = useState<AdminGuestSession[]>([]);
  const [aiLogs, setAiLogs] = useState<AiUsageLog[]>([]);
  const [jobs, setJobs] = useState<RecentJob[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<
    "all" | "paid" | "free" | "lifetime" | "payg"
  >("all");
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/stats", { credentials: "include" });
      if (res.status === 401 || res.status === 403) {
        router.refresh();
        return;
      }
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError((d as { error?: string }).error || `Error ${res.status}`);
        return;
      }
      const data = await res.json();
      if (data.success) {
        setSummary(data.summary);
        setUsers(data.users || []);
        setGuestSessions(data.guestSessions || []);
        setAiLogs(data.aiUsageLogs || []);
        setJobs(data.recentJobs || []);
        setAnalytics(data.analytics || null);
      }
    } catch {
      setError("Failed to load stats.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void fetchStats();
  }, [fetchStats]);

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE", credentials: "include" });
    router.refresh();
  };

  const filteredUsers = useMemo(() => {
    let list = users;
    if (search) {
      const t = search.toLowerCase();
      list = list.filter((u) => u.email.toLowerCase().includes(t));
    }
    if (planFilter === "paid") list = list.filter((u) => u.hasPaid);
    if (planFilter === "free") list = list.filter((u) => !u.hasPaid);
    if (planFilter === "lifetime")
      list = list.filter((u) => u.plan === "lifetime");
    if (planFilter === "payg")
      list = list.filter(
        (u) => u.plan === "payg" || u.plan === "per_conversion"
      );
    return list;
  }, [users, search, planFilter]);

  const currentMeta = tabMeta[tab];

  return (
    <SidebarProvider>
      <AdminSidebar
        activeTab={tab}
        onTabChange={setTab}
        adminEmail={adminEmail}
        onLogout={handleLogout}
        counts={{
          users: summary?.totalUsers,
          guests: guestSessions.length,
          jobs: jobs.length,
        }}
      />

      <SidebarInset>
        {/* Top header bar */}
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-admin-border bg-admin-card/90 px-4 backdrop-blur-sm md:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold text-admin-foreground">
                {currentMeta.title}
              </h1>
              <p className="hidden truncate text-[11px] text-admin-muted-foreground sm:block">
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => void fetchStats()}
            disabled={loading}
          >
            <RefreshCw className={loading ? "animate-spin text-admin-primary" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </header>

        {/* Main content */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 md:p-6">
          {error && (
            <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Loading skeleton */}
          {loading && !summary && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-5 space-y-3">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-7 w-20" />
                      <Skeleton className="h-3 w-32" />
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Card>
                <CardContent className="p-5 space-y-3">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-40 w-full" />
                </CardContent>
              </Card>
            </div>
          )}

          {/* ── OVERVIEW ──────────────────────────────────────────────────── */}
          {tab === "overview" && summary && (
            <>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  {
                    label: "Total Users",
                    value: summary.totalUsers.toLocaleString(),
                    sub: `${summary.paidUsers} paid · ${summary.freeUsers} free`,
                    icon: Users,
                    iconWrap: "bg-blue-50 text-blue-600 border-blue-100",
                  },
                  {
                    label: "Conversions",
                    value: summary.totalConversions.toLocaleString(),
                    sub: "Successful (ready)",
                    icon: Zap,
                    iconWrap: "bg-emerald-50 text-emerald-600 border-emerald-100",
                  },
                  {
                    label: "Total AI Tokens",
                    value: summary.totalTokens.toLocaleString(),
                    sub: `In: ${summary.totalInputTokens.toLocaleString()} · Out: ${summary.totalOutputTokens.toLocaleString()}`,
                    icon: Cpu,
                    iconWrap: "bg-indigo-50 text-indigo-600 border-indigo-100",
                  },
                  {
                    label: "Est. AI Cost",
                    value: `$${summary.estimatedCostUsd.toFixed(4)}`,
                    sub: "Gemini · internal estimate",
                    icon: DollarSign,
                    iconWrap: "bg-violet-50 text-violet-600 border-violet-100",
                    valueClass: "text-emerald-600",
                  },
                ].map(({ label, value, sub, icon: Icon, iconWrap, valueClass }) => (
                  <Card key={label} className="transition-shadow hover:shadow-md">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-admin-muted-foreground">
                          {label}
                        </span>
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg border ${iconWrap}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <p
                        className={`text-2xl font-bold font-mono tracking-tight ${
                          valueClass ?? "text-admin-foreground"
                        }`}
                      >
                        {value}
                      </p>
                      <p className="mt-1 text-[11px] text-admin-muted-foreground">
                        {sub}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Plan breakdown */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <BarChart2 className="h-4 w-4 text-admin-primary" />
                    Plan Breakdown
                  </CardTitle>
                  <CardDescription>
                    Distribution of registered accounts across plans
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      {
                        label: "Lifetime",
                        count: users.filter((u) => u.plan === "lifetime").length,
                        cls: "bg-violet-50/70 text-violet-700 border-violet-200",
                      },
                      {
                        label: "PAYG",
                        count: users.filter(
                          (u) =>
                            u.plan === "payg" || u.plan === "per_conversion"
                        ).length,
                        cls: "bg-emerald-50/70 text-emerald-700 border-emerald-200",
                      },
                      {
                        label: "Free Trial",
                        count: users.filter(
                          (u) => u.plan === "free" && !u.trialConsumed
                        ).length,
                        cls: "bg-amber-50/70 text-amber-700 border-amber-200",
                      },
                      {
                        label: "Trial Used",
                        count: users.filter(
                          (u) => u.plan === "free" && u.trialConsumed
                        ).length,
                        cls: "bg-admin-muted text-admin-foreground border-admin-border",
                      },
                    ].map(({ label, count, cls }) => (
                      <div
                        key={label}
                        className={`rounded-xl border p-4 text-center ${cls}`}
                      >
                        <p className="text-2xl font-bold font-mono">{count}</p>
                        <p className="mt-1 text-xs font-medium">{label}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent conversions */}
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-admin-border/70 pb-4">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-admin-primary" />
                    Recent Conversions
                  </CardTitle>
                  <CardDescription>
                    Latest 10 bank statement conversion jobs
                  </CardDescription>
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-14">S.No</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>File</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="py-10 text-center text-admin-muted-foreground"
                        >
                          No conversions recorded yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      jobs.slice(0, 10).map((j, i) => (
                        <TableRow key={j.id}>
                          <TableCell className="text-admin-muted-foreground">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">{j.email}</TableCell>
                          <TableCell className="text-admin-muted-foreground">
                            {formatCountry(j.country) || "Unknown"}
                          </TableCell>
                          <TableCell className="text-admin-muted-foreground">
                            {j.city || "Unknown"}
                          </TableCell>
                          <TableCell className="max-w-[180px] truncate text-admin-muted-foreground">
                            {j.filename || "—"}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant={statusBadgeVariant(j.status)}>
                              {j.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                            {fmt(j.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>

              {/* Quick action shortcuts */}
              <div className="flex flex-wrap gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTab("users");
                    setPlanFilter("paid");
                  }}
                >
                  <CreditCard className="text-emerald-600" />
                  View Paid Users ({summary.paidUsers})
                </Button>
                <Button variant="outline" size="sm" onClick={() => setTab("ai")}>
                  <Cpu className="text-indigo-600" />
                  View AI Usage Logs
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTab("analytics")}
                >
                  <Globe className="text-admin-primary" />
                  View Analytics
                </Button>
              </div>
            </>
          )}

          {/* ── USERS ─────────────────────────────────────────────────────── */}
          {tab === "users" && (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-admin-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search email…"
                    className="pl-9"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Filter className="h-3.5 w-3.5 text-admin-muted-foreground mr-0.5" />
                  {(["all", "paid", "free", "lifetime", "payg"] as const).map(
                    (f) => (
                      <Button
                        key={f}
                        size="sm"
                        variant={planFilter === f ? "default" : "outline"}
                        className="capitalize"
                        onClick={() => setPlanFilter(f)}
                      >
                        {f}
                      </Button>
                    )
                  )}
                </div>
                <Button
                  size="sm"
                  variant="success"
                  onClick={() =>
                    exportCsv(
                      filteredUsers.map((u) => ({
                        sno: u.sno,
                        email: u.email,
                        country: formatCountry(u.country),
                        plan: u.plan,
                        conversions: u.conversionsUsed,
                        paid_credits: u.paidCredits,
                        input_tokens: u.inputTokens,
                        output_tokens: u.outputTokens,
                        total_tokens: u.totalTokens,
                        ai_calls: u.aiCalls,
                        ai_cost_usd: u.estimatedCostUsd.toFixed(4),
                        signup: fmt(u.createdAt),
                      })),
                      "users_export.csv"
                    )
                  }
                >
                  <Download />
                  Export CSV
                </Button>
              </div>

              <Card className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">S.No</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead>Signup</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead className="text-center">Plan</TableHead>
                      <TableHead className="text-center">Paid</TableHead>
                      <TableHead className="text-center">Conversions</TableHead>
                      <TableHead className="text-center">Credits</TableHead>
                      <TableHead>Profession</TableHead>
                      <TableHead className="text-right">Input Tokens</TableHead>
                      <TableHead className="text-right">Output Tokens</TableHead>
                      <TableHead className="text-right">Total Tokens</TableHead>
                      <TableHead className="text-right">AI Cost ($)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={14}
                          className="py-10 text-center text-admin-muted-foreground"
                        >
                          No users match filters.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredUsers.map((u) => {
                        const planVariant =
                          u.plan === "lifetime"
                            ? "violet"
                            : u.plan === "payg" || u.plan === "per_conversion"
                            ? "success"
                            : "secondary";
                        const planLabel =
                          u.plan === "lifetime"
                            ? "Lifetime"
                            : u.plan === "payg" || u.plan === "per_conversion"
                            ? "PAYG"
                            : "Free";
                        return (
                          <TableRow key={u.userId}>
                            <TableCell className="text-admin-muted-foreground">
                              {u.sno}
                            </TableCell>
                            <TableCell className="font-semibold">
                              {u.email}
                            </TableCell>
                            <TableCell className="text-admin-muted-foreground">
                              {formatCountry(u.country) || "Unknown"}
                            </TableCell>
                            <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3 opacity-60" />
                                {fmt(u.createdAt)}
                              </span>
                            </TableCell>
                            <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3 opacity-60" />
                                {u.lastSignInAt ? fmt(u.lastSignInAt) : "Never"}
                              </span>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant={planVariant}>{planLabel}</Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              {u.hasPaid ? (
                                <Badge variant="success">
                                  Paid ${u.totalPaidAmount.toFixed(0)}
                                </Badge>
                              ) : (
                                <span className="text-admin-muted-foreground">
                                  —
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="text-center font-mono">
                              {u.conversionsUsed}
                            </TableCell>
                            <TableCell className="text-center font-mono">
                              {u.paidCredits}
                            </TableCell>
                            <TableCell className="text-admin-muted-foreground">
                              {u.profession || "—"}
                            </TableCell>
                            <TableCell className="text-right font-mono tabular-nums text-blue-700">
                              {u.inputTokens.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right font-mono tabular-nums text-indigo-700">
                              {u.outputTokens.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right font-mono tabular-nums font-semibold">
                              {u.totalTokens.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right font-mono tabular-nums font-semibold text-emerald-600">
                              ${u.estimatedCostUsd.toFixed(4)}
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </Card>
            </>
          )}

          {/* ── GUEST SESSIONS ────────────────────────────────────────────── */}
          {tab === "guests" && (
            <Card className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-admin-border/70 pb-4">
                <div>
                  <CardTitle className="text-sm">Guest Sessions</CardTitle>
                  <CardDescription className="mt-1">
                    {guestSessions.length} sessions recorded
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="success"
                  onClick={() =>
                    exportCsv(
                      guestSessions.map((g) => ({
                        country: formatCountry(g.country) || "Unknown",
                        city: g.city || "",
                        region: g.region || "",
                        created_at: fmtTime(g.createdAt),
                        trial_used: g.trialUsed,
                        linked_to_account: g.linked,
                        conversions: g.conversions,
                        input_tokens: g.inputTokens,
                        output_tokens: g.outputTokens,
                        total_tokens: g.totalTokens,
                        ai_calls: g.aiCalls,
                        ai_cost_usd: g.estimatedCostUsd.toFixed(4),
                      })),
                      "guest_sessions_export.csv"
                    )
                  }
                >
                  <Download />
                  Export CSV
                </Button>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-14">S.No</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-center">Trial</TableHead>
                    <TableHead className="text-center">Session</TableHead>
                    <TableHead className="text-center">Conversions</TableHead>
                    <TableHead className="text-right">Input Tokens</TableHead>
                    <TableHead className="text-right">Output Tokens</TableHead>
                    <TableHead className="text-right">Total Tokens</TableHead>
                    <TableHead className="text-right">AI Cost ($)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {guestSessions.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={12}
                        className="py-10 text-center text-admin-muted-foreground"
                      >
                        No guest sessions recorded.
                      </TableCell>
                    </TableRow>
                  ) : (
                    guestSessions.map((guest, index) => (
                      <TableRow key={guest.id}>
                        <TableCell className="text-admin-muted-foreground">
                          {index + 1}
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCountry(guest.country) || "Unknown"}
                        </TableCell>
                        <TableCell className="text-admin-muted-foreground">
                          {guest.city || "—"}
                        </TableCell>
                        <TableCell className="text-admin-muted-foreground">
                          {guest.region || "—"}
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                          {fmtTime(guest.createdAt)}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant={guest.trialUsed ? "warning" : "secondary"}
                          >
                            {guest.trialUsed ? "Used" : "Not used"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant={guest.linked ? "success" : "outline"}
                          >
                            {guest.linked ? "Linked" : "Guest"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center font-mono">
                          {guest.conversions}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums text-blue-700">
                          {guest.inputTokens.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums text-indigo-700">
                          {guest.outputTokens.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums font-semibold">
                          {guest.totalTokens.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums font-semibold text-emerald-600">
                          ${guest.estimatedCostUsd.toFixed(4)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </Card>
          )}

          {/* ── AI USAGE ──────────────────────────────────────────────────── */}
          {tab === "ai" && (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-admin-muted-foreground">
                  Last 100 Gemini API calls from{" "}
                  <code className="rounded bg-admin-muted px-1.5 py-0.5 text-[11px] font-mono">
                    gemini_attempts
                  </code>{" "}
                  table.
                </p>
                <Button
                  size="sm"
                  variant="success"
                  onClick={() =>
                    exportCsv(
                      aiLogs.map((a, i) => ({
                        sno: i + 1,
                        email: a.email,
                        job_id: a.jobId,
                        model: a.model,
                        input_tokens: a.inputTokens,
                        output_tokens: a.outputTokens,
                        total_tokens: a.totalTokens,
                        cost_usd: a.estimatedCostUsd.toFixed(6),
                        duration_ms: a.durationMs,
                        started_at: a.startedAt,
                        status: a.status,
                      })),
                      "ai_usage.csv"
                    )
                  }
                >
                  <Download />
                  Export CSV
                </Button>
              </div>
              <Card className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12 text-center">S.No</TableHead>
                      <TableHead>User / Guest</TableHead>
                      <TableHead>Model</TableHead>
                      <TableHead className="text-right">Input</TableHead>
                      <TableHead className="text-right">Output</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="text-right">Cost ($)</TableHead>
                      <TableHead className="text-right">Duration</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead>Started</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aiLogs.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={10}
                          className="py-10 text-center text-admin-muted-foreground"
                        >
                          No AI calls recorded yet. Make a conversion to see data here.
                        </TableCell>
                      </TableRow>
                    ) : (
                      aiLogs.map((a, i) => (
                        <TableRow key={`${a.jobId}-${i}`}>
                          <TableCell className="text-center text-admin-muted-foreground">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">{a.email}</TableCell>
                          <TableCell className="font-mono text-[10px] text-admin-muted-foreground">
                            {a.model}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {a.inputTokens.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {a.outputTokens.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono font-semibold">
                            {a.totalTokens.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono text-emerald-600">
                            ${a.estimatedCostUsd.toFixed(6)}
                          </TableCell>
                          <TableCell className="text-right text-admin-muted-foreground">
                            {a.durationMs
                              ? `${(a.durationMs / 1000).toFixed(1)}s`
                              : "—"}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant={statusBadgeVariant(a.status)}>
                              {a.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                            {fmtTime(a.startedAt)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </>
          )}

          {/* ── CONVERSIONS ───────────────────────────────────────────────── */}
          {tab === "conversions" && (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-admin-muted-foreground">
                  Last 50 conversion jobs from{" "}
                  <code className="rounded bg-admin-muted px-1.5 py-0.5 text-[11px] font-mono">
                    conversion_jobs
                  </code>{" "}
                  table.
                </p>
                <Button
                  size="sm"
                  variant="success"
                  onClick={() =>
                    exportCsv(
                      jobs.map((j, i) => ({
                        sno: i + 1,
                        email: j.email,
                        status: j.status,
                        filename: j.filename || "",
                        kind: j.extractionKind || "",
                        created_at: fmt(j.createdAt),
                      })),
                      "conversions.csv"
                    )
                  }
                >
                  <Download />
                  Export CSV
                </Button>
              </div>
              <Card className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-14">S.No</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>File</TableHead>
                      <TableHead className="text-center">Kind</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="py-10 text-center text-admin-muted-foreground"
                        >
                          No conversions yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      jobs.map((j, i) => (
                        <TableRow key={j.id}>
                          <TableCell className="text-admin-muted-foreground">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-semibold">
                            {j.email}
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate text-admin-muted-foreground">
                            {j.filename || "—"}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="secondary">
                              {j.extractionKind || "text"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant={statusBadgeVariant(j.status)}>
                              {j.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-admin-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3 opacity-60" />
                              {fmt(j.createdAt)}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </>
          )}

          {/* ── ANALYTICS ─────────────────────────────────────────────────── */}
          {tab === "analytics" && (
            <>
              <p className="text-xs text-admin-muted-foreground">
                Last 7 days of events from{" "}
                <code className="rounded bg-admin-muted px-1.5 py-0.5 text-[11px] font-mono">
                  analytics_events
                </code>{" "}
                table.
              </p>

              {/* Funnel */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <BarChart2 className="h-4 w-4 text-admin-primary" />
                    Conversion Funnel (7 days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {analytics ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                      {[
                        {
                          label: "Page Views",
                          value: analytics.funnel.page_view,
                          cls: "bg-admin-muted text-admin-foreground border-admin-border",
                        },
                        {
                          label: "Extracts",
                          value: analytics.funnel.extract,
                          cls: "bg-blue-50 text-blue-700 border-blue-200",
                        },
                        {
                          label: "Converts",
                          value: analytics.funnel.convert,
                          cls: "bg-indigo-50 text-indigo-700 border-indigo-200",
                        },
                        {
                          label: "Exports",
                          value: analytics.funnel.export,
                          cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
                        },
                        {
                          label: "Signups",
                          value: analytics.funnel.signup,
                          cls: "bg-violet-50 text-violet-700 border-violet-200",
                        },
                      ].map(({ label, value, cls }) => (
                        <div
                          key={label}
                          className={`rounded-xl border px-4 py-4 text-center ${cls}`}
                        >
                          <p className="text-2xl font-bold font-mono">
                            {value.toLocaleString()}
                          </p>
                          <p className="mt-1 text-xs font-medium">{label}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-admin-muted-foreground">
                      No analytics data yet. Events will appear after users interact with the app.
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Events per day */}
              {analytics && analytics.eventsPerDay.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Activity className="h-4 w-4 text-admin-primary" />
                      Events Per Day
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex h-28 items-end gap-2">
                      {analytics.eventsPerDay.map(({ date, count }) => {
                        const max = Math.max(
                          ...analytics.eventsPerDay.map((e) => e.count)
                        );
                        const pct = max > 0 ? (count / max) * 100 : 0;
                        return (
                          <div
                            key={date}
                            className="flex flex-1 flex-col items-center gap-1"
                          >
                            <span className="text-[10px] font-mono text-admin-muted-foreground">
                              {count}
                            </span>
                            <div
                              className="w-full rounded-t-md bg-admin-primary/20 border border-admin-primary/30 transition-all hover:bg-admin-primary/35"
                              style={{
                                height: `${Math.max(pct, 6)}%`,
                                minHeight: "6px",
                              }}
                              title={`${date}: ${count}`}
                            />
                            <span className="text-[10px] text-admin-muted-foreground">
                              {date.slice(5)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Top countries */}
              <Card className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-admin-border/70 pb-4">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-admin-primary" />
                    Top Countries (7 days)
                  </CardTitle>
                  {analytics && (
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() =>
                        exportCsv(
                          analytics.topCountries.map((c, i) => ({
                            sno: i + 1,
                            country: c.country,
                            events: c.count,
                          })),
                          "top_countries.csv"
                        )
                      }
                    >
                      <Download />
                      Export
                    </Button>
                  )}
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-14">S.No</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead className="text-right">Events</TableHead>
                      <TableHead className="text-right">Share</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {!analytics || analytics.topCountries.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          className="py-8 text-center text-admin-muted-foreground"
                        >
                          No geo data yet. Countries appear after users visit the app.
                        </TableCell>
                      </TableRow>
                    ) : (
                      analytics.topCountries.map(({ country, count }, i) => {
                        const total = analytics.topCountries.reduce(
                          (s, c) => s + c.count,
                          0
                        );
                        const pct =
                          total > 0 ? ((count / total) * 100).toFixed(1) : "0";
                        return (
                          <TableRow key={country}>
                            <TableCell className="text-admin-muted-foreground">
                              {i + 1}
                            </TableCell>
                            <TableCell className="font-semibold">
                              {country}
                            </TableCell>
                            <TableCell className="text-right font-mono font-semibold">
                              {count.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-admin-muted">
                                  <div
                                    className="h-full rounded-full bg-admin-primary"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="w-10 text-right text-admin-muted-foreground">
                                  {pct}%
                                </span>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </Card>

              {/* Top CTA Source Pages & Button Slots */}
              <Card className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-admin-border/70 pb-4">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-admin-primary" />
                    Top Pages &amp; CTA Clicks (7 days)
                  </CardTitle>
                  {analytics?.topCtaPages && analytics.topCtaPages.length > 0 && (
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() =>
                        exportCsv(
                          (analytics.topCtaPages || []).map((c, i) => ({
                            sno: i + 1,
                            page: c.page,
                            cta_slot: c.ctaSlot,
                            clicks: c.clicks,
                          })),
                          "top_cta_pages.csv"
                        )
                      }
                    >
                      <Download />
                      Export
                    </Button>
                  )}
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-14">S.No</TableHead>
                      <TableHead>Source Page</TableHead>
                      <TableHead className="text-center">CTA Slot</TableHead>
                      <TableHead className="text-right">Clicks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {!analytics?.topCtaPages || analytics.topCtaPages.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          className="py-8 text-center text-admin-muted-foreground"
                        >
                          No CTA clicks recorded yet. Clicks from country, bank, and blog pages will appear here.
                        </TableCell>
                      </TableRow>
                    ) : (
                      analytics.topCtaPages.map((row, i) => (
                        <TableRow key={`${row.page}-${row.ctaSlot}`}>
                          <TableCell className="text-admin-muted-foreground">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-mono text-xs font-semibold">
                            {row.page}
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="secondary" className="capitalize">
                              {row.ctaSlot}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono font-semibold">
                            {row.clicks.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
