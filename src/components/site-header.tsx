import Link from "next/link";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  variant?: "default" | "hero";
};

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const hero = variant === "hero";
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md",
        hero ? "border-white/10 bg-[#0b1020]/75" : "border-white/10 bg-card/85",
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br shadow-sm ring-1",
              hero
                ? "from-sky-400/30 to-blue-600/40 ring-white/20"
                : "from-accent/40 to-accent/20 ring-accent/30",
            )}
            aria-hidden
          >
            <span className="h-3 w-3 rotate-45 rounded-sm bg-white/90" />
          </span>
          <span className="text-foreground">
            Edu<span className="text-accent">Verse</span>
          </span>
        </Link>

        {hero ? (
          <nav className="hidden flex-1 items-center justify-center gap-8 text-sm text-white/65 md:flex">
            <Link href="/app" className="transition-colors hover:text-white">
              Modules
            </Link>
            <Link href="/app/chat" className="transition-colors hover:text-white">
              Eva
            </Link>
            <Link href="/#pillars" className="transition-colors hover:text-white">
              Pillars
            </Link>
            <Link href="/login" className="transition-colors hover:text-white">
              Sign in
            </Link>
          </nav>
        ) : (
          <nav className="flex flex-1 justify-end gap-4 text-sm text-muted md:justify-end">
            <Link href="/onboarding" className="hidden hover:text-foreground sm:inline">
              Onboarding
            </Link>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {hero ? (
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white md:hidden"
            >
              Sign in
            </Link>
          ) : null}
          <Link
            href={hero ? "/onboarding" : "/app"}
            className={cn(
              "shrink-0 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition hover:opacity-95",
              hero ? "bg-white text-slate-900" : "bg-accent text-white",
            )}
          >
            {hero ? "Start onboarding" : "Open app"}
          </Link>
        </div>
      </div>
    </header>
  );
}
