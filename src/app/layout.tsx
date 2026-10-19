import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Onest } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

// The design system's face is Creato Display; its files aren't supplied yet,
// so Onest (the system's named stand-in) renders until they are.
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Asian Building Materials — Building materials trading in Qatar",
  description:
    "Asian Building Materials imports, stocks and supplies genuine construction, finishing and MEP materials — wholesale to the trade, retail to everyone, delivered across Qatar.",
  openGraph: {
    title: "Asian Building Materials Co. W.L.L",
    description: "Build with what Qatar trusts. Building materials trading · Doha, Qatar.",
    type: "website",
    locale: "en_QA",
    images: ["/images/hero-hero1.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#231f20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${plexArabic.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
