"use client";

import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-72px)] sm:min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-[#F6F0E6]">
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
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6] via-[#F6F0E6]/85 to-transparent sm:via-[#F6F0E6]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F6F0E6] via-transparent to-[#F6F0E6]/50" />
      </div>

      {/* Content Container aligned with exact 48px padding */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-[48px] py-16 sm:py-24">
        <div className="w-full max-w-2xl">
          {/* Accent rule */}
          <div className="w-14 sm:w-16 h-[3px] bg-[#9A3F22] mb-6 sm:mb-8 rounded-full" />

          {/* Main Headline: big grotesque with an italic serif accent line */}
          <h1 className="flex flex-col select-none break-words max-w-full">
            <span className="font-serif font-semibold text-[40px] sm:text-6xl md:text-7xl xl:text-[92px] text-[#1F1A16]">
              Custom sportswear
            </span>
            <span className="font-serif font-semibold text-[40px] sm:text-6xl md:text-7xl xl:text-[92px] text-[#1F1A16]">
              manufacturing,
            </span>
            <span
              style={{ fontFamily: "var(--font-accent), serif" }}
              className="italic font-normal text-[40px] sm:text-6xl md:text-7xl xl:text-[92px] text-[#9A3F22] leading-[1.02] mt-1 break-words"
            >
              from design to delivery
            </span>
          </h1>

          {/* Subtext Paragraph */}
          <p className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg text-[#5A5048] leading-relaxed">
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
