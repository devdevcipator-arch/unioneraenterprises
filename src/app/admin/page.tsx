import type { Metadata } from "next";
import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminProductManagement from "@/components/admin/AdminProductManagement";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Product Management",
  description:
    "Manage the Union Era Enterprises product catalogue and category labels.",
};

// Auth-gated route: must always render on the server per request so an
// unauthenticated visitor never receives a cached/static admin shell.
export const instant = false;

export default async function AdminPage() {
  // Defense in depth: verify the session on the server even if the proxy
  // matcher is ever bypassed (e.g. by an internal Server Function request).
  //
  // NOTE: do not call `redirect()` here. With Cache Components + Partial
  // Prefetching the static shell is flushed before this code runs, so a
  // thrown redirect is streamed as flight data and the visitor is left on an
  // empty page. The proxy performs the real redirect; this branch is only a
  // safety net that renders a sign-in prompt.
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-[#F6F0E6] px-6 text-center text-[#1F1A16]">
        <h1 className="font-serif text-xl uppercase tracking-[0.22em] text-[#1F1A16]">
          Portal Access Required
        </h1>
        <p className="max-w-sm text-xs font-light leading-relaxed text-[#5A5048]">
          Your session has expired or you are not signed in. Please authenticate to manage the
          product catalogue.
        </p>
        <Link
          href="/login?next=/admin"
          className="rounded bg-gradient-to-r from-[#9A3F22] via-[#8A3820] to-[#9A3F22] px-6 py-3 font-serif text-[11px] font-bold uppercase tracking-[0.2em] text-[#FCF9F3] shadow-[0_8px_25px_rgba(154,63,34,0.3)] transition-all hover:brightness-105"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[100dvh] bg-[#F6F0E6] text-[#1F1A16]">
      <AdminSidebar />
      <AdminProductManagement />
    </div>
  );
}
