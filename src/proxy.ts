import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Authoritative route protection for the private areas of the app.
 *
 * The Supabase session is stored in cookies by `@supabase/ssr` (see
 * `src/lib/supabase.ts`), so it can be read here. Redirecting from the proxy
 * produces a real HTTP 307 — unlike calling `redirect()` from inside a page,
 * which is streamed after the static shell has already been flushed when
 * Cache Components + Partial Prefetching are enabled, leaving the visitor on
 * a blank error shell in production.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
  );
}

/** Private areas that require a verified Supabase session. */
const PROTECTED_ROUTES = [/^\/admin(\/|$)/, /^\/dashboard(\/|$)/];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!PROTECTED_ROUTES.some((pattern) => pattern.test(pathname))) {
    return NextResponse.next();
  }

  // `getUser()` verifies the access token with Supabase and refreshes the
  // session cookies when needed; any refreshed cookies must be written back
  // onto the response.
  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl!, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    // Fail closed: if the auth service cannot be reached, treat the visitor
    // as unauthenticated rather than rendering a private page.
    user = null;
  }

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    // `next` preserves the originally requested protected path; it is
    // sanitized to internal paths only in the login page.
    url.search = `next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
