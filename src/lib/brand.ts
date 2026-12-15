/**
 * Union Era Enterprises — single source of truth for brand identity.
 *
 * ⚠️ PLACEHOLDER DATA: phone, WhatsApp, email, address and social links below
 * are dummy values. Replace them with the real company details before launch.
 */
export const BRAND = {
  name: "Union Era Enterprises",
  shortName: "Union Era",
  wordmarkTop: "UNION ERA",
  wordmarkBottom: "ENTERPRISES",
  tagline: "Crafting Quality Sportswear for Your Brand",
  description:
    "Sialkot-based manufacturer and exporter of custom sportswear, team uniforms, fitness apparel and streetwear for clubs, brands and wholesalers worldwide.",

  // --- Contact (dummy) ---
  address: "Plot 00, Small Industrial Estate, Sialkot, Punjab, Pakistan",
  phoneDisplay: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  whatsappNumber: "923000000000",
  email: "info@unioneraenterprises.com",

  // --- Social (dummy) ---
  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

/** Build a wa.me link with a prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BRAND.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
