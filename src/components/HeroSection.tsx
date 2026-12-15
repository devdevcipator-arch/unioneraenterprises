"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] sm:min-h-[calc(100vh-96px)] flex items-center overflow-hidden bg-[#070D1A]">
      {/* Background image (placeholder: replace with sportswear photography) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/placeholders/hero.svg"
          alt="Union Era Enterprises sportswear"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right md:object-center select-none"
        />
        {/* Cinematic Gradient Overlays to preserve deep contrast on left while keeping the right side vivid */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D1A] via-[#070D1A]/85 to-transparent sm:via-[#070D1A]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070D1A] via-transparent to-[#070D1A]/50" />
      </div>

      {/* Content Container aligned with exact 48px padding */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-[48px] py-16 sm:py-24">
        <div className="w-full max-w-2xl">
          {/* Gold Accent Rule Bar */}
          <div className="w-14 sm:w-16 h-[3px] bg-[#F2552C] mb-6 sm:mb-8 rounded-full shadow-[0_0_10px_rgba(242,85,44,0.6)]" />

          {/* Main Headline */}
          <h1 className="flex flex-col select-none break-words max-w-full">
            <span className="font-serif font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[68px] tracking-wide sm:tracking-[0.04em] text-[#FF8A5C] leading-[1.15] sm:leading-[1.08] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              CUSTOM SPORTSWEAR
            </span>
            <span className="font-serif font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[68px] tracking-wide sm:tracking-[0.04em] text-[#E6ECF5] leading-[1.15] sm:leading-[1.08] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              MANUFACTURING,
            </span>
            <span
              style={{ fontFamily: "var(--font-display), serif" }}
              className="italic font-normal text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[70px] text-[#FF8A5C] leading-[1.15] sm:leading-[1.12] mt-1 break-words drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            >
              From Design to Delivery
            </span>
          </h1>

          {/* Subtext Paragraph */}
          <p className="mt-6 sm:mt-8 max-w-xl text-sm sm:text-base md:text-[17px] text-[#E6ECF5]/85 leading-relaxed font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
            Team uniforms, activewear and streetwear made to your spec in
            Sialkot. Sublimation, screen printing, embroidery and private-label
            finishing, shipped worldwide.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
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
