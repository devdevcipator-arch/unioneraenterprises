/**
 * Shared product type + catalogue categories for the admin modals.
 *
 * `image` is the primary visual (the first entry of the product's uploaded
 * visuals); `sku` and `badge` are display-only fields already present in the
 * admin product table and shop cards, so they stay optional.
 */
export interface Product {
  id: string;
  name: string;
  category: string;
  description?: string;
  sku?: string | null;
  badge?: string | null;
  /** All visual URLs; `image` mirrors the first entry. */
  images?: string[];
  /** Convenience accessor — the primary visual. */
  image: string;
  /** Server timestamp; used only for the existing "Last 7 Days" stat. */
  created_at?: string;
}

/** Fallback category list for Union Era Enterprises. Only used when the
 *  live `categories` table cannot be read. */
export const CATEGORIES = [
  "Activewear",
  "Fitness Apparel",
  "Sports Gloves",
  "Sports Goods",
  "Streetwear",
  "Team Uniforms",
] as const;

/**
 * The seeded demo products were stored with vector placeholder paths that no
 * longer exist. Point them at the real product photos instead.
 */
const LEGACY_VISUALS: Record<string, string> = {
  "/images/placeholders/jersey.svg": "/images/products/football-kit.jpg",
  "/images/placeholders/cheer-uniform.svg": "/images/products/cheer-uniform.jpg",
  "/images/placeholders/track-jacket.svg": "/images/products/track-jacket.jpg",
  "/images/placeholders/shorts.svg": "/images/products/training-shorts.jpg",
  "/images/placeholders/compression.svg": "/images/products/compression-top.jpg",
  "/images/placeholders/hoodie.svg": "/images/products/fleece-hoodie.jpg",
  "/images/placeholders/goalkeeper-gloves.svg": "/images/products/goalkeeper-gloves.jpg",
  "/images/placeholders/match-ball.svg": "/images/products/match-football.jpg",
};

function upgradeLegacyVisual(src: string, sku?: string | null): string {
  // The oversized tee (UE-SW-002) reused the jersey placeholder.
  if (src === "/images/placeholders/jersey.svg" && sku === "UE-SW-002") {
    return "/images/products/graphic-tee.jpg";
  }
  return LEGACY_VISUALS[src] ?? src;
}

/** Map a `products` database row onto the shared Product shape. */
export function mapDbProduct(row: {
  id: string;
  name: string;
  category: string;
  description?: string | null;
  badge?: string | null;
  sku?: string | null;
  images?: string[] | null;
  created_at?: string | null;
}): Product {
  const images = (Array.isArray(row.images) ? row.images : []).map((src) =>
    upgradeLegacyVisual(src, row.sku),
  );
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description ?? "",
    sku: row.sku ?? null,
    badge: row.badge ?? null,
    images,
    image: images[0] ?? "",
    created_at: row.created_at ?? undefined,
  };
}
