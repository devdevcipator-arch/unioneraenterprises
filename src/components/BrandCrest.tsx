import Image from "next/image";

interface BrandCrestProps {
  /** Rendered size of the square mark, in pixels. */
  size?: number;
  /** Extra classes applied to the <img>. Use `w-full h-full` to fill a sized parent. */
  className?: string;
  alt?: string;
  /** Preload the asset (use for above-the-fold instances). */
  preload?: boolean;
}

/**
 * The Union Era Enterprises logo (distressed sewing-machine crest).
 *
 * Sourced from /public/brand/logo.png (dark ink, transparent). Keeping the mark in one place means
 * the header, footer, auth pages and admin can never drift apart.
 * A white copy for dark backgrounds lives at /public/brand/logo-white.png.
 */
export default function BrandCrest({
  size = 48,
  className = "",
  alt = "Union Era Enterprises logo",
  preload = false,
}: BrandCrestProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt={alt}
      width={size}
      height={size}
      preload={preload}
      unoptimized
      className={className}
    />
  );
}
