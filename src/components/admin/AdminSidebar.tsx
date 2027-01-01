"use client";

import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Home,
  Users,
  UserRound,
  Cpu,
  Activity,
  Globe,
  ShieldCheck,
  LogOut,
  ExternalLink,
  ChevronsUpDown,
} from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";
import { Badge } from "@/components/admin/ui/badge";
import { cn } from "@/lib/utils";

export type AdminTab =
  | "overview"
  | "users"
  | "guests"
  | "ai"
  | "conversions"
  | "analytics";

interface AdminSidebarProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  adminEmail: string;
  onLogout: () => void;
  counts?: {
    users?: number;
    guests?: number;
    jobs?: number;
  };
}

const mainNavItems: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "analytics", label: "Analytics", icon: Globe },
];

const managementNavItems: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  countKey?: "users" | "guests" | "jobs";
}[] = [
  { id: "users", label: "Users", icon: Users, countKey: "users" },
  { id: "guests", label: "Guest Sessions", icon: UserRound, countKey: "guests" },
  { id: "conversions", label: "Conversions", icon: Activity, countKey: "jobs" },
  { id: "ai", label: "AI Usage", icon: Cpu },
];

export function AdminSidebar({
  activeTab,
  onTabChange,
  adminEmail,
  onLogout,
  counts,
}: AdminSidebarProps) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;

  const handleSelect = (tab: AdminTab) => {
    onTabChange(tab);
    if (isMobile) setOpenMobile(false);
  };

  const initials = adminEmail
    ? adminEmail.slice(0, 2).toUpperCase()
    : "AD";

  return (
    <Sidebar>
      {/* Header */}
      <SidebarHeader className={cn("h-14 justify-center", isCollapsed && "items-center px-2")}>
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 overflow-hidden rounded-lg transition-colors",
            isCollapsed && "justify-center"
          )}
          title="Back to StatementToExcel"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-admin-primary text-admin-primary-foreground shadow-sm">
            <FileSpreadsheet className="h-4 w-4" />
          </div>
          {!isCollapsed && (
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-bold leading-tight text-admin-foreground">
                StatementToExcel
              </span>
              <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-admin-primary">
                Admin Console
              </span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarMenu>
            {mainNavItems.map(({ id, label, icon: Icon }) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  isActive={activeTab === id}
                  tooltip={label}
                  onClick={() => handleSelect(id)}
                >
                  <Icon />
                  {!isCollapsed && <span className="truncate">{label}</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarMenu>
            {managementNavItems.map(({ id, label, icon: Icon, countKey }) => {
              const count = countKey && counts ? counts[countKey] : undefined;
              return (
                <SidebarMenuItem key={id}>
                  <SidebarMenuButton
                    isActive={activeTab === id}
                    tooltip={label}
                    onClick={() => handleSelect(id)}
                  >
                    <Icon />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 truncate">{label}</span>
                        {typeof count === "number" && count > 0 && (
                          <Badge
                            variant={activeTab === id ? "default" : "secondary"}
                            className="ml-auto px-1.5 py-0 text-[10px] font-medium"
                          >
                            {count}
                          </Badge>
                        )}
                      </>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Quick Links</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Open Product App">
                <Link href="/">
                  <ExternalLink />
                  {!isCollapsed && <span className="truncate">Product Site</span>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer with Account Dropdown */}
      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                "flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors hover:bg-admin-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                isCollapsed && "justify-center"
              )}
              title={adminEmail}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-admin-primary/10 text-xs font-bold text-admin-primary border border-admin-primary/20">
                {initials}
              </div>
              {!isCollapsed && (
                <>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-center gap-1 text-xs font-semibold text-admin-foreground">
                      Admin
                      <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                    </span>
                    <span className="truncate text-[11px] text-admin-muted-foreground">
                      {adminEmail}
                    </span>
                  </div>
                  <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-admin-muted-foreground" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            side="top"
            className="w-56"
          >
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-0.5">
                <p className="text-xs font-semibold text-admin-foreground">Administrator</p>
                <p className="truncate text-[11px] text-admin-muted-foreground">{adminEmail}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/">
                <ExternalLink />
                Back to Product
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onLogout}
              className="text-red-600 focus:bg-red-50 focus:text-red-700"
            >
              <LogOut />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
