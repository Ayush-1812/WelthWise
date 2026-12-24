"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import { useTheme } from "next-themes";
import {
  ChevronRight,
  LayoutDashboard,
  Menu,
  Plus,
  Settings,
  Wallet,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationBell } from "@/components/notification-bell";
import { CreateAccountDrawer } from "@/components/create-account-drawer";
import { clerkAppearance } from "@/components/clerk-appearance";
import { formatMoneyCompact } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SPLIT_SECTIONS } from "@/app/(main)/split/_components/split-sections";
import { Brand } from "./brand";

/** Routes that sit inside the signed-in app (sidebar + top bar). */
const APP_PREFIXES = ["/dashboard", "/account", "/transaction", "/split"];
/** Routes that bring their own full-screen layout. */
const BARE_PREFIXES = ["/sign-in", "/sign-up"];

const matches = (pathname, prefix) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

/**
 * Chooses the page frame from the URL: the sidebar app shell for signed-in
 * pages, the public top bar and footer for everything else.
 */
export function SiteChrome({ accounts = [], unreadCount = 0, children }) {
  const pathname = usePathname() || "/";

  if (BARE_PREFIXES.some((p) => matches(pathname, p))) {
    return <main className="min-h-screen">{children}</main>;
  }

  if (APP_PREFIXES.some((p) => matches(pathname, p))) {
    return (
      <AppShell
        pathname={pathname}
        accounts={accounts}
        unreadCount={unreadCount}
      >
        {children}
      </AppShell>
    );
  }

  return <PublicShell>{children}</PublicShell>;
}

/* -------------------------------------------------------------------------- */
/* Public pages                                                               */
/* -------------------------------------------------------------------------- */

function PublicShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-[1280px] items-center gap-7 px-4 md:px-10">
          <Brand />
          <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <Link href="/#features" className="hover:text-foreground">
              Features
            </Link>
            <Link href="/#how-it-works" className="hover:text-foreground">
              How it works
            </Link>
            <Link href="/#split" className="hover:text-foreground">
              Split expenses
            </Link>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <SignedOut>
              <SignInButton forceRedirectUrl="/dashboard">
                <Button variant="ghost" className="hidden sm:inline-flex">
                  Log in
                </Button>
              </SignInButton>
              <Button asChild>
                <Link href="/sign-up">Get started</Link>
              </Button>
            </SignedOut>
            <SignedIn>
              <Button asChild>
                <Link href="/dashboard">
                  <LayoutDashboard />
                  Dashboard
                </Link>
              </Button>
              <ThemedUserButton />
            </SignedIn>
          </div>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1.5 px-4 py-6 text-[13px] text-muted-foreground sm:flex-row sm:justify-between md:px-10">
          <span>© {new Date().getFullYear()} WealthWise</span>
          <span>Made by Ayush Jangid</span>
        </div>
      </footer>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Signed-in app                                                              */
/* -------------------------------------------------------------------------- */

