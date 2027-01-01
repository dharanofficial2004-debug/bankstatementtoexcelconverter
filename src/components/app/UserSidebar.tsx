"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Upload,
  CreditCard,
  Settings,
  LifeBuoy,
  LogOut,
  UserRound,
  ChevronsUpDown,
  Plus,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/admin/ui/sidebar";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/admin/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface DashboardPayment {
  id: string;
  description: string;
  pages: number;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
}

interface UserDashboardData {
  email: string;
  usage: {
    plan: string;
    paidCredits: number;
    conversionsUsed: number;
    trialConsumed: boolean;
  };
  payments: DashboardPayment[];
}

type PanelView = "payments" | "settings" | null;

interface UserSidebarProps {
  isSignedIn: boolean;
  onRequestLogin: () => void;
  onOpenPayg: () => void;
  activePath?: "app" | "preview" | "support";
}

export function UserSidebar({
  isSignedIn,
  onRequestLogin,
  onOpenPayg,
  activePath = "preview",
}: UserSidebarProps) {
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;

  const [data, setData] = useState<UserDashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [panel, setPanel] = useState<PanelView>(null);

  const fetchDashboard = useCallback(async () => {
    if (!supabase || !isSignedIn) {
      setData(null);
      return;
    }
    setLoading(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) return;
      const res = await fetch("/api/user/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.success) setData(json);
    } finally {
      setLoading(false);
    }
  }, [isSignedIn]);

  useEffect(() => {
    void fetchDashboard();
  }, [fetchDashboard]);

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    window.location.reload();
  };

  const email = data?.email || "";
  const initials = email ? email.slice(0, 2).toUpperCase() : "U";
  const credits = data?.usage.paidCredits ?? 0;

  return (
    <>
      <Sidebar>
        <SidebarHeader className={cn("h-14 justify-center", isCollapsed && "items-center px-2")}>
          <Link
            href="/"
            className={cn("flex items-center gap-2.5", isCollapsed && "justify-center")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon-96.png"
              alt="StatementToExcel"
              className="h-7 w-7 shrink-0 rounded-md object-contain"
            />
            {!isCollapsed && (
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold tracking-tight leading-tight text-slate-900">
                  StatementToExcel
                </span>
              </div>
            )}
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={activePath === "app"} tooltip="Convert PDF">
                  <Link href="/app">
                    <Upload />
                    {!isCollapsed && <span>Convert PDF</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip="Payment History"
                  onClick={() => (isSignedIn ? setPanel("payments") : onRequestLogin())}
                >
                  <CreditCard />
                  {!isCollapsed && <span>Payments</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip="Account Settings"
                  onClick={() => (isSignedIn ? setPanel("settings") : onRequestLogin())}
                >
                  <Settings />
                  {!isCollapsed && <span>Account Settings</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={activePath === "support"} tooltip="Support">
                  <Link href="/support">
                    <LifeBuoy />
                    {!isCollapsed && <span>Support</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          {/* Remaining Balance Card — docked at bottom of sidebar above account */}
          {!isCollapsed && (
            <div className="mt-auto rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  Remaining Balance
                </span>
                <Badge variant="secondary" className="text-[10px] capitalize bg-blue-50 text-blue-700 border-blue-200">
                  {isSignedIn ? data?.usage.plan || "free" : "guest"}
                </Badge>
              </div>
              <p className="text-xl font-bold font-mono text-slate-900">
                {isSignedIn ? `${credits} credit${credits === 1 ? "" : "s"}` : "Free trial"}
              </p>
              <Button size="sm" variant="default" className="w-full h-9 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white" onClick={onOpenPayg}>
                <Plus className="h-3.5 w-3.5" />
                Add Pages
              </Button>
            </div>
          )}
        </SidebarContent>

        <SidebarFooter>
          {isSignedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-admin-muted",
                    isCollapsed && "justify-center"
                  )}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-admin-primary/10 text-xs font-bold text-admin-primary border border-admin-primary/20">
                    {initials}
                  </div>
                  {!isCollapsed && (
                    <>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-xs font-semibold text-admin-foreground">
                          Account
                        </span>
                        <span className="truncate text-[11px] text-admin-muted-foreground">
                          {email || "Signed in"}
                        </span>
                      </div>
                      <ChevronsUpDown className="h-3.5 w-3.5 text-admin-muted-foreground" />
                    </>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-xs font-semibold">{email || "Account"}</p>
                  <p className="text-[11px] text-admin-muted-foreground">
                    {data?.usage.conversionsUsed ?? 0} conversions used
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setPanel("settings")}>
                  <Settings />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => void handleSignOut()}
                  className="text-red-600 focus:bg-red-50 focus:text-red-700"
                >
                  <LogOut />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={onRequestLogin}
            >
              <UserRound className="h-3.5 w-3.5" />
              {!isCollapsed && <span>Sign in free</span>}
            </Button>
          )}
        </SidebarFooter>
      </Sidebar>

      {/* Slide-over Sheet for History / Payments / Account Settings */}
      <Sheet open={panel !== null} onOpenChange={(o) => !o && setPanel(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
          <SheetTitle className="text-base font-bold">
            {panel === "payments" ? "Payment History" : "Account Settings"}
          </SheetTitle>
          <SheetDescription className="mt-1">
            {panel === "payments"
              ? "Your Razorpay Pay-As-You-Go purchases."
              : "Your account details and remaining page balance."}
          </SheetDescription>

          <div className="mt-5 space-y-3">
            {loading && (
              <p className="text-xs text-admin-muted-foreground">Loading…</p>
            )}

            {panel === "payments" && (
              data?.payments.length ? (
                data.payments.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-admin-border p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-admin-foreground">
                        {p.description}
                      </p>
                      <p className="text-[11px] text-admin-muted-foreground">
                        {new Date(p.createdAt).toLocaleDateString()} · {p.currency}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold font-mono text-admin-foreground">
                        {p.currency === "INR" ? `₹${p.amount}` : `$${p.amount}`}
                      </p>
                      <Badge variant={p.status === "paid" ? "success" : "secondary"} className="text-[10px]">
                        {p.status}
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-admin-muted-foreground">No payments yet.</p>
              )
            )}

            {panel === "settings" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-admin-border bg-admin-muted/40 p-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-admin-muted-foreground">Email</span>
                    <span className="font-semibold text-admin-foreground">{email || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-admin-muted-foreground">Plan</span>
                    <span className="font-semibold capitalize">{data?.usage.plan || "free"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-admin-muted-foreground">Credits Remaining</span>
                    <span className="font-mono font-semibold">{credits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-admin-muted-foreground">Total Conversions</span>
                    <span className="font-mono font-semibold">{data?.usage.conversionsUsed ?? 0}</span>
                  </div>
                </div>
                <Button className="w-full" onClick={() => { setPanel(null); onOpenPayg(); }}>
                  <Plus className="h-4 w-4" />
                  Add More Pages
                </Button>
                <Button variant="outline" className="w-full text-red-600" onClick={() => void handleSignOut()}>
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
