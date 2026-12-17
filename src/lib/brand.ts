/**
 * Union Era Enterprises — single source of truth for brand identity.
 *
 * ⚠️ PLACEHOLDER DATA: the address below is still a dummy value. Replace it
 * with the real company address before launch.
 */
export const BRAND = {
  name: "Union Era Enterprises",
  shortName: "Union Era",
  wordmarkTop: "UNION ERA",
  wordmarkBottom: "ENTERPRISES",
  tagline: "Crafting Quality Sportswear for Your Brand",
  description:
    "Sialkot-based manufacturer and exporter of custom sportswear, team uniforms, fitness apparel and streetwear for clubs, brands and wholesalers worldwide.",

  // --- Contact ---
  // TODO: dummy address
  address: "Plot 00, Small Industrial Estate, Sialkot, Punjab, Pakistan",
  phoneDisplay: "+92 324 6240224",
  phoneHref: "tel:+923246240224",
  whatsappNumber: "923246240224",
  email: "info@unioneraenterprises.com",

  // --- Social ---
  social: {
    facebook: "https://www.facebook.com/share/1AHN1z3ZUx/",
    instagram: "https://www.instagram.com/unioneraenterprises",
  },
} as const;

/** Build a wa.me link with a prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BRAND.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
