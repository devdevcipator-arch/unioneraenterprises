"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SpecialtiesSection() {
  const mainSpecialties = [
    {
      id: "team-uniforms",
      title: "Team uniforms",
      image: "/images/placeholders/team-uniforms.svg",
      href: "/shop?category=Team%20Uniforms",
    },
    {
      id: "activewear",
      title: "Activewear",
      image: "/images/placeholders/activewear.svg",
      href: "/shop?category=Activewear",
    },
    {
      id: "streetwear",
      title: "Streetwear",
      image: "/images/placeholders/streetwear.svg",
      href: "/shop?category=Streetwear",
    },
    {
      id: "gloves",
      title: "Sports gloves",
      image: "/images/placeholders/sports-gloves.svg",
      href: "/shop?category=Sports%20Gloves",
    },
  ];

  const supportingSpecialties = [
    {
      id: "sublimation",
      title: "Sublimation",
      subtitle: "Full-colour, fade-proof prints",
      href: "/contact?inquiry=sublimation",
    },
    {
      id: "screen-printing",
      title: "Screen printing",
      subtitle: "Bold, durable bulk branding",
      href: "/contact?inquiry=screen-printing",
    },
    {
      id: "embroidery",
      title: "Embroidery",
      subtitle: "Logos, crests & chenille patches",
      href: "/contact?inquiry=embroidery",
    },
    {
      id: "dtf",
      title: "DTG / DTF",
      subtitle: "Detailed short-run prints",
      href: "/contact?inquiry=dtf",
    },
    {
      id: "private-label",
      title: "Private label",
      subtitle: "Your tags, packaging & branding",
      href: "/contact?inquiry=private-label",
    },
  ];

  return (
    <div className="w-full px-6 sm:px-8 md:px-[48px] py-16 sm:py-20 lg:py-24">
      {/* Section Header */}
      <div className="space-y-1 sm:space-y-1.5 mb-8 sm:mb-12">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[0.06em] text-[#1F1A16]">
          What We Make
        </h2>
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#9A3F22]/85 font-medium">
          Custom apparel & decoration for clubs and brands
        </p>
      </div>

      {/* Main 4 Featured Specialty Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
        {mainSpecialties.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            data-reveal
            className="group relative mask-arch aspect-[4/5] sm:aspect-square lg:aspect-[4/5] overflow-hidden border border-[#C9B79C]/35 bg-[#FCF9F3] transition-all duration-300 hover:border-[#9A3F22]/80 hover:shadow-[0_10px_30px_rgba(60,40,25,0.10)]"
          >
            {/* Background Image */}
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
            />

            {/* Dark Bottom Gradient for Typography Clarity */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F6F0E6]/95 via-[#F6F0E6]/40 to-transparent" />

            {/* Subtle Gold Hover Sheen */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[#9A3F22]/5 transition-opacity duration-300 pointer-events-none" />

            {/* Overlay Title at Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <span className="font-serif text-base sm:text-lg lg:text-xl font-bold tracking-[0.1em] uppercase text-[#1F1A16] group-hover:text-[#9A3F22] transition-colors drop-shadow-[0_2px_8px_rgba(60,40,25,0.10)]">
                {item.title}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Row of 5 Supporting Specialty Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5 mt-4 sm:mt-5 lg:mt-6">
        {supportingSpecialties.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            data-reveal
            className="group flex flex-col justify-between rounded-[22px] p-5 sm:p-6 border border-[#DDD0B9] bg-[#FCF9F3] transition-all duration-300 hover:border-[#C9B79C] hover:bg-[#EADFCC] hover:shadow-[0_8px_20px_rgba(60,40,25,0.10)] min-h-[140px] sm:min-h-[155px]"
          >
            <div>
              <h3 className="font-serif text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#1F1A16] group-hover:text-[#9A3F22] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#1F1A16]/65 font-light mt-1.5 transition-colors group-hover:text-[#1F1A16]/85">
                {item.subtitle}
              </p>
            </div>

            <div className="pt-4 flex items-center">
              <ArrowRight className="w-4 h-4 text-[#9A3F22] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#9A3F22]" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
