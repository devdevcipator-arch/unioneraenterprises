"use client";

import React from "react";
import Link from "next/link";
import BrandCrest from "@/components/BrandCrest";
import { BRAND, whatsappLink } from "@/lib/brand";

interface FooterProps {
  activePath?: string;
}

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "About us", href: "/about" },
  { name: "Contact us", href: "/contact" },
];

/**
 * Footer in the Kilnhouse style: brand block with a short description and
 * text social chips, mono-labelled link columns, and a thin copyright row.
 */
export default function Footer({ activePath = "/" }: FooterProps) {
  const socials = [
    { label: "FB", name: "Facebook", href: BRAND.social.facebook },
    { label: "IG", name: "Instagram", href: BRAND.social.instagram },
    { label: "WA", name: "WhatsApp", href: whatsappLink() },
  ];

  return (
    <footer className="w-full bg-[#EADFCC] border-t border-[#C9B79C] text-[#1F1A16]">
      <div className="w-full px-5 sm:px-8 md:px-[48px] pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Brand block */}
          <div className="md:col-span-2 lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <BrandCrest
                size={40}
                className="w-10 h-10 object-contain transition-transform duration-500 group-hover:rotate-[-8deg] select-none"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[22px] font-bold tracking-[-0.03em]">
                  {BRAND.shortName}
                </span>
                <span className="mt-1 font-label text-[10px] uppercase text-[#5A5048]">
                  Enterprises
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-[15px] leading-relaxed text-[#5A5048]">
              {BRAND.description}
            </p>

            <div className="flex items-center gap-2 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[#1F1A16]/70 px-3 font-label text-[11px] text-[#1F1A16] transition-colors hover:bg-[#1F1A16] hover:text-[#F6F0E6]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="font-label text-[11px] uppercase text-[#5A5048] pb-3 mb-3 border-b border-[#C9B79C]">
              Quick links
            </h3>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {quickLinks.map((link) => {
                const isActive = activePath === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group inline-flex min-h-11 md:min-h-10 items-center gap-2 text-[17px] font-medium tracking-[-0.01em] transition-colors ${
                      isActive ? "text-[#9A3F22]" : "text-[#1F1A16] hover:text-[#9A3F22]"
                    }`}
                  >
                    {link.name}
                    <span
                      aria-hidden="true"
                      className="btn-arrow opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-label text-[11px] uppercase text-[#5A5048] pb-3 mb-3 border-b border-[#C9B79C]">
              Contact
            </h3>
            <dl className="flex flex-col gap-2 text-[15px]">
              <div>
                <dt className="font-label text-[11px] uppercase text-[#7D7166]">
                  Address
                </dt>
                <dd className="mt-1 mb-2 leading-snug text-[#1F1A16]">{BRAND.address}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase text-[#7D7166]">
                  Phone
                </dt>
                <dd>
                  <a href={BRAND.phoneHref} className="inline-flex min-h-10 items-center hover:text-[#9A3F22] transition-colors">
                    {BRAND.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase text-[#7D7166]">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex min-h-10 max-w-full items-center break-all underline decoration-[#C9B79C] underline-offset-4 hover:text-[#9A3F22] hover:decoration-[#9A3F22] transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="border-t border-[#C9B79C] px-5 sm:px-8 md:px-[48px] py-4">
        <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-x-4 font-label text-[11px] text-[#5A5048]">
          <span>&copy; {BRAND.name}. All rights reserved.</span>
          <span>
            Built by{" "}
            <a
              href="https://www.devcipator.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center text-[#9A3F22] underline underline-offset-4 decoration-[#9A3F22]/50 hover:text-[#7A2F17] transition-colors"
            >
              Devcipator
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
