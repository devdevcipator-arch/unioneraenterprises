import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader, Martian_Mono } from "next/font/google";
import "./globals.css";
import RevealObserver from "@/components/RevealObserver";
import { BRAND } from "@/lib/brand";

// Kilnhouse type system.
// Grotesque: headings, wordmark and body copy.
const grotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Serif italic: accent words inside headings and quotes.
const accent = Newsreader({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

// Mono: eyebrow labels, navigation, buttons and chips.
const label = Martian_Mono({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} | Custom Sportswear Manufacturer`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${grotesque.variable} ${accent.variable} ${label.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F0E6] text-[#1F1A16]">
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}

