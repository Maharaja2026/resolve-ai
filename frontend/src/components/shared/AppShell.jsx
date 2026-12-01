"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Headphones, LogOut, Menu, X, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import DemoBanner from "@/components/shared/DemoBanner";
import Button from "@/components/shared/Button";
import { cn } from "@/lib/utils";

export default function AppShell({ brand, navItems, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName =
    profile?.profile?.full_name || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out");
      router.replace("/login");
    } catch (err) {
      toast.error(err.message || "Could not sign out");
    }
  };

  const NavLinks = ({ onNavigate }) =>
    navItems.map((item) => {
      const active =
        pathname === item.href ||
        (item.href !== "/" &&
          item.href !== "/customer" &&
          item.href !== "/admin" &&
          pathname.startsWith(`${item.href}/`));
      const Icon = item.icon;
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={cn(
            "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
            active
              ? "bg-teal-50 text-teal-900 shadow-2xs ring-1 ring-teal-200/70"
              : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
          )}
        >
          {active ? (
            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-teal-600" />
          ) : null}
          <Icon
            className={cn(
              "h-4 w-4 shrink-0",
              active ? "text-teal-700" : "text-slate-400",
            )}
            aria-hidden
          />
          {item.label}
        </Link>
      );
    });

  return (
    <div className="min-h-[100dvh] bg-slate-50">
      <DemoBanner />
      <div className="flex min-h-[calc(100dvh-37px)]">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white lg:flex">
          <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
            <Link
              href={navItems[0]?.href || "/"}
              className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm shadow-teal-600/20">
                <Headphones className="h-4 w-4" aria-hidden />
              </span>
              <span>{brand}</span>
            </Link>
          </div>
          <nav className="flex-1 space-y-1 p-3">
            <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <NavLinks />
          </nav>
          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2">
              <span className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Zap className="h-3.5 w-3.5 text-teal-600" />
                Groq Agent Engine
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
          </div>
        </aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-xs"
              aria-label="Close menu overlay"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-0 top-0 flex h-full w-72 flex-col bg-white shadow-2xl">
              <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
                <span className="flex items-center gap-2 font-semibold text-slate-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
                    <Headphones className="h-4 w-4" aria-hidden />
                  </span>
                  {brand}
                </span>
                <button
                  type="button"
                  className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1 p-3">
                <NavLinks onNavigate={() => setMobileOpen(false)} />
              </nav>
            </div>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span className="text-sm font-semibold text-teal-700 lg:hidden">
                {brand}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-slate-50/80 py-1 pl-1.5 pr-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
                  {initials}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="max-w-[140px] truncate text-xs font-semibold leading-tight text-slate-900">
                    {displayName}
                  </p>
                  <p className="text-[11px] capitalize leading-tight text-slate-500">
                    {(profile?.role || "customer").replace("_", " ")}
                  </p>
                </div>
              </div>
              <Button variant="ghost" onClick={handleLogout} className="px-2.5">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
