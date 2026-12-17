"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

const PANELS = [
  {
    id: "sportswear",
    title: "Sportswear",
    description:
      "Team kits cut for match day. Breathable fabrics, strong seams, and your colours, names and numbers on every piece.",
    image: "/images/products/team-uniforms.jpg",
  },
  {
    id: "fitness-wear",
    title: "Fitness Wear",
    description:
      "Leggings, sports bras and training layers in stretch fabrics that stay comfortable from warm-up to last rep.",
    image: "/images/products/activewear.jpg",
  },
  {
    id: "casual-wear",
    title: "Casual Wear",
    description:
      "Soft hoodies, tees and everyday basics, finished with your own labels and ready for your shelves.",
    image: "/images/products/fleece-hoodie.jpg",
  },
  {
    id: "streetwear",
    title: "Streetwear",
    description:
      "Oversized fits, heavyweight fabrics and bold prints, made to your brand's artwork and sizing.",
    image: "/images/products/streetwear.jpg",
  },
  {
    id: "sports-gloves",
    title: "Sports Gloves",
    description:
      "Goalkeeper and training gloves with secure wrist straps, made in your club or brand colours.",
    image: "/images/products/sports-gloves.jpg",
  },
];

/**
 * "What We Manufacture" image accordion. Panels share the space equally until
 * one is opened, which then takes three shares and shows its description.
 * Side by side on desktop (hover), stacked on smaller screens (tap). Keyboard
 * users open a panel with Enter or Space.
 */
export default function ManufactureAccordion() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="w-full">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="font-serif text-[28px] min-[375px]:text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1F1A16]">
          What We Manufacture
        </h2>
        <div className="w-14 sm:w-16 h-[2.5px] bg-[#9A3F22] mx-auto mt-3.5 shadow-[0_0_10px_rgba(154,63,34,0.5)]" />
      </div>

      {/* Fixed height, so opening a panel never moves the rest of the page */}
      <div className="flex flex-col lg:flex-row gap-2.5 lg:gap-3 h-[600px] sm:h-[680px] lg:h-[460px]">
        {PANELS.map((panel) => {
          const isActive = active === panel.id;
          return (
            <div
              key={panel.id}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(panel.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setActive(null);
              }}
              className={`relative min-w-0 min-h-0 basis-0 overflow-hidden rounded-[22px] border border-[#C9B79C]/60 bg-[#EADFCC] transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#2A45B0] ${
                isActive ? "grow-[3]" : "grow"
              }`}
            >
              <Image
                src={panel.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 43vw, 100vw"
                className="object-cover object-center"
              />
              <div
                className={`absolute inset-0 transition-colors duration-500 motion-reduce:transition-none ${
                  isActive ? "bg-[#7A2F17]/75" : "bg-[#1F1A16]/55"
                }`}
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center text-[#FCF9F3]">
                <h3 className="font-serif text-xl lg:text-lg xl:text-[22px] font-bold leading-tight">
                  {/* The ::after layer, kept above the text, makes the whole panel the button */}
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`manufacture-${panel.id}`}
                    onClick={(e) => {
                      // A mouse has already opened the panel by hovering
                      const byMouse =
                        (e.nativeEvent as PointerEvent).pointerType === "mouse";
                      setActive(isActive && !byMouse ? null : panel.id);
                    }}
                    className="cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                  >
                    {panel.title}
                  </button>
                </h3>
                <div
                  id={`manufacture-${panel.id}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                    isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    {/* Fixed width on desktop so lines don't rewrap mid-animation */}
                    <p
                      className={`pt-3 max-w-md lg:w-[320px] text-sm leading-relaxed motion-reduce:transition-none ${
                        isActive
                          ? "visible opacity-100 translate-y-0 transition-all duration-300 delay-300"
                          : "invisible opacity-0 translate-y-2"
                      }`}
                    >
                      {panel.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tap hint: hidden only where panels open on hover */}
              <Plus
                aria-hidden="true"
                className={`lg:[@media(hover:hover)]:hidden pointer-events-none absolute right-4 top-4 w-5 h-5 text-[#FCF9F3] transition-transform duration-300 motion-reduce:transition-none ${
                  isActive ? "rotate-45" : ""
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
