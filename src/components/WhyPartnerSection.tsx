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
      title: "Premium quality",
      description:
        "Performance fabrics, reinforced stitching and in-house quality inspection on every batch.",
    },
    {
      id: "oem",
      icon: Tag,
      title: "OEM & private label",
      description:
        "Launch your own label with custom tags, packaging and branding, manufactured under your name.",
    },
    {
      id: "custom",
      icon: PenTool,
      title: "Custom designs",
      description:
        "Share your artwork and get a free mockup. Every colour, size and fabric is made to your spec.",
    },
    {
      id: "shipping",
      icon: Globe,
      title: "Worldwide shipping",
      description:
        "Packed, labelled and shipped by air or sea to clubs, brands and wholesalers around the world.",
    },
    {
      id: "fast",
      icon: Zap,
      title: "Fast service",
      description:
        "Efficient production planning with quick sampling and reliable bulk turnaround times.",
    },
    {
      id: "support",
      icon: Headphones,
      title: "Professional support",
      description:
        "A dedicated contact guides you from first design through to delivery.",
    },
  ];

  return (
    <div className="w-full px-6 sm:px-8 md:px-[48px] py-20 sm:py-28 bg-[#F6F0E6]">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <span className="text-xs uppercase tracking-[0.28em] text-[#9A3F22] font-semibold">
          Built for Teams & Brands
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.06em] text-[#1F1A16]">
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
              <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full border border-[#C9B79C]/60 bg-[#FCF9F3] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:border-[#9A3F22] group-hover:shadow-[0_0_25px_rgba(154,63,34,0.22)]">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#9A3F22] transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Title */}
              <h3 className="mt-6 font-serif text-base sm:text-lg font-semibold uppercase tracking-[0.14em] text-[#1F1A16] group-hover:text-[#9A3F22] transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 max-w-xs text-xs sm:text-[13px] text-[#1F1A16]/75 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
