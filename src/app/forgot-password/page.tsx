"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import BrandCrest from "@/components/BrandCrest";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        // Recovery email links to the shared verification callback, which
        // exchanges the code for a session, then lands on /reset-password.
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setIsSent(true);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("An unexpected error occurred while requesting the reset link.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#070D1A] text-[#E6ECF5] selection:bg-[#F2552C] selection:text-black py-12 px-4 sm:px-6">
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
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(5,5,5,0.75)_70%,_#050505_100%)]" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-t from-[#070D1A] via-transparent to-[#070D1A]/80" />

      {/* Top Brand Access Link */}
      <div className="relative z-10 mb-6 flex items-center justify-center">
        <Link
          href="/"
          className="group flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#2E4A7A]/30 bg-[#0D1628]/80 backdrop-blur-md text-[11px] font-medium uppercase tracking-[0.24em] text-[#F46A3D]/90 hover:text-[#FF8A5C] hover:border-[#F46A3D]/60 hover:bg-[#132038] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
        >
          <span className="text-[#F2552C] transition-transform group-hover:-translate-x-1">←</span>
          <span>Union Era Enterprises</span>
        </Link>
      </div>

      {/* Centered Password Recovery Card */}
      <div className="relative z-10 w-full max-w-[500px] rounded-lg border border-[#2E4A7A]/45 bg-[#101A2E]/95 backdrop-blur-md px-7 sm:px-11 py-9 sm:py-12 shadow-[0_25px_70px_rgba(0,0,0,0.95),_0_0_50px_rgba(242,85,44,0.06)] ring-1 ring-white/5">

        {/* Card Header: Brand Crest Emblem */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex items-center justify-center mb-4">
            <BrandCrest
              size={48}
              className="w-12 h-12 object-contain drop-shadow-[0_0_12px_rgba(244,106,61,0.35)] select-none"
            />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-2xl sm:text-[28px] font-normal uppercase tracking-[0.26em] text-[#F46A3D] leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Recover Credentials
          </h1>

          {/* Subtitle */}
          <p className="mt-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#8390A8]">
            Reset Portal Access
          </p>
        </div>

        {isSent ? (
          <div className="mt-8 text-center py-6 px-3 space-y-4 animate-fadeIn">
            <h2 className="font-serif text-xl uppercase tracking-[0.18em] text-[#F46A3D]">
              Reset Link Sent
            </h2>
            <p className="text-xs text-[#9EAAC0] leading-relaxed max-w-sm mx-auto font-light">
              If <strong className="text-[#E6ECF5]">{email}</strong> is registered with our portal, a secure password recovery link has been sent. Please check your inbox and follow the link to set a new password.
            </p>
            <div className="pt-4">
              <Link
                href="/login"
                className="btn-union inline-flex items-center justify-center gap-2 w-full py-3.5 rounded bg-gradient-to-r from-[#F2552C] via-[#FF7046] to-[#F2552C] text-[#0D1628] font-serif font-bold text-xs uppercase tracking-[0.2em] shadow-[0_8px_25px_rgba(242,85,44,0.3)] hover:brightness-105 transition-all"
              >
                Return to Secure Login <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3 rounded bg-red-950/40 border border-red-800/50 text-red-300 text-xs tracking-wide">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" />
                <span className="flex-1 leading-snug">{errorMsg}</span>
              </div>
            )}

            {/* Email Address */}
            <div>
              <label
                htmlFor="recoveryEmail"
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#F46A3D] mb-2"
              >
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 w-4 h-4 text-[#6F7C95] pointer-events-none" />
                <input
                  id="recoveryEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@unioneraenterprises.com"
                  disabled={loading}
                  className="w-full bg-[#1A2946] text-[#E6ECF5] text-xs sm:text-[13px] placeholder-[#56627A] pl-10 pr-3.5 py-3.5 rounded border border-[#2A3D60] focus:border-[#F2552C] focus:ring-1 focus:ring-[#F2552C]/40 focus:bg-[#1F2F4F] outline-none transition-all duration-200"
                />
              </div>
              <p className="mt-2 text-[10px] text-[#6F7C95] tracking-wide leading-relaxed">
                Enter the email registered with the Union Era Enterprises portal. A secure recovery link will be transmitted.
              </p>
            </div>

            {/* Submit Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-union group w-full py-4 rounded bg-gradient-to-r from-[#F2552C] via-[#FF7046] to-[#F2552C] text-[#0D1628] font-serif font-bold text-xs sm:text-[13px] uppercase tracking-[0.22em] shadow-[0_8px_25px_rgba(242,85,44,0.32)] hover:shadow-[0_12px_32px_rgba(242,85,44,0.5)] active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#0D1628]" />
                    <span>Transmitting Request...</span>
                  </>
                ) : (
                  <>
                    <span>Send Recovery Link</span>
                    <span className="text-base font-normal transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </div>

            {/* Divider Rule */}
            <div className="w-full h-[1px] bg-[#1F2F4F] mt-7 mb-6" />

            {/* Footer Navigation Link */}
            <div className="text-center text-xs tracking-[0.18em] uppercase font-medium">
              <span className="text-[#8390A8]">Remembered it?</span>{" "}
              <Link
                href="/login"
                className="text-[#F46A3D] font-bold hover:text-[#FF8A5C] hover:underline transition-colors ml-1"
              >
                Secure Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
