import type { Metadata } from "next";
import { Playfair_Display, Mulish, Amiri } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

// Font Awesome renders its own inline SVG; disable auto-CSS injection since
// we import the stylesheet ourselves above (prevents icon flash on load).
config.autoAddCss = false;

// Elegant serif for headings (matches the logo's classical serif).
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

// Clean, readable humanist sans for body & UI.
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

// Authentic Arabic naskh for the markaz's Arabic name.
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Markaz Imam Ibn e Qayyim Al Jawziyyah | Islamic Institute, Hyderabad",
  description:
    "A deeni dars gaah for the teachings of the Quran, Sunnah and the Manhaj of the Salaf — Nazirah & Hifz, Aalimiyat for girls, and weekly Duroos. Samatha Colony, Tolichowki, Hyderabad.",
  keywords: [
    "Markaz Imam Ibn e Qayyim",
    "Islamic Institute Hyderabad",
    "Hifz Quran",
    "Nazirah",
    "Aalimiyat",
    "Madrasa Tolichowki",
    "Salafi education",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${mulish.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
