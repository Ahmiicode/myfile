import { withAuth } from "next-auth/middleware";

export default withAuth({ pages: { signIn: "/admin07/login" } });

// Everything under /admin07 except the login page itself, plus the future post APIs.
export const config = {
  matcher: ["/admin07", "/admin07/((?!login).*)", "/api/admin07/:path*"],
};
