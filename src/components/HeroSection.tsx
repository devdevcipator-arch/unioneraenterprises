"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

/** Headline size: scales with viewport width and height so the hero fits one screen. */
const HEADLINE_SIZE =
  "text-[40px] sm:text-6xl md:text-7xl lg:text-[clamp(44px,min(4.2vw,8.4vh),88px)] lg:whitespace-nowrap";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] lg:min-h-0 lg:h-[calc(100svh-80px)] flex items-center overflow-hidden bg-[#F6F0E6]">
      {/* Background texture: cream, fine weave, warm glow and measuring tape */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.svg"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6] from-15% via-[#F6F0E6]/50 via-45% to-transparent to-75%" />
      </div>

      {/* Two columns on desktop: copy on the left, illustration + CTAs on the right */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-[48px] py-16 sm:py-24 lg:py-[clamp(24px,6vh,72px)] grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] items-center gap-10 lg:gap-[clamp(32px,4vw,88px)]">
        {/* Left: copy */}
        <div className="w-full max-w-2xl lg:max-w-none">
          <div className="w-14 sm:w-16 h-[3px] bg-[#9A3F22] mb-6 sm:mb-8 lg:mb-[clamp(18px,4vh,36px)] rounded-full" />

          <h1 className="flex flex-col select-none break-words max-w-full">
            <span className={`font-serif font-semibold ${HEADLINE_SIZE} lg:leading-[1.04] text-[#1F1A16]`}>
              Custom sportswear
            </span>
            <span className={`font-serif font-semibold ${HEADLINE_SIZE} lg:leading-[1.04] text-[#1F1A16]`}>
              manufacturing,
            </span>
            <span
              style={{ fontFamily: "var(--font-accent), serif" }}
              className={`italic font-normal ${HEADLINE_SIZE} text-[#9A3F22] leading-[1.02] lg:leading-[1.1] mt-1 break-words`}
            >
              from design to delivery
            </span>
          </h1>

          <p className="mt-6 sm:mt-8 lg:mt-[clamp(18px,4vh,36px)] max-w-xl text-base sm:text-lg text-[#5A5048] leading-relaxed">
            Team uniforms, activewear and streetwear made to your spec in
            Sialkot. Sublimation, screen printing, embroidery and private-label
            finishing, shipped worldwide.
          </p>
        </div>

        {/* Right: illustration with the CTAs centred beneath it (CTAs only on phones/tablets) */}
        <div className="flex flex-col items-start lg:items-center gap-[clamp(16px,3vh,32px)]">
          <div className="relative hidden lg:block w-full max-w-[min(100%,72vh,720px)] aspect-[1000/860]">
            <Image
              src="/images/hero-illustration.svg"
              alt="Stitched Union Era jersey on a hanger with thread spool and fabric rolls"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 0px"
              className="object-contain select-none"
            />
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4 lg:justify-center">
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
