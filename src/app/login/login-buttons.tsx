"use client";

import { getProviders, signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { ClientSafeProvider } from "next-auth/react";

export function LoginButtons() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/app";

  const [providers, setProviders] = useState<Record<
    string,
    ClientSafeProvider
  > | null>(null);

  useEffect(() => {
    void getProviders().then(setProviders);
  }, []);

  if (!providers) {
    return <p className="mt-8 text-center text-sm text-muted">Loading sign-in…</p>;
  }

  const list = Object.values(providers);
  if (list.length === 0) {
    return (
      <p className="mt-8 text-center text-sm text-muted">
        No authentication providers configured. Check <code className="text-foreground">.env.local</code>.
      </p>
    );
  }

  function buttonClass() {
    return "flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:border-accent/40 hover:bg-accent/5";
  }

  return (
    <div className="mt-8 flex flex-col gap-3">
      {list.map((p) => (
        <button
          key={p.id}
          type="button"
          className={buttonClass()}
          onClick={() => signIn(p.id, { callbackUrl })}
        >
          {p.name === "Google"
            ? (
                <>
                  <svg className="h-5 w-5 shrink-0" aria-hidden viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </>
              )
            : p.name === "GitHub"
              ? (
                  <>
                    <svg className="h-5 w-5 shrink-0" aria-hidden viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M12 2C6.48 2 2 6.58 2 12.06c0 4.43 2.87 8.17 6.84 9.49.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.54 2.34 1.09 2.91.83.09-.66.35-1.09.63-1.34-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.29.1-2.69 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85.004 1.705.12 2.514.353 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.43.1 2.69.64.71 1.03 1.62 1.03 2.74 0 3.94-2.34 4.79-4.57 5.05.36.31.69.93.69 1.87 0 1.35-.01 2.44-.01 2.77 0 .27.18.58.69.49A10.045 10.045 0 0 0 22 12.06C22 6.58 17.52 2 12 2Z"
                      />
                    </svg>
                    Continue with GitHub
                  </>
                )
              : (
                  <>
                    {/* Credentials / misc providers */}
                    Continue · {p.name}
                  </>
                )}
        </button>
      ))}
    </div>
  );
}
