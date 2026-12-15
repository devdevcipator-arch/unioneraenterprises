"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { clearSessionHint } from "@/lib/auth";
import BrandCrest from "@/components/BrandCrest";

type AuthGuardStatus = "checking" | "authenticated" | "unauthenticated";

/**
 * Client-side route protection for /dashboard (and any other private route).
 *
 * - On mount, validates the session with `supabase.auth.getUser()` so the
 *   access token is actually verified against Supabase (not just decoded).
 * - Unauthenticated visitors are redirected to /login immediately.
 * - Live `SIGNED_OUT` events (expired token, manual logout in another tab)
 *   also redirect instantly.
 */
export default function AuthGuard({
  children,
}: {
  children: React.ReactNode | ((user: User) => React.ReactNode);
}) {
  const router = useRouter();
  const [status, setStatus] = useState<AuthGuardStatus>("checking");

  useEffect(() => {
    let active = true;

    (async () => {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        setStatus("unauthenticated");
        router.replace("/login");
        return;
      }

      setStatus("authenticated");
    })();

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        clearSessionHint();
        router.replace("/login");
      }
    });

    return () => {
      active = false;
      authListener?.subscription.unsubscribe();
    };
  }, [router]);

  if (status !== "authenticated") {
    // Render the luxury dark shell while the session is being verified —
    // private dashboard content is never shown to unauthenticated visitors.
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#070D1A] text-[#E6ECF5]">
        <BrandCrest
          size={44}
          className="w-11 h-11 object-contain drop-shadow-[0_0_12px_rgba(244,106,61,0.35)] select-none"
        />
        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#F46A3D]/90">
          Verifying Portal Access
        </p>
        <Loader2 className="mt-4 w-5 h-5 animate-spin text-[#F2552C]" />
      </div>
    );
  }

  return <>{children}</>;
}
