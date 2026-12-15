"use client";

import React from "react";
import {
  Shield,
  Tag,
  PenTool,
  Globe,
  Zap,
  Headphones,
} from "lucide-react";

export default function WhyPartnerSection() {
  const valueProps = [
    {
      id: "quality",
      icon: Shield,
      title: "PREMIUM QUALITY",
      description:
        "Performance fabrics, reinforced stitching and in-house quality inspection on every batch.",
    },
    {
      id: "oem",
      icon: Tag,
      title: "OEM & PRIVATE LABEL",
      description:
        "Launch your own label with custom tags, packaging and branding, manufactured under your name.",
    },
    {
      id: "custom",
      icon: PenTool,
      title: "CUSTOM DESIGNS",
      description:
        "Share your artwork and get a free mockup. Every colour, size and fabric is made to your spec.",
    },
    {
      id: "shipping",
      icon: Globe,
      title: "WORLDWIDE SHIPPING",
      description:
        "Packed, labelled and shipped by air or sea to clubs, brands and wholesalers around the world.",
    },
    {
      id: "fast",
      icon: Zap,
      title: "FAST SERVICE",
      description:
        "Efficient production planning with quick sampling and reliable bulk turnaround times.",
    },
    {
      id: "support",
      icon: Headphones,
      title: "PROFESSIONAL SUPPORT",
      description:
        "A dedicated contact guides you from first design through to delivery.",
    },
  ];

  return (
    <div className="w-full px-6 sm:px-8 md:px-[48px] py-20 sm:py-28 bg-[#070D1A]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <span className="text-xs uppercase tracking-[0.28em] text-[#F2552C] font-semibold">
          Built for Teams & Brands
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.06em] text-[#FF8A5C]">
          Why Partner With Us
        </h2>
      </div>

      {/* Grid of 6 Value Propositions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-12 gap-y-12 sm:gap-y-16 max-w-6xl mx-auto">
        {valueProps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              data-reveal
              className="group flex flex-col items-center text-center select-none"
            >
              {/* Circular Icon Emblem */}
              <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full border border-[#2E4A7A]/60 bg-[#0D1628] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF8A5C] group-hover:shadow-[0_0_25px_rgba(255,138,92,0.22)]">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF8A5C] transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Title */}
              <h3 className="mt-6 font-serif text-base sm:text-lg font-semibold uppercase tracking-[0.14em] text-[#FF8A5C] group-hover:text-[#FFB08F] transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 max-w-xs text-xs sm:text-[13px] text-[#E6ECF5]/75 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
