import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200/80 bg-card/80 backdrop-blur-md dark:border-slate-800/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-tight text-foreground">
          Edu<span className="text-accent">Verse</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted">
          <Link href="/onboarding" className="hover:text-foreground">
            Onboarding
          </Link>
          <Link
            href="/app"
            className="rounded-full bg-accent px-3 py-1.5 font-medium text-white shadow-sm hover:opacity-95"
          >
            Open app
          </Link>
        </nav>
      </div>
    </header>
  );
}
