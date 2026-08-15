import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

function ToothLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="tooth-g-legal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M8 2.5C5.5 2.5 3.5 4.4 3.5 7c0 1.8.5 3.1 1.2 4.7.6 1.3.9 2.1 1.1 3.6.3 1.9.6 3.8 1.2 5.2.4.9 1 1.5 1.7 1.5.9 0 1.3-1 1.7-2.5.4-1.5.7-3.5 1.6-3.5s1.2 2 1.6 3.5c.4 1.5.8 2.5 1.7 2.5.7 0 1.3-.6 1.7-1.5.6-1.4.9-3.3 1.2-5.2.2-1.5.5-2.3 1.1-3.6.7-1.6 1.2-2.9 1.2-4.7 0-2.6-2-4.5-4.5-4.5-1.5 0-2.6.6-4 .6s-2.5-.6-4-.6Z"
        fill="url(#tooth-g-legal)"
      />
    </svg>
  );
}

export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <ToothLogo />
            <span className="text-lg font-bold tracking-tight text-foreground">ClinicPilot</span>
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to site
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {updated}</p>
        <div className="legal-prose mt-10">{children}</div>
      </main>
      <footer className="border-t border-border bg-white">
        <div className="mx-auto max-w-3xl px-4 py-6 text-xs text-muted-foreground sm:px-6">
          © 2026 ClinicPilot ·{" "}
          <a href="mailto:hello@clinic-pilot.ca" className="text-brand">
            hello@clinic-pilot.ca
          </a>
        </div>
      </footer>
    </div>
  );
}
