import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { getNextAuthSecret, getNextAuthUrl } from "@/lib/nextauth-secret";

const oauthProviders = [
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
      ]
    : []),
  ...(process.env.GITHUB_ID && process.env.GITHUB_SECRET
    ? [
        GitHubProvider({
          clientId: process.env.GITHUB_ID,
          clientSecret: process.env.GITHUB_SECRET,
        }),
      ]
    : []),
];

const devGuests =
  process.env.NODE_ENV !== "production" && oauthProviders.length === 0
    ? [
        CredentialsProvider({
          id: "dev-guest",
          name: "Dev guest (OAuth not configured)",
          credentials: {},
          authorize: async () => ({
            id: "eduverse-dev-guest",
            name: "Dev Guest",
            email: "guest@eduverse.local",
          }),
        }),
      ]
    : [];

export const authOptions: NextAuthOptions = {
  secret: getNextAuthSecret(),
  providers: [...oauthProviders, ...devGuests],
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      const origin = baseUrl || getNextAuthUrl() || "http://localhost:3000";
      if (url.startsWith("/")) return `${origin}${url}`;
      if (new URL(url).origin === new URL(origin).origin) return url;
      return origin;
    },
  },
};
