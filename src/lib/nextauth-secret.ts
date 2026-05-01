/**
 * Single source so Route Handlers, middleware, and NextAuth share one secret.
 */
export function getNextAuthSecret(): string | undefined {
  const s = process.env.NEXTAUTH_SECRET?.trim();
  if (s) return s;
  if (process.env.NODE_ENV !== "production") {
    return "eduverse-local-dev-only-set-nextauth-secret-in-env-local";
  }
  return undefined;
}

export function getNextAuthUrl(): string | undefined {
  const u = process.env.NEXTAUTH_URL?.trim();
  if (u) return u;
  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:3000";
  }
  return undefined;
}