function AppShell({ pathname, accounts, unreadCount, children }) {
  // The phone menu remembers the page it was opened on, so it closes by
  // itself as soon as the user navigates somewhere else.
  const [menuOpenedOn, setMenuOpenedOn] = useState(null);
  const menuOpen = menuOpenedOn === pathname;
  const setMenuOpen = (open) => setMenuOpenedOn(open ? pathname : null);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen border-r bg-sidebar lg:block">
        <Sidebar pathname={pathname} accounts={accounts} />
      </aside>

      {/* Phone sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/35 dark:bg-black/60"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r bg-sidebar shadow-pop">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute right-3 top-4 grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-accent"
            >
              <X className="size-4" />
            </button>
            <Sidebar pathname={pathname} accounts={accounts} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md md:h-[60px] md:px-8">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="grid size-9 place-items-center rounded-[9px] border bg-card text-muted-foreground hover:text-foreground lg:hidden"
          >
            <Menu className="size-[17px]" />
          </button>
          <Breadcrumbs pathname={pathname} accounts={accounts} />
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <NotificationBell initialUnread={unreadCount} />
            <ThemedUserButton />
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

function NavItem({ href, icon: Icon, label, end, active }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 py-[7px] text-sm font-medium transition-colors",
        active
          ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      <span className="min-w-0 truncate">{label}</span>
      {end && (
        <span className="ml-auto pl-2 text-xs font-medium text-faint">
          {end}
        </span>
      )}
    </Link>
  );
}

function NavLabel({ children }) {
  return (
    <div className="px-2.5 pb-1.5 pt-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-faint">
      {children}
    </div>
  );
}

function Sidebar({ pathname, accounts }) {
  const { user } = useUser();
  const splitLinks = SPLIT_SECTIONS.filter((s) => s.href !== "/split/settings");
  const fullName = user?.fullName || user?.firstName || "";
  const email = user?.primaryEmailAddress?.emailAddress || "";

  return (
    <div className="flex h-full flex-col overflow-y-auto px-3 pb-3 pt-4">
      <Brand href="/dashboard" className="px-2 pb-[18px] pt-0.5" />

      <Button asChild className="mx-1 mb-4">
        <Link href="/transaction/create">
          <Plus />
          Add transaction
        </Link>
      </Button>

      <nav aria-label="Main" className="flex flex-col gap-0.5">
        <NavItem
          href="/dashboard"
          icon={LayoutDashboard}
          label="Dashboard"
          active={matches(pathname, "/dashboard")}
        />

        <NavLabel>Accounts</NavLabel>
        {accounts.map((account) => (
          <NavItem
            key={account.id}
            href={`/account/${account.id}`}
            icon={Wallet}
            label={account.name}
            end={formatMoneyCompact(account.balance)}
            active={pathname === `/account/${account.id}`}
          />
        ))}
        <CreateAccountDrawer>
          <button
            type="button"
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-left text-sm font-medium text-faint transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <Plus className="size-4" />
            Add account
          </button>
        </CreateAccountDrawer>

        <NavLabel>Split expenses</NavLabel>
        {splitLinks.map(({ href, label, icon }) => (
          <NavItem
            key={href}
            href={href}
            icon={icon}
            label={label}
            active={matches(pathname, href)}
          />
        ))}
      </nav>

      <div className="mt-auto border-t pt-2.5">
        <NavItem
          href="/split/settings"
          icon={Settings}
          label="Settings"
          active={matches(pathname, "/split/settings")}
        />
        {user && (
          <div className="flex min-w-0 items-center gap-2.5 px-2.5 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.imageUrl}
              alt=""
              className="size-8 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-semibold">
                {fullName}
              </div>
              <div className="truncate text-xs text-muted-foreground">
                {email}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Breadcrumbs                                                                */
/* -------------------------------------------------------------------------- */

const SPLIT_LABELS = Object.fromEntries(
  SPLIT_SECTIONS.map((s) => [s.href.split("/")[2], s.label])
);

function crumbsFor(pathname, accounts) {
  const parts = pathname.split("/").filter(Boolean);

  if (parts[0] === "dashboard") return [{ label: "Dashboard" }];

  if (parts[0] === "account") {
    const account = accounts.find((a) => a.id === parts[1]);
    return [
      { label: "Accounts", href: "/dashboard" },
      { label: account?.name || "Account" },
    ];
  }

  if (parts[0] === "transaction") {
    return [{ label: "Dashboard", href: "/dashboard" }, { label: "Transaction" }];
  }

  if (parts[0] === "split") {
    const crumbs = [{ label: "Split expenses", href: "/split/overview" }];
    const section = parts[1];
    if (!section) return crumbs;

    if (section === "join") return [...crumbs, { label: "Join group" }];

    const label = SPLIT_LABELS[section] || section;
    if (parts.length === 2) return [...crumbs, { label }];

    const detail =
      parts[2] === "new"
        ? "New"
        : parts[3] === "edit"
          ? "Edit"
          : "Details";
    return [
      ...crumbs,
      { label, href: `/split/${section}` },
      { label: detail },
    ];
  }

  return [];
}

function Breadcrumbs({ pathname, accounts }) {
  const crumbs = crumbsFor(pathname, accounts);

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex min-w-0 items-center gap-1.5 text-[13px] text-muted-foreground"
    >
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        if (last) {
          return (
            <span key={i} className="truncate font-semibold text-foreground">
              {c.label}
            </span>
          );
        }
        return (
          <span key={i} className="hidden items-center gap-1.5 sm:flex">
            {c.href ? (
              <Link href={c.href} className="hover:text-foreground">
                {c.label}
              </Link>
            ) : (
              c.label
            )}
            <ChevronRight className="size-3.5 text-faint" />
          </span>
        );
      })}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/* Clerk user menu, coloured for the current theme                            */
/* -------------------------------------------------------------------------- */

function ThemedUserButton() {
  const { resolvedTheme } = useTheme();
  const appearance = clerkAppearance(resolvedTheme, {
    elements: { avatarBox: "size-9" },
  });

  return (
    <UserButton
      appearance={appearance}
      userProfileProps={{ appearance }}
    />
  );
}
