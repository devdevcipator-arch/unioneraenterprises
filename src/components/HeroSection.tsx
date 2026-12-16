"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] lg:min-h-0 lg:h-[calc(100svh-80px)] flex items-center overflow-hidden bg-[#F6F0E6]">
      {/* Background art: stitched jersey, spool, fabric rolls and tape in the site palette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-atelier.svg"
          alt="Union Era Enterprises sportswear"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right md:object-center select-none"
        />
        {/* Cinematic Gradient Overlays to preserve deep contrast on left while keeping the right side vivid */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6] from-20% via-[#F6F0E6]/80 via-45% to-transparent to-70% md:via-[#F6F0E6]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F6F0E6] via-transparent via-25% to-transparent" />
      </div>

      {/* Content Container aligned with exact 48px padding */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-[48px] py-16 sm:py-24 lg:py-[clamp(24px,6vh,72px)]">
        <div className="w-full max-w-2xl lg:max-w-none">
          {/* Accent rule */}
          <div className="w-14 sm:w-16 h-[3px] bg-[#9A3F22] mb-6 sm:mb-8 lg:mb-[clamp(16px,3.5vh,32px)] rounded-full" />

          {/* Main Headline: big grotesque with an italic serif accent line */}
          <h1 className="flex flex-col select-none break-words max-w-full">
            <span className="font-serif font-semibold text-[40px] sm:text-6xl md:text-7xl lg:text-[clamp(44px,min(4.6vw,8.6vh),92px)] lg:whitespace-nowrap lg:leading-[1.04] text-[#1F1A16]">
              Custom sportswear
            </span>
            <span className="font-serif font-semibold text-[40px] sm:text-6xl md:text-7xl lg:text-[clamp(44px,min(4.6vw,8.6vh),92px)] lg:whitespace-nowrap lg:leading-[1.04] text-[#1F1A16]">
              manufacturing,
            </span>
            <span
              style={{ fontFamily: "var(--font-accent), serif" }}
              className="italic font-normal text-[40px] sm:text-6xl md:text-7xl lg:text-[clamp(44px,min(4.6vw,8.6vh),92px)] lg:whitespace-nowrap text-[#9A3F22] leading-[1.02] lg:leading-[1.1] mt-1 break-words"
            >
              from design to delivery
            </span>
          </h1>
        </div>

        {/* Subtext + CTAs: side by side on desktop (buttons across from the
            paragraph, on the right), stacked on phones and tablets */}
        <div className="mt-6 sm:mt-8 lg:mt-[clamp(16px,3.5vh,32px)] flex flex-col gap-8 sm:gap-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-xl text-base sm:text-lg text-[#5A5048] leading-relaxed">
            Team uniforms, activewear and streetwear made to your spec in
            Sialkot. Sublimation, screen printing, embroidery and private-label
            finishing, shipped worldwide.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 lg:shrink-0 lg:justify-end">
            <Button href="/shop" variant="primary">
              EXPLORE CATALOGUE
            </Button>
            <Button href="/contact" variant="outline">
              REQUEST A QUOTE
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
