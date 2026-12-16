"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, KeyRound, Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { mapAuthError, setSessionHint } from "@/lib/auth";
import BrandCrest from "@/components/BrandCrest";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [authenticatedUser, setAuthenticatedUser] = useState<string | null>(null);
  const [nextPath, setNextPath] = useState<string | null>(null);

  // Read the ?next= param set by the proxy when redirecting unauthenticated
  // visitors to /login, and surface callback errors. Sanitized to internal
  // paths only.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const from = params.get("next");
    if (from && from.startsWith("/") && !from.startsWith("//")) {
      setNextPath(from);
    }
    if (params.get("error") === "verification") {
      setErrorMsg(
        "Email verification expired or failed. Please sign up again or sign in after verifying.",
      );
    }

    // A visitor can land here while already holding a valid session (for
    // example after being bounced back by a protected route). Surface the
    // "Access Granted" state instead of asking them to sign in again, which
    // otherwise feels like the portal is stuck.
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) {
        setAuthenticatedUser(data.user.email ?? "");
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg("Please enter both administrative email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(mapAuthError(error.message));
      } else {
        // Session is stored automatically by the Supabase client; set the
        // non-sensitive hint cookie so proxy.ts doesn't bounce /dashboard.
        setSessionHint();
        setAuthenticatedUser(data.user?.email || email);
        // Identity is confirmed; navigate immediately. Priority: the `next`
        // path from the proxy redirect, otherwise the owner dashboard — never
        // the public shop, which is not the point of admin login.
        const destination = nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/dashboard";
        router.push(destination);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(mapAuthError(err.message));
      } else {
        setErrorMsg("Authentication failed. Please verify credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#F6F0E6] text-[#1F1A16] selection:bg-[#9A3F22] selection:text-[#FCF9F3] py-12 px-4 sm:px-6">
      {/* Branded background (placeholder) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-90"
        style={{
          backgroundImage: "url('/images/placeholders/hero.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />

      {/* Atmospheric Dark Vignette Gradient Overlays */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(234,223,204,0.55)_70%,_#EADFCC_100%)]" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-t from-[#F6F0E6] via-transparent to-[#F6F0E6]/80" />

      {/* Top Brand Access Link */}
      <div className="relative z-10 mb-6 flex items-center justify-center">
        <Link 
          href="/" 
          className="group flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C9B79C]/30 bg-[#FCF9F3]/80 backdrop-blur-md text-[11px] font-medium uppercase tracking-[0.24em] text-[#9A3F22]/90 hover:text-[#9A3F22] hover:border-[#9A3F22]/60 hover:bg-[#EADFCC] transition-all duration-300 shadow-[0_4px_16px_rgba(60,40,25,0.10)]"
        >
          <span className="text-[#9A3F22] transition-transform group-hover:-translate-x-1">←</span>
          <span>Union Era Enterprises</span>
        </Link>
      </div>

      {/* Centered Login Card */}
      <div className="relative z-10 w-full max-w-[500px] rounded-lg border border-[#C9B79C]/45 bg-[#FCF9F3]/95 backdrop-blur-md px-7 sm:px-11 py-9 sm:py-12 shadow-[0_25px_70px_rgba(60,40,25,0.10),_0_0_50px_rgba(154,63,34,0.06)] ring-1 ring-[#C9B79C]/30">
        
        {/* Card Header: Brand Crest Emblem */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex items-center justify-center mb-4">
            <BrandCrest
              size={48}
              className="w-12 h-12 object-contain drop-shadow-[0_0_12px_rgba(154,63,34,0.35)] select-none"
            />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-2xl sm:text-[28px] font-normal uppercase tracking-[0.26em] text-[#1F1A16] leading-tight drop-shadow-[0_2px_8px_rgba(60,40,25,0.10)]">
            Portal Access
          </h1>

          {/* Subtitle */}
          <p className="mt-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#5A5048]">
            Authenticate Administrative Access
          </p>
        </div>

        {authenticatedUser ? (
          <div className="mt-8 text-center py-6 px-3 space-y-4 animate-fadeIn">
            <h2 className="font-serif text-xl uppercase tracking-[0.18em] text-[#1F1A16]">
              Access Granted
            </h2>
            <p className="text-xs text-[#5A5048] leading-relaxed max-w-sm mx-auto font-light">
              Welcome back to the Union Era Enterprises portal, <strong className="text-[#1F1A16]">{authenticatedUser}</strong>.
            </p>
            <div className="pt-4">
              <Link
                href={nextPath || "/dashboard"}
                className="btn-union inline-flex items-center justify-center gap-2 w-full py-3.5 rounded bg-gradient-to-r from-[#9A3F22] via-[#8A3820] to-[#9A3F22] text-[#FCF9F3] font-serif font-bold text-xs uppercase tracking-[0.2em] shadow-[0_8px_25px_rgba(154,63,34,0.3)] hover:brightness-105 transition-all"
              >
                Enter Owner Dashboard <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3 rounded bg-red-950/40 border border-red-800/50 text-red-300 text-xs tracking-wide">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" />
                <span className="flex-1 leading-snug">{errorMsg}</span>
              </div>
            )}

            {/* Email Address */}
            <div>
              <label 
                htmlFor="loginEmail" 
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3F22] mb-2"
              >
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 w-4 h-4 text-[#6E6359] pointer-events-none" />
                <input
                  id="loginEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@unioneraenterprises.com"
                  disabled={loading}
                  className="w-full bg-[#E2D5BF] text-[#1F1A16] text-xs sm:text-[13px] placeholder-[#7D7166] pl-10 pr-3.5 py-3.5 rounded border border-[#C9B79C] focus:border-[#9A3F22] focus:ring-1 focus:ring-[#9A3F22]/40 focus:bg-[#DDD0B9] outline-none transition-all duration-200"
                />
              </div>
            </div>

            {/* Secure Password */}
            <div>
              <label
                htmlFor="loginPassword"
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3F22] mb-2"
              >
                Secure Password
              </label>
              <div className="relative flex items-center">
                <KeyRound className="absolute left-3.5 w-4 h-4 text-[#6E6359] pointer-events-none" />
                <input
                  id="loginPassword"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  disabled={loading}
                  className="w-full bg-[#E2D5BF] text-[#1F1A16] text-xs sm:text-[13px] placeholder-[#7D7166] pl-10 pr-11 py-3.5 rounded border border-[#C9B79C] focus:border-[#9A3F22] focus:ring-1 focus:ring-[#9A3F22]/40 focus:bg-[#DDD0B9] outline-none transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 p-1 text-[#6E6359] hover:text-[#9A3F22] transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-union group w-full py-4 rounded bg-gradient-to-r from-[#9A3F22] via-[#8A3820] to-[#9A3F22] text-[#FCF9F3] font-serif font-bold text-xs sm:text-[13px] uppercase tracking-[0.22em] shadow-[0_8px_25px_rgba(154,63,34,0.32)] hover:shadow-[0_12px_32px_rgba(154,63,34,0.5)] active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FCF9F3]" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Authenticate & Enter</span>
                    <span className="text-base font-normal transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
