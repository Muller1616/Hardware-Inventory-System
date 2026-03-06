"use client";

import Link from "next/link";

type TopBarProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  action?: React.ReactNode;
};

export function TopBar({
  title,
  subtitle,
  backHref,
  searchValue = "",
  onSearchChange,
  action,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[var(--card-border)] bg-[var(--card)]/80 px-6 backdrop-blur-sm">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        {backHref && (
          <Link
            href={backHref}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--background)] hover:text-[var(--foreground)]"
            title="Back to home"
            aria-label="Back to home"
          >
            <BackIcon className="h-5 w-5" />
          </Link>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-[var(--foreground)]">{title}</h1>
          {subtitle && (
            <p className="truncate text-sm text-[var(--muted)]">{subtitle}</p>
          )}
        </div>
        {onSearchChange && (
          <div className="hidden min-w-0 max-w-sm flex-1 sm:block">
            <label htmlFor="search" className="sr-only">Search products</label>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                id="search"
                type="search"
                placeholder="Search by name or brand..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] py-2 pl-9 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
          </div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}

function BackIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}
