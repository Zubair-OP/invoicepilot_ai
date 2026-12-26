import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Public routes - no auth required
const isPublicRoute = createRouteMatcher([
  "/",
  "/login(.*)",
  "/register(.*)",
  "/api/webhooks(.*)",
]);

export default clerkMiddleware(
  async (auth, req) => {
    if (!isPublicRoute(req)) {
      await auth.protect();
    }
  },
  // Without these, signed-out visitors land on Clerk's own hosted page.
  { signInUrl: "/login", signUpUrl: "/register" }
);

export const config = {
  matcher: [
    // Only run on dashboard, admin, and API routes - skip static files and public pages
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|og-image.png|robots.txt|sitemap.xml).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
