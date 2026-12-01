"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  HelpCircle,
  LogOut,
  Search,
  UserRound,
} from "lucide-react";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { useAuthStore } from "@/store/auth-store";
import { NotificationsMenu } from "@/features/notifications/components/NotificationsMenu";
import { MobileNavMenu } from "@/features/dashboard/layouts/MobileNavMenu";
import { DASHBOARD_NAV_ITEMS } from "@/features/dashboard/constants/navigation";

export function DashboardHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { logout, user } = useAuthStore();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const displayName = user?.name || "Sherix Admin";
  const displayRole = user?.role || "company_admin";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const currentPage = [...DASHBOARD_NAV_ITEMS]
    .sort((first, second) => second.href.length - first.href.length)
    .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))?.label ?? "Dashboard";

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
      
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleLogout() {
    setProfileMenuOpen(false);
    logout();
    router.replace("/sign-in");
  }

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-5 border-b border-[var(--border-muted)] bg-white/95 px-5 backdrop-blur transition-colors dark:border-white/10 dark:bg-black/95 md:px-8">
      <MobileNavMenu />

      <p className="hidden min-w-40 text-[15px] font-bold tracking-tight text-[var(--text-muted)] dark:text-white lg:block">
        {currentPage}
      </p>

      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-[22px] font-extrabold text-brand-red lg:hidden"
      >
        <img src="/brand/sherix-wordmark-red.png" alt="Sherix" className="h-8 w-28 object-contain dark:hidden" />
        <img src="/brand/sherix-primary-logo.png" alt="Sherix" className="hidden size-8 object-contain dark:block" />
      </Link>

      <label className="relative hidden w-full max-w-[420px] sm:ml-auto sm:block">
        <Search className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          className="h-11 w-full rounded-xl border border-transparent bg-white pl-11 pr-14 text-sm font-medium outline-none placeholder:text-[var(--text-muted)] focus:border-brand-red focus:bg-white focus:ring-4 focus:ring-brand-red/35 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:ring-brand-red/35"
          placeholder="Search customers, vehicles, or mechanics..."
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-[var(--border-muted)] bg-white px-2 py-0.5 text-xs font-medium text-[var(--text-muted)] dark:border-white/15 dark:bg-white/10 dark:text-white/60">/</kbd>
      </label>

      <div className="ml-auto flex items-center justify-between gap-2 sm:gap-4">
      <ThemeToggle />

      <Link
        href="/support"
        aria-label="Contact support by email or phone"
        className="hidden size-9 sm:flex items-center justify-center rounded-full border border-[var(--border-muted)] bg-white text-[var(--text-muted)] transition hover:border-brand-red hover:text-brand-red dark:border-white/10 dark:bg-white/5 dark:text-white/70"
      >
        <HelpCircle className="size-4" />
      </Link>

      <NotificationsMenu />
      

      <div ref={profileMenuRef} className="relative">
        <button
          type="button"
          aria-expanded={profileMenuOpen}
          aria-haspopup="menu"
          aria-label="Open profile menu"
          onClick={() => setProfileMenuOpen((open) => !open)}
          className="flex items-center gap-2 rounded-full border border-transparent p-1 transition md:gap-3"
        >
          <span className="hidden text-right md:block">
            <span className="block text-sm font-extrabold leading-4 dark:text-white">{displayName}</span>
            <span className="block text-[10px] font-medium text-[var(--text-muted)]">
              {displayRole}
            </span>
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#FD3030,#FD3030)] text-[12px] font-extrabold text-white shadow-[0_10px_18px_rgba(253,48,48,0.18)]">
            {initials || "SA"}
          </span>
        </button>

        {profileMenuOpen ? (
          <div
            role="menu"
            className="absolute right-0 top-12 w-32 m-2 rounded-[8px] bg-white p-2 shadow-[0_18px_45px_rgba(0,0,0,0.12)] dark:bg-black"
          >
            <div className="border-b border-[var(--border-muted)] px-3 py-2 dark:border-white/10 md:hidden">
              <p className="truncate text-sm font-extrabold text-brand-dark dark:text-white">
                {displayName}
              </p>
              <p className="truncate text-[11px] font-medium text-[var(--text-muted)]">
                {displayRole}
              </p>
            </div>
            <Link
              href="/settings"
              role="menuitem"
              className="mt-1 flex h-10 items-center gap-3 rounded-lg px-3 text-[12px] font-extrabold text-[var(--text-muted)] transition hover:bg-white hover:text-brand-dark dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <UserRound className="size-4 text-brand-red" />
              Profile 
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-[12px] font-extrabold text-brand-red transition hover:bg-white dark:hover:bg-brand-red/10"
            >
              <LogOut className="size-4" />
              Log Out
            </button>
          </div>
        ) : null}
      </div>
      </div>
    </header>
  );
}
