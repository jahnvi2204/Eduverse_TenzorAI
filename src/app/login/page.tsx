import Link from "next/link";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { LoginButtons } from "./login-buttons";

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-md flex-col justify-center px-4 py-12">
        <h1 className="text-center text-2xl font-bold tracking-tight">Sign in to EduVerse</h1>
        <p className="mt-3 text-center text-sm text-muted">
          Sign in required for onboarding and modules. Missing OAuth tokens? Use Dev guest locally.
        </p>
        <Suspense fallback={<p className="mt-8 text-center text-sm text-muted">Loading…</p>}>
          <LoginButtons />
        </Suspense>
        <p className="mt-10 text-center text-xs text-muted">
          Production: configure <code className="text-foreground/90">NEXTAUTH_SECRET</code>,{" "}
          <code className="text-foreground/90">NEXTAUTH_URL</code>, and Google or GitHub keys in{" "}
          <code className="text-foreground/90">.env.local</code>.
        </p>
        <p className="mt-8 text-center text-xs text-muted">
          <Link href="/" className="hover:text-foreground">
            ← Back to home
          </Link>
        </p>
      </main>
    </>
  );
}
