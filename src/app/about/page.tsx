"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ManufactureAccordion from "@/components/ManufactureAccordion";
import RevealObserver from "@/components/RevealObserver";
import SewingMachineScene from "@/components/SewingMachineScene";
import MeasuringTapeRunner from "@/components/MeasuringTapeRunner";
import SectionReveal from "@/components/ui/SectionReveal";
import { Shield, Zap, Globe, PenTool } from "lucide-react";
import { BRAND, whatsappLink } from "@/lib/brand";

export default function AboutPage() {
  const pillars = [
    {
      icon: Shield,
      title: "Performance Fabrics",
      description:
        "Breathable, moisture-wicking and stretch fabrics selected for the sport. Every roll is checked for weight, colourfastness and comfort.",
    },
    {
      icon: Zap,
      title: "In-House Decoration",
      description:
        "Sublimation, screen printing, DTF, embroidery, chenille and puff printing, all handled under one roof for consistent quality.",
    },
    {
      icon: Globe,
      title: "Quality Inspection",
      description:
        "Every order passes stitching, sizing and print checks before it is packed, labelled and shipped.",
    },
    {
      icon: PenTool,
      title: "Private Label Ready",
      description:
        "Custom tags, labels and packaging so your team or brand gets apparel that is fully yours, from mockup to delivery.",
    },
  ];

  const customOrderWhatsAppUrl = whatsappLink(
    `Hello ${BRAND.name}, I would like a quote for a custom sportswear order.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E6] text-[#1F1A16]">
      {/* Header with activePath set to /about */}
      <Header activePath="/about" />

      <main className="flex-1 flex flex-col">
        {/* ======================================================== */}
        {/* SECTION 1: HERO - ABOUT UNION ERA */}
        {/* ======================================================== */}
        <SectionReveal>
          <div className="relative w-full overflow-hidden lg:min-h-[min(640px,calc(100svh-81px))] flex items-center pt-16 pb-16 sm:py-16 lg:py-[clamp(64px,9vh,112px)]">
            {/* Full-bleed background (placeholder image) */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/placeholders/hero-plain.svg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-right md:object-center select-none"
              />

              {/* Seamless Dark Vignette / Gradient Overlays */}
              {/* Deep obsidian fade on left where text sits */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6] via-[#F6F0E6]/85 md:via-[#F6F0E6]/60 to-transparent" />
              {/* Top & bottom subtle transitions */}
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F6F0E6] via-[#F6F0E6]/40 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F6F0E6] via-[#F6F0E6]/50 to-transparent pointer-events-none" />
            </div>

            {/* Measuring tapes: the top one runs left to right, the bottom one
                right to left, each wrapping round to its starting edge */}
            <MeasuringTapeRunner direction="ltr" className="top-2" />
            <MeasuringTapeRunner direction="rtl" className="bottom-1" />

            {/* Copy on the left, sewing machine on the right (stacked on phones, below sm) */}
            <div className="relative z-10 w-full px-6 sm:px-8 md:px-[48px] max-w-7xl mx-auto grid items-center gap-8 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-6 lg:gap-10">
              <div className="max-w-2xl">
                {/* Subtle Gold Accent Bar */}
                <div className="w-14 h-[3.5px] bg-[#9A3F22] mb-6 sm:mb-8 shadow-[0_0_12px_rgba(154,63,34,0.5)]" />

                {/* Main Headline — typography standardized to the Home hero
                    (HeroSection.tsx): bold condensed display + italic accent */}
                <h1 className="flex flex-col select-none break-words max-w-full mb-6 sm:mb-7">
                  <span className="font-serif font-bold text-[clamp(34px,10.5vw,44px)] sm:text-[clamp(34px,5.4vw,60px)] xl:text-[68px] tracking-wide sm:tracking-[0.04em] text-[#9A3F22] leading-[1.15] sm:leading-[1.08] uppercase drop-shadow-[0_2px_12px_rgba(60,40,25,0.10)]">
                    Made in Sialkot,
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-accent), serif" }}
                    className="italic font-normal text-[clamp(34px,10.5vw,44px)] sm:text-[clamp(34px,5.4vw,60px)] xl:text-[70px] text-[#9A3F22] leading-[1.15] sm:leading-[1.12] mt-1 break-words drop-shadow-[0_2px_12px_rgba(60,40,25,0.10)]"
                  >
                    Worn Worldwide
                  </span>
                </h1>

                {/* Paragraph Copy — body typography standardized to the Home hero */}
                <p className="mt-5 lg:mt-8 max-w-xl text-[15px] lg:text-[17px] text-[#1F1A16]/85 leading-relaxed font-light drop-shadow-[0_1px_4px_rgba(60,40,25,0.10)]">
                  {BRAND.name} is a Sialkot-based manufacturer and exporter of
                  custom sportswear, fitness apparel, casual clothing and sports goods.
                  For over a decade we have partnered with clubs, wholesalers and retail
                  brands to turn their designs into match-ready kit.
                </p>
              </div>
              {/* Width is also capped by viewport height so the square scene fits short screens */}
              <SewingMachineScene className="w-full h-auto max-w-[320px] sm:max-w-[min(600px,max(260px,calc(100svh-260px)))] mx-auto" />
            </div>
          </div>
        </SectionReveal>

        {/* ======================================================== */}
        {/* SECTION 2: WHAT WE MANUFACTURE (IMAGE ACCORDION) */}
        {/* ======================================================== */}
        <SectionReveal>
          <div className="w-full px-6 sm:px-8 md:px-[48px] max-w-7xl mx-auto pt-10 sm:pt-16 lg:pt-24">
            <ManufactureAccordion />
          </div>
        </SectionReveal>

        {/* ======================================================== */}
        {/* SECTION 3: THE PILLARS OF OUR CRAFT (4 CARDS) */}
        {/* ======================================================== */}
        <SectionReveal withDivider={false}>
          <div className="w-full px-6 sm:px-8 md:px-[48px] max-w-7xl mx-auto pt-14 pb-4 sm:pt-20 sm:pb-6 lg:pt-28 lg:pb-10">
            {/* Centered Eyebrow & Main Title */}
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <span className="text-[11px] sm:text-xs uppercase font-bold tracking-[0.25em] sm:tracking-[0.3em] text-[#9A3F22] mb-3 block">
                OUR STANDARD OF EXCELLENCE
              </span>
              <h2 className="font-serif text-[28px] min-[375px]:text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#1F1A16] tracking-[0.04em]">
                How We Deliver Quality
              </h2>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-5 xl:gap-7">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    data-reveal
                    className="group rounded-[22px] border border-[#C9B79C]/60 bg-[#FCF9F3] p-5 sm:p-7 lg:p-6 xl:p-8 flex items-start gap-4 sm:flex-col sm:gap-0 transition-all duration-300 hover:border-[#9A3F22]/80 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(60,40,25,0.10)]"
                  >
                    {/* Gold Circular Icon Container (beside the text on phones, above it from sm) */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#9A3F22]/50 bg-[#EADFCC] flex items-center justify-center text-[#9A3F22] sm:mb-6 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#9A3F22]">
                      <IconComponent className="w-5 h-5 text-[#9A3F22] group-hover:text-[#7A2F17] transition-colors" />
                    </div>

                    <div className="min-w-0">
                      {/* Pillar Title */}
                      <h3 className="font-serif text-lg xl:text-xl font-normal text-[#1F1A16] mb-1.5 sm:mb-3 leading-snug">
                        {pillar.title}
                      </h3>

                      {/* Pillar Description */}
                      <p className="text-sm text-[#5A5048] leading-relaxed font-light">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* ======================================================== */}
        {/* SECTION 4: CTA - START YOUR ORDER */}
        {/* ======================================================== */}
        <SectionReveal withDivider={false}>
          <div className="relative w-full py-12 sm:py-16 lg:py-24 px-6 sm:px-8 md:px-[48px] overflow-hidden">
            {/* Background Workshop Image with Dark Atmospheric Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/placeholders/cta-bg.svg"
                alt="Custom sportswear production"
                fill
                sizes="100vw"
                className="object-cover object-center select-none"
              />
              {/* Atmospheric Dark Overlays */}
              <div className="absolute inset-0 bg-[#F6F0E6]/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F6F0E6] via-transparent to-[#F6F0E6]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6] via-transparent to-[#F6F0E6]" />
            </div>

            {/* Central Callout Card */}
            <div className="relative z-10 max-w-4xl mx-auto rounded-[28px] border border-[#C9B79C]/50 bg-[#FCF9F3]/92 backdrop-blur-md px-5 py-10 sm:px-8 sm:py-14 lg:px-20 lg:py-20 text-center shadow-[0_25px_60px_rgba(60,40,25,0.10)]">
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[42px] font-normal text-[#1F1A16] leading-tight sm:leading-snug mb-4 sm:mb-5">
                Ready to Build <br />
                Your Next Kit?
              </h2>

              <p className="max-w-xl mx-auto text-sm sm:text-[15px] text-[#5A5048] leading-relaxed font-light mb-8 sm:mb-10">
                Browse our catalogue of uniforms, activewear and streetwear, or send us your
                design for a free mockup and quotation.
              </p>

              {/* Action Buttons: stacked at equal width until both labels fit on one line (md) */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6">
                <Link
                  href="/shop"
                  className="btn-union inline-flex items-center justify-center w-full max-w-[340px] md:w-auto px-3 sm:px-8 py-4 whitespace-nowrap bg-gradient-to-r from-[#9A3F22] to-[#9A3F22] text-[#FCF9F3] font-bold text-xs sm:text-[13px] uppercase tracking-[0.22em] shadow-[0_8px_25px_rgba(154,63,34,0.3)] hover:brightness-105 transition-all cursor-pointer"
                >
                  VIEW CATALOGUE
                </Link>

                <a
                  href={customOrderWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-union inline-flex items-center justify-center gap-2 sm:gap-2.5 w-full max-w-[340px] md:w-auto px-3 sm:px-8 py-4 whitespace-nowrap rounded-md sm:rounded-lg bg-[#25D366] text-white font-bold text-xs sm:text-[13px] uppercase tracking-[0.18em] shadow-[0_8px_25px_rgba(37,211,102,0.3)] hover:bg-[#20bd5a] hover:shadow-[0_12px_32px_rgba(37,211,102,0.45)] transition-all cursor-pointer"
                >
                  <svg
                    className="w-5 h-5 fill-current flex-shrink-0"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.54 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.36-.77-1.86c-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29" />
                  </svg>
                  <span>INQUIRE VIA WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </main>

      {/* Footer with activePath set to /about */}
      <Footer activePath="/about" />
      <RevealObserver />
    </div>
  );
}
