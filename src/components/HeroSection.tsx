"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

/** Headline size: scales with viewport width and height so the hero fits one screen. */
const HEADLINE_SIZE =
  "text-[38px] sm:text-6xl md:text-7xl lg:text-[clamp(42px,min(4.1vw,7.6vh),84px)] lg:whitespace-nowrap";

/** How long each slide stays up before auto-advancing, in ms. */
const SLIDE_MS = 7000;

interface HeroSlide {
  id: string;
  tab: { title: string; caption: string };
  headline: [string, string];
  accent: string;
  body: string;
  catalogueHref: string;
  illustration: { src: string; alt: string };
}

const SLIDES: HeroSlide[] = [
  {
    id: "sportswear",
    tab: { title: "Sportswear", caption: "Teams & clubs" },
    headline: ["Custom sportswear", "manufacturing,"],
    accent: "from design to delivery",
    body: "Team uniforms, activewear and streetwear made to your spec in Sialkot. Sublimation, screen printing, embroidery and private-label finishing, shipped worldwide.",
    catalogueHref: "/shop",
    illustration: {
      src: "/images/hero-illustration.svg",
      alt: "Stitched Union Era jersey on a hanger with thread spool and fabric rolls",
    },
  },
  {
    id: "fitness",
    tab: { title: "Fitness Apparel", caption: "Gyms & studios" },
    headline: ["Performance fitness", "apparel,"],
    accent: "built to move",
    body: "Leggings, sports bras, tanks and compression wear in four-way stretch fabrics. Moisture-wicking, flatlock-stitched and private-labelled for gyms and fitness brands.",
    catalogueHref: "/shop?category=Fitness%20Apparel",
    illustration: {
      src: "/images/hero-illustration-fitness.svg",
      alt: "Union Era performance tank on a hanger with a dumbbell and rolled yoga mats",
    },
  },
  {
    id: "casual",
    tab: { title: "Casual Clothing", caption: "Brands & retail" },
    headline: ["Everyday casual", "clothing,"],
    accent: "made to your label",
    body: "Hoodies, tees, joggers and sweatshirts in premium fleece and cotton. Screen printing, embroidery and custom tags, from small runs to bulk orders.",
    catalogueHref: "/shop?category=Streetwear",
    illustration: {
      src: "/images/hero-illustration-casual.svg",
      alt: "Union Era hoodie on a hanger with folded tees and a cap",
    },
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const autoplay = !paused && !reducedMotion;

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [active, autoplay]);

  const select = useCallback((i: number, focus = false) => {
    const next = (i + SLIDES.length) % SLIDES.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight") { e.preventDefault(); select(i + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); select(i - 1, true); }
    if (e.key === "Home") { e.preventDefault(); select(0, true); }
    if (e.key === "End") { e.preventDefault(); select(SLIDES.length - 1, true); }
  };

  const slide = SLIDES[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What we make"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] lg:min-h-0 lg:h-[calc(100svh-80px)] flex items-center overflow-hidden bg-[#F6F0E6]"
    >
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

        {/* Measuring tape pinned to the bottom-left edge (animated SVG). The minimum
            width keeps its numbers readable on phones; the section clips the rest. */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-[55vw] min-w-[640px] max-w-[1100px] aspect-[1060/60]">
          <Image
            src="/images/hero-tape.svg"
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 1163px) 640px, 55vw"
            className="object-contain object-left-bottom select-none"
          />
        </div>
      </div>

      {/* Two columns on desktop: copy + CTAs on the left, illustration + tabs on the right */}
      <div className="relative z-10 w-full px-4 sm:px-8 md:px-[48px] py-14 sm:py-20 lg:py-[clamp(20px,5vh,64px)] grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] items-center gap-10 lg:gap-[clamp(32px,4vw,88px)]">
        {/* Left: copy */}
        <div className="w-full max-w-2xl lg:max-w-none">
          <div className="w-14 sm:w-16 h-[3px] bg-[#9A3F22] mb-6 sm:mb-8 lg:mb-[clamp(14px,3.2vh,32px)] rounded-full" />

          <div id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${slide.id}`} key={slide.id} className="hero-slide-in">
            <h1 className="flex flex-col select-none break-words max-w-full">
              <span className={`font-serif font-semibold ${HEADLINE_SIZE} lg:leading-[1.04] text-[#1F1A16]`}>
                {slide.headline[0]}
              </span>
              <span className={`font-serif font-semibold ${HEADLINE_SIZE} lg:leading-[1.04] text-[#1F1A16]`}>
                {slide.headline[1]}
              </span>
              <span
                style={{ fontFamily: "var(--font-accent), serif" }}
                className={`italic font-normal ${HEADLINE_SIZE} text-[#9A3F22] leading-[1.02] lg:leading-[1.1] mt-1 break-words`}
              >
                {slide.accent}
              </span>
            </h1>

            <p className="mt-6 sm:mt-8 lg:mt-[clamp(14px,3.2vh,32px)] max-w-xl text-base sm:text-lg text-[#5A5048] leading-relaxed">
              {slide.body}
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-7 sm:mt-9 lg:mt-[clamp(16px,3.6vh,36px)] flex flex-wrap gap-3 sm:gap-4">
            <Button href={slide.catalogueHref} variant="primary">
              EXPLORE CATALOGUE
            </Button>
            <Button href="/contact" variant="outline">
              REQUEST A QUOTE
            </Button>
          </div>
        </div>

        {/* Right: illustration with the category tabs centred beneath it (tabs only on phones/tablets) */}
        <div className="flex flex-col items-start lg:items-center gap-[clamp(16px,3vh,32px)]">
          <div className="relative hidden lg:block h-[clamp(280px,calc(100svh-215px-10vh),760px)] max-w-full aspect-[970/850]">
            {SLIDES.map((s, i) => (
              <Image
                key={s.id}
                src={s.illustration.src}
                alt={i === active ? s.illustration.alt : ""}
                aria-hidden={i !== active}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 45vw, 0px"
                className={`object-contain select-none transition-all duration-700 ease-out ${
                  i === active ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
                }`}
              />
            ))}
          </div>

          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="Product ranges"
            className="w-full grid grid-cols-3 gap-2.5 sm:gap-3 max-w-[640px]"
          >
            {SLIDES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  id={`hero-tab-${s.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="hero-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`group relative overflow-hidden rounded-xl border text-left px-3 sm:px-4 py-3 sm:py-3.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3F22]/50 ${
                    isActive
                      ? "border-[#9A3F22]/45 bg-[#FCF9F3] shadow-[0_10px_28px_rgba(60,40,25,0.10)]"
                      : "border-[#C9B79C]/60 bg-[#FCF9F3]/45 hover:bg-[#FCF9F3]/85 hover:border-[#C9B79C]"
                  }`}
                >
                  {/* progress line */}
                  <span className="absolute left-0 top-0 h-[2px] w-full bg-[#C9B79C]/35" aria-hidden />
                  {isActive && (
                    <span
                      key={`${s.id}-${active}`}
                      aria-hidden
                      className="absolute left-0 top-0 h-[2px] bg-[#9A3F22] hero-tab-progress"
                      style={{
                        animationDuration: `${SLIDE_MS}ms`,
                        animationPlayState: autoplay ? "running" : "paused",
                        width: reducedMotion ? "100%" : undefined,
                      }}
                    />
                  )}
                  <span className={`block font-label text-[10px] tracking-[0.2em] ${isActive ? "text-[#9A3F22]" : "text-[#5A5048]/70"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`mt-1 block font-serif font-semibold text-[13px] sm:text-[15px] leading-tight ${isActive ? "text-[#1F1A16]" : "text-[#5A5048] group-hover:text-[#1F1A16]"}`}>
                    {s.tab.title}
                  </span>
                  <span className="mt-0.5 hidden sm:block text-[12px] text-[#5A5048]/80">
                    {s.tab.caption}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
