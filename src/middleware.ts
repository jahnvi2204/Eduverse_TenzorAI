import { withAuth } from "next-auth/middleware";
import { getNextAuthSecret } from "@/lib/nextauth-secret";

export default withAuth({
  secret: getNextAuthSecret(),
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: ({ token }) => !!token,
  },
});

export const config = {
  matcher: ["/app/:path*", "/onboarding", "/onboarding/:path*"],
};
