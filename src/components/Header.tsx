"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import BrandCrest from "@/components/BrandCrest";
import { BRAND } from "@/lib/brand";

interface HeaderProps {
  activePath?: string;
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "About us", href: "/about" },
  { name: "Contact us", href: "/contact" },
];

/**
 * Site navigation in the Kilnhouse style: a light slip bar with the logo
 * on the left, mono links in the middle, an arrow pill CTA on the right,
 * and a "Menu +" toggle that opens a full-width panel on small screens.
 */
export default function Header({ activePath = "/" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-[#F6F0E6]/92 backdrop-blur-md border-b border-[#C9B79C]/70"
          : "bg-[#F6F0E6] border-b border-transparent"
      }`}
    >
      <div className="w-full px-5 sm:px-8 md:px-[48px] h-[72px] sm:h-20 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-3 select-none shrink-0"
        >
          <span className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-500 group-hover:rotate-[-8deg]">
            <BrandCrest
              size={44}
              preload
              className="w-full h-full object-contain select-none"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[20px] sm:text-[22px] font-bold tracking-[-0.03em] text-[#1F1A16]">
              {BRAND.shortName}
            </span>
            <span className="mt-1 font-label text-[9px] sm:text-[10px] uppercase tracking-[0.08em] text-[#5A5048]">
              Enterprises
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-2"
        >
          {navLinks.map((link) => {
            const isActive = activePath === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-xs uppercase transition-colors duration-200 ${
                  isActive
                    ? "bg-[#EADFCC] text-[#1F1A16]"
                    : "text-[#5A5048] hover:text-[#1F1A16] hover:bg-[#EADFCC]/60"
                }`}
              >
                {isActive && <span className="ember-dot !w-1.5 !h-1.5" />}
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="btn-union group hidden sm:inline-flex gap-2 rounded-full bg-[#9A3F22] hover:bg-[#7A2F17] text-[#FCF9F3] font-label text-[11px] lg:text-xs uppercase px-5 py-3"
          >
            Request a quote
            <span aria-hidden="true" className="btn-arrow">
              →
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center gap-2 rounded-full border border-[#1F1A16] px-4 py-2.5 font-label text-[11px] uppercase text-[#1F1A16] transition-colors hover:bg-[#1F1A16] hover:text-[#F6F0E6]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            Menu
            <span
              aria-hidden="true"
              className={`inline-block text-base leading-none transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden animate-union-dropdown max-h-[calc(100dvh-72px)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-[#C9B79C]/70 bg-[#F6F0E6] px-5 sm:px-8 md:px-[48px] pt-4 pb-8"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, i) => {
              const isActive = activePath === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className="animate-union-item group flex items-baseline justify-between border-b border-[#C9B79C]/60 py-4"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span
                    className={`text-[30px] font-semibold tracking-[-0.035em] leading-none transition-colors ${
                      isActive ? "text-[#9A3F22]" : "text-[#1F1A16] group-hover:text-[#9A3F22]"
                    }`}
                  >
                    {link.name}
                  </span>
                  <span className="font-label text-[10px] text-[#5A5048]">
                    0{i + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-union group mt-6 flex w-full gap-2 rounded-full bg-[#9A3F22] hover:bg-[#7A2F17] text-[#FCF9F3] font-label text-xs uppercase px-6 py-4"
          >
            Request a quote
            <span aria-hidden="true" className="btn-arrow">
              →
            </span>
          </Link>
        </div>
      )}
    </header>
  );
}
