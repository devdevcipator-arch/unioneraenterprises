"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import {
  ShoppingBag,
  Settings,
  LogOut,
  Loader2,
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { clearSessionHint, resolveFullName } from "@/lib/auth";
import BrandCrest from "@/components/BrandCrest";

export default function OwnerDashboard({ user }: { user: User }) {
  const router = useRouter();
  const [fullName, setFullName] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let active = true;

    (async () => {
      const name = await resolveFullName(user);
      if (active) setFullName(name);
    })();

    return () => {
      active = false;
    };
  }, [user]);

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      clearSessionHint();
      router.replace("/login");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#F6F0E6] text-[#1F1A16] selection:bg-[#9A3F22] selection:text-[#FCF9F3]">
      {/* Atmospheric Dark Vignette Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(154,63,34,0.05)_0%,_transparent_45%)]" />

      {/* Top Bar */}
      <header className="relative z-10 border-b border-[#C9B79C]/25 bg-[#FCF9F3]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 sm:px-8 py-4">
          <div className="flex items-center gap-3">
            <BrandCrest size={34} className="w-[34px] h-[34px] object-contain select-none" />
            <span className="font-serif text-sm uppercase tracking-[0.24em] text-[#9A3F22]">
              Union Era Enterprises
            </span>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex items-center gap-2 rounded border border-[#C9B79C]/35 bg-[#FCF9F3]/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A3F22]/90 hover:border-[#9A3F22]/60 hover:text-[#9A3F22] hover:bg-[#EADFCC] transition-all disabled:opacity-60 disabled:cursor-wait"
          >
            {signingOut ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogOut className="w-3.5 h-3.5" />
            )}
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        {/* Greeting */}
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#5A5048]">
            Owner Dashboard
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-[32px] uppercase tracking-[0.18em] text-[#1F1A16]">
            {fullName ?? "Welcome"} →
          </h1>
          <p className="mt-2 text-xs text-[#5A5048] font-light tracking-wide">
            Welcome back to the portal. Your credentials are verified and this session is secured.
          </p>
        </div>

        {/* Account Details Card */}
        <section className="rounded-lg border border-[#C9B79C]/35 bg-[#FCF9F3]/90 ring-1 ring-[#C9B79C]/30 px-6 sm:px-9 py-7 shadow-[0_15px_45px_rgba(60,40,25,0.10)]">
          <div className="flex items-center gap-2.5 mb-5">
            <ShieldCheck className="w-4 h-4 text-[#9A3F22]" />
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A3F22]">
              Account Details
            </h2>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <dt className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#5A5048] mb-1.5">
                <UserRound className="w-3 h-3 text-[#6E6359]" /> Full Name
              </dt>
              <dd className="text-sm text-[#1F1A16] font-light">
                {fullName ?? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9A3F22]/70" />}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#5A5048] mb-1.5">
                <Mail className="w-3 h-3 text-[#6E6359]" /> Email
              </dt>
              <dd className="text-sm text-[#1F1A16] font-light break-all">
                {user.email ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#5A5048] mb-1.5">
                <CalendarDays className="w-3 h-3 text-[#6E6359]" /> Member Since
              </dt>
              <dd className="text-sm text-[#1F1A16] font-light">{memberSince ?? "—"}</dd>
            </div>
          </dl>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A3F22] mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/shop"
              className="group rounded-lg border border-[#C9B79C]/35 bg-[#FCF9F3]/90 px-6 py-6 shadow-[0_10px_35px_rgba(60,40,25,0.10)] hover:border-[#9A3F22]/55 hover:bg-[#EADFCC] transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex w-10 h-10 items-center justify-center rounded border border-[#C9B79C]/40 bg-[#E2D5BF] text-[#9A3F22]">
                    <ShoppingBag className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <p className="font-serif text-sm uppercase tracking-[0.18em] text-[#1F1A16]">
                      Storefront
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#5A5048] mt-1">
                      Browse the collection
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#9A3F22] transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/admin"
              className="group rounded-lg border border-[#C9B79C]/35 bg-[#FCF9F3]/90 px-6 py-6 shadow-[0_10px_35px_rgba(60,40,25,0.10)] hover:border-[#9A3F22]/55 hover:bg-[#EADFCC] transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex w-10 h-10 items-center justify-center rounded border border-[#C9B79C]/40 bg-[#E2D5BF] text-[#9A3F22]">
                    <Settings className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <p className="font-serif text-sm uppercase tracking-[0.18em] text-[#1F1A16]">
                      Product Management
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#5A5048] mt-1">
                      Manage catalogue & pricing
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#9A3F22] transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer Rule */}
      <footer className="relative z-10 border-t border-[#C9B79C]/20 py-6">
        <p className="text-center text-[9px] uppercase tracking-[0.28em] text-[#7D7166]">
          Union Era Enterprises · Custom Sportswear
        </p>
      </footer>
    </div>
  );
}
