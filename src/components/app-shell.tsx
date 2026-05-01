"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  BellRing,
  BookOpen,
  Calculator,
  CalendarClock,
  Home,
  LineChart,
  MessageCircle,
  PenLine,
  Plane,
  Shield,
  Users,
} from "lucide-react";

const links = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/chat", label: "Eva", icon: MessageCircle },
  { href: "/app/atlas", label: "Atlas", icon: BookOpen },
  { href: "/app/roi", label: "ROI", icon: Calculator },
  { href: "/app/sop", label: "SOP", icon: PenLine },
  { href: "/app/vault", label: "Vault", icon: Shield },
  { href: "/app/passport", label: "Passport", icon: Plane },
  { href: "/app/chronos", label: "Chronos", icon: CalendarClock },
  { href: "/app/beacon", label: "Beacon", icon: BellRing },
  { href: "/app/predict-demo", label: "Predict", icon: LineChart },
  { href: "/app/parent", label: "Parent", icon: Users },
];
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-56 border-r border-slate-200 bg-card pt-6 dark:border-slate-800 md:block">
        <div className="px-4 pb-4 text-xs font-semibold uppercase tracking-wider text-muted">
          Engagement OS
        </div>
        <nav className="flex flex-col gap-0.5 px-2">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/app" ? pathname === "/app" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:bg-slate-100 hover:text-foreground dark:hover:bg-slate-800",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-8 px-4">
          <p className="text-xs leading-relaxed text-muted">
            Signed in as{" "}
            <span className="font-medium text-foreground">
              {session?.user?.email ?? session?.user?.name ?? "—"}
            </span>
          </p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="mt-3 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-left text-sm font-medium text-muted transition hover:border-accent/40 hover:text-foreground dark:border-slate-700"
          >
            Sign out
          </button>
        </div>
        <p className="mt-6 px-4 text-xs leading-relaxed text-muted">
          MVP · Configure{" "}
          <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">GEMINI_API_KEY</code> for LangGraph +
          Gemini tools · optional{" "}
          <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">OPENAI_API_KEY</code> fallback.
        </p>      </aside>

      <div className="md:pl-56">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-card/90 px-4 py-3 backdrop-blur dark:border-slate-800 md:hidden">
          <span className="text-sm font-semibold">EduVerse</span>
          <nav className="flex gap-2 overflow-x-auto text-xs">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "whitespace-nowrap rounded-full px-2 py-1",
                  href === "/app"
                    ? pathname === "/app"
                      ? "bg-accent text-white"
                      : "bg-slate-100 dark:bg-slate-800"
                    : pathname.startsWith(href)
                      ? "bg-accent text-white"
                      : "bg-slate-100 dark:bg-slate-800",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </div>
    </div>
  );
}
