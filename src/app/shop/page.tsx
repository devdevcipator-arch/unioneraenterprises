"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ManufactureAccordion from "@/components/ManufactureAccordion";
import RevealObserver from "@/components/RevealObserver";
import ShopTapeRunner from "@/components/ShopTapeRunner";
import BrandCrest from "@/components/BrandCrest";
import { Search, ChevronDown, Check } from "lucide-react";
import { fetchCategories, fetchProducts } from "@/lib/catalog";
import { BRAND, whatsappLink } from "@/lib/brand";

interface Product {
  id: string;
  name: string;
  category: string;
  badge?: string;
  description: string;
  image: string;
}

/** Demo catalogue (placeholder products), shown only when the database is empty or unreachable. */
const FIXTURE_CATALOGUE: Product[] = [
  {
    id: "pro-sublimated-football-kit",
    name: "PRO SUBLIMATED FOOTBALL KIT",
    category: "Team Uniforms",
    badge: "BEST SELLER",
    description:
      "Full-sublimated jersey and shorts set in breathable mesh. Any design, names and numbers included.",
    image: "/images/products/football-kit.jpg",
  },
  {
    id: "cheerleading-uniform",
    name: "CHEERLEADING UNIFORM",
    category: "Team Uniforms",
    badge: "CUSTOM",
    description:
      "Available in all colours and sizes. Fabric, design and branding fully customisable.",
    image: "/images/products/cheer-uniform.jpg",
  },
  {
    id: "elite-track-jacket",
    name: "ELITE TRACK JACKET",
    category: "Activewear",
    badge: "NEW",
    description:
      "Lightweight full-zip track jacket with contrast panels and embroidered logo.",
    image: "/images/products/track-jacket.jpg",
  },
  {
    id: "training-shorts",
    name: "PERFORMANCE TRAINING SHORTS",
    category: "Activewear",
    description:
      "Quick-dry four-way stretch shorts with elastic waistband and zip pocket.",
    image: "/images/products/training-shorts.jpg",
  },
  {
    id: "compression-long-sleeve",
    name: "COMPRESSION LONG SLEEVE",
    category: "Fitness Apparel",
    description:
      "Second-skin compression top with flatlock seams for gym and match day.",
    image: "/images/products/compression-top.jpg",
  },
  {
    id: "heavyweight-hoodie",
    name: "HEAVYWEIGHT FLEECE HOODIE",
    category: "Streetwear",
    badge: "PRIVATE LABEL",
    description:
      "400 GSM brushed fleece hoodie, ready for screen print, puff print or chenille patches.",
    image: "/images/products/fleece-hoodie.jpg",
  },
  {
    id: "oversized-graphic-tee",
    name: "OVERSIZED GRAPHIC TEE",
    category: "Streetwear",
    description:
      "Drop-shoulder cotton tee with DTG / DTF printing for detailed artwork.",
    image: "/images/products/graphic-tee.jpg",
  },
  {
    id: "goalkeeper-gloves",
    name: "PRO GOALKEEPER GLOVES",
    category: "Sports Gloves",
    description:
      "Latex palm with negative cut and custom-branded backhand.",
    image: "/images/products/goalkeeper-gloves.jpg",
  },
  {
    id: "match-football",
    name: "MATCH FOOTBALL",
    category: "Sports Goods",
    description:
      "Thermo-bonded match ball, size 5, custom printed with your club crest.",
    image: "/images/products/match-football.jpg",
  },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /**
   * The catalogue renders as: loading skeleton -> live DB rows once loaded
   * (single render, no fixture swap). The on-platform fixtures are used
   * ONLY when the database has no rows / is unreachable, so the storefront
   * never flashes demo data before the real catalogue arrives.
   */
  const [products, setProducts] = useState<Product[] | null>(null);
  /** Live category list powering the inline pills (null = DB unavailable). */
  const [liveCategories, setLiveCategories] = useState<string[] | null>(null);
  // Category pills shown inline on the filter bar — "All" + the first two
  // categories from the Manage Categories table, falling back to the original
  // hardcoded pair when the DB read fails (same safety net as the admin view).
  const displayedCategories = liveCategories
    ? ["All", ...liveCategories.slice(0, 2)]
    : ["All", "Team Uniforms", "Activewear"];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Load the catalogue once. If the products table has rows those become the
  // grid; if it is empty (or the read fails) the shopper silently sees the
  // original fixture catalogue. Either way it resolves in ONE render — the
  // fixtures are never shown first and then swapped out.
  useEffect(() => {
    let cancelled = false;
    fetchProducts().then(({ products: dbProducts, failed }) => {
      if (cancelled) return;
      // Deep links such as /shop?category=Activewear preselect a category.
      const fromUrl = new URLSearchParams(window.location.search).get("category");
      if (fromUrl) setSelectedCategory(fromUrl);
      if (failed || dbProducts.length === 0) {
        setProducts(FIXTURE_CATALOGUE);
        return;
      }
      setProducts(
        dbProducts.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          badge: p.badge ?? undefined,
          description: p.description ?? "",
          image: p.image,
        })),
      );
    });
    // Pills mirror the admin's Manage Categories table so renames and deletes
    // flow straight to the storefront filter bar.
    fetchCategories().then(({ categories, failed }) => {
      if (cancelled || failed) return;
      setLiveCategories(categories);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Every category not shown inline rides in the More Categories dropdown —
  // the union of the live DB categories (covers just-added labels that don't
  // have products yet) and every category currently on a product row.
  const remainingCategories = [
    ...new Set([...(liveCategories ?? []), ...(products ?? []).map((product) => product.category)]),
  ].filter((category) => !displayedCategories.includes(category));

  const isRemainingCategorySelected = remainingCategories.includes(selectedCategory);

  const filteredProducts = useMemo(() => {
    return (products ?? []).filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, products]);

  const getWhatsAppLink = (product: Product) => {
    const text = `Hello ${BRAND.name}, I am interested in:\n\n• Product: ${product.name}\n• Category: ${product.category}\n\nPlease share MOQ, pricing and customisation options.`;
    return whatsappLink(text);
  };

  const b2bWhatsAppUrl = whatsappLink(
    `Hello ${BRAND.name}, I would like a quotation for a bulk / private label order.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E6] text-[#1F1A16]">
      {/* Header with activePath set to shop */}
      <Header activePath="/shop" />

      <main className="flex-1 w-full px-6 sm:px-8 md:px-[48px] py-12 sm:py-16 overflow-x-clip">
        {/* NOTE: this page deliberately does NOT wrap everything in one
            <SectionReveal>. A single [data-reveal] wrapper this tall can never
            reach the 15% IntersectionObserver threshold on mobile (tall
            single-column grid), which left the whole page permanently hidden.
            Each block below reveals independently instead. */}
        {/* What We Manufacture — expanding image panels. Full-bleed band with
            two measuring tapes: the top one runs left to right, the bottom one
            right to left, each wrapping round to its starting edge. */}
        <div
          data-reveal
          className="relative overflow-hidden -mx-6 sm:-mx-8 md:-mx-[48px] -mt-12 sm:-mt-16 mb-16 sm:mb-24 px-6 sm:px-8 md:px-[48px] pt-16 sm:pt-20 pb-14 sm:pb-16"
        >
          <ShopTapeRunner direction="ltr" className="top-2" />
          <div className="relative z-10">
            <ManufactureAccordion />
          </div>
          <ShopTapeRunner direction="rtl" className="bottom-1" />
        </div>

        {/* Page Title */}
        <div
          data-reveal
          className="text-center mb-10 sm:mb-12">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-[#1F1A16]">
              Our Collection
            </h1>
            <div className="w-14 sm:w-16 h-[2.5px] bg-[#9A3F22] mx-auto mt-3.5 shadow-[0_0_10px_rgba(154,63,34,0.5)]" />
          </div>

          {/* Filter Pills Enclosure & Search Bar Container (Categories on Left, Search Bar on Right) */}
          <div data-reveal className="no-scrollbar flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 lg:gap-8 mb-10 sm:mb-14 w-full max-w-full relative z-30">
            {/* Category Filter Row — desktop: chips + More Categories on one line; narrow screens: chips on top line, More Categories wraps to its own dedicated line below (flex-wrap), search stays full-width beneath */}
            <div className="no-scrollbar w-full lg:w-auto flex flex-wrap lg:flex-nowrap items-center gap-2 relative z-30 min-w-0 max-w-full">
              {/* Scrollable chips track — overflow-x: auto, white-space: nowrap, scrollbar completely hidden */}
              <div className="no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex items-center flex-nowrap gap-2 overflow-x-auto min-w-0 flex-1 lg:flex-none py-0.5">
                {/* 3 Displayed Category Pills — individually bordered so no outer capsule border can break or clip */}
                {displayedCategories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        setDropdownOpen(false);
                      }}
                      className={`flex-shrink-0 whitespace-nowrap px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border border-transparent bg-[#9A3F22] text-[#FCF9F3] font-semibold shadow-[0_0_14px_rgba(154,63,34,0.35)]"
                          : "border border-[#C9B79C]/45 bg-[#FCF9F3]/70 text-[#1F1A16] hover:border-[#9A3F22] hover:text-[#9A3F22]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

                {/* More Categories Dropdown Button — wraps onto its own dedicated line on narrow screens (w-full), inline beside chips on desktop (lg:w-auto); kept OUTSIDE the overflow track so the dropdown is never clipped */}
                <div className="w-full lg:w-auto flex-shrink-0 relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex-shrink-0 whitespace-nowrap flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                      isRemainingCategorySelected
                        ? "border border-transparent bg-[#9A3F22] text-[#FCF9F3] font-semibold shadow-[0_0_14px_rgba(154,63,34,0.35)]"
                        : "border border-[#C9B79C]/45 bg-[#FCF9F3]/70 text-[#1F1A16] hover:border-[#9A3F22] hover:text-[#9A3F22]"
                    }`}
                  >
                    <span>
                      {isRemainingCategorySelected ? selectedCategory : "More Categories"}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu of Remaining Categories with Fluid Animation — anchored right so it never overflows the viewport; scrollable list with fully hidden scrollbar */}
                  {dropdownOpen && (
                    <div className="animate-union-dropdown no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden absolute right-0 left-auto top-full mt-2.5 w-56 sm:w-60 max-w-[calc(100vw-3rem)] rounded-2xl border border-[#C9B79C]/60 bg-[#FCF9F3] py-2 px-1.5 shadow-[0_20px_50px_rgba(60,40,25,0.10),0_0_20px_rgba(154,63,34,0.12)] z-50 backdrop-blur-md">
                      <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#C9B79C]/25 mb-1">
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#9A3F22]">
                          More Categories
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.1em] text-[#1F1A16]/40 font-mono">
                          {remainingCategories.length} Items
                        </span>
                      </div>
                      <div className="no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0 space-y-1 max-h-72 overflow-y-auto overscroll-contain">
                        {remainingCategories.map((category, idx) => {
                          const isSelected = selectedCategory === category;
                          return (
                            <button
                              key={category}
                              type="button"
                              style={{ animationDelay: `${idx * 60 + 30}ms` }}
                              onClick={() => {
                                setSelectedCategory(category);
                                setDropdownOpen(false);
                              }}
                              className={`animate-union-item w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-[13px] text-left transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "text-[#9A3F22] bg-[#EADFCC] font-semibold border border-[#9A3F22]/40 shadow-[0_0_12px_rgba(154,63,34,0.2)]"
                                  : "text-[#1F1A16]/85 hover:text-[#9A3F22] hover:bg-[#EADFCC] hover:translate-x-1"
                              }`}
                            >
                              <span className="tracking-wide">{category}</span>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-[#9A3F22]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
            </div>

            {/* Matching Search Capsule (Right side on wide screens, centered on its own row below the categories on tablets/mobile) */}
            <div className="w-full lg:flex-1 flex justify-start md:justify-center lg:justify-end min-w-0">
              <div className="relative flex items-center rounded-full border border-[#C9B79C]/55 bg-[#FCF9F3] px-4 sm:px-5 py-2 sm:py-2.5 shadow-[0_4px_25px_rgba(60,40,25,0.10)] w-full max-w-full md:min-w-[240px] md:max-w-sm">
                <Search className="w-4 h-4 text-[#9A3F22] flex-shrink-0 mr-2.5" />
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full min-w-0 bg-transparent text-xs sm:text-[13px] text-[#1F1A16] placeholder-[#1F1A16]/40 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-[#1F1A16]/50 hover:text-[#9A3F22] text-xs px-1 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>


          {/* Product Grid (3 Columns) — skeleton placeholders while the catalogue loads,
              so nothing is ever displayed first and swapped out mid-view */}
          {products === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" aria-label="Loading collection">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="animate-pulse border border-[#C9B79C]/25 bg-[#FCF9F3] overflow-hidden"
                >
                  <div className="aspect-[4/5] sm:aspect-square md:aspect-[3/4] lg:aspect-[4/5] md:max-h-[420px] lg:max-h-[380px] w-full bg-[#EADFCC]/80" />
                  <div className="p-6 lg:p-5 flex flex-col items-center gap-4">
                    <div className="h-4 w-3/4 rounded bg-[#DDD0B9]" />
                    <div className="h-3 w-full rounded bg-[#EADFCC]" />
                    <div className="h-3 w-5/6 rounded bg-[#EADFCC]" />
                    <div className="h-10 w-full rounded mt-2 bg-[#DDD0B9]/70" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-[#1F1A16]/60 text-sm">
              No products found in this category. Try adjusting your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  data-reveal
                  className="group flex flex-col justify-between rounded-[22px] border border-[#C9B79C]/60 bg-[#FCF9F3] overflow-hidden transition-all duration-300 hover:border-[#9A3F22]/80 hover:shadow-[0_12px_35px_rgba(60,40,25,0.10)]"
                >
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[4/5] sm:aspect-square md:aspect-[3/4] lg:aspect-[4/5] md:max-h-[420px] lg:max-h-[380px] w-full overflow-hidden bg-[#EADFCC]">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BrandCrest size={64} className="h-16 w-16 object-contain opacity-50" />
                      </div>
                    )}

                    {/* Top-Left Badge */}
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 bg-[#9A3F22] text-[#FCF9F3] text-[10px] font-bold uppercase tracking-[0.2em] shadow-md">
                          {product.badge}
                        </span>
                      </div>
                    )}

                    {/* Dark gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FCF9F3] via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Product Details & Action */}
                  <div className="p-6 lg:p-5 flex flex-col items-center text-center flex-1 justify-between">
                    <div>
                      <h3 className="font-serif text-base sm:text-lg font-bold uppercase tracking-[0.12em] text-[#1F1A16] group-hover:text-[#9A3F22] transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13px] text-[#1F1A16]/70 font-light italic leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* WhatsApp CTA Button */}
                    <div className="w-full mt-6 lg:mt-5">
                      <a
                        href={getWhatsAppLink(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-union w-full py-3.5 bg-gradient-to-r from-[#9A3F22] to-[#9A3F22] text-[#FCF9F3] font-bold text-xs uppercase tracking-[0.22em] shadow-[0_6px_20px_rgba(154,63,34,0.3)] hover:brightness-105 flex items-center justify-center gap-2"
                      >
                        <span>Shop</span>
                        <svg
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.54 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.36-.77-1.86c-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bulk Orders & B2B Partnerships Banner */}
          <div
            data-reveal
            className="relative overflow-hidden rounded-2xl md:rounded-[22px] border border-[#C9B79C]/35 bg-[#F6F0E6] px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14 lg:px-14 lg:py-14 mt-16 sm:mt-24 shadow-[0_20px_50px_rgba(60,40,25,0.10)]"
          >
            {/* Background Image & Gradient */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/placeholders/cta-bg.svg"
                alt="Bulk orders and custom sportswear manufacturing"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center select-none"
              />
              <div className="absolute inset-0 bg-[#F6F0E6]/70 backdrop-blur-[0.5px]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#F6F0E6]/95 via-[#F6F0E6]/75 to-[#F6F0E6]/60" />
            </div>

            {/* Banner Content Grid */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
              {/* Left Column: Headline, Copy & WhatsApp CTA */}
              <div className="lg:col-span-8 flex flex-col items-start text-left">
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-normal uppercase tracking-[0.08em] sm:tracking-[0.1em] text-[#1F1A16] leading-tight sm:leading-snug">
                  Bulk Orders & B2B <br />
                  Partnerships
                </h2>

                <p className="max-w-xl text-xs sm:text-[13px] md:text-sm text-[#5A5048] leading-relaxed font-light mt-3 sm:mt-4">
                  Kitting out a league, launching an activewear label or stocking
                  your store? We offer wholesale pricing, free mockups and full
                  private-label branding.
                </p>

                <div className="mt-6 sm:mt-8">
                  <a
                    href={b2bWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg sm:rounded-xl bg-[#25D366] text-white font-bold text-xs sm:text-[13px] uppercase tracking-wide shadow-[0_6px_22px_rgba(37,211,102,0.32)] hover:bg-[#20ba59] hover:shadow-[0_8px_28px_rgba(37,211,102,0.48)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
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

              {/* Right Column: Statistics with Vertical Gold Accent Bar */}
              <div className="lg:col-span-4 flex items-center lg:justify-end pt-6 lg:pt-0 border-t border-[#C9B79C]/30 lg:border-t-0">
                <div className="flex items-center gap-5 sm:gap-6">
                  {/* Slender Vertical Gold Divider Line */}
                  <div className="w-[1.5px] h-[105px] sm:h-[120px] bg-gradient-to-b from-[#9A3F22]/30 via-[#9A3F22] to-[#9A3F22]/30 flex-shrink-0" />

                  {/* Two Left-Aligned Stats */}
                  <div className="flex flex-col justify-between py-0.5 space-y-5 sm:space-y-6 text-left">
                    <div>
                      <div className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#9A3F22] leading-none">
                        25+
                      </div>
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5A5048] font-medium mt-1.5">
                        Pieces MOQ
                      </div>
                    </div>

                    <div>
                      <div className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#9A3F22] leading-none">
                        6
                      </div>
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5A5048] font-medium mt-1.5">
                        Decoration Methods
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </main>

      {/* Footer */}
      <Footer />
      <RevealObserver />
    </div>
  );
}
