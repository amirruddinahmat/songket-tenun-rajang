import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BagProvider } from "@/context/BagContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Songket Tenun Rajang | Handwoven Sarawak songket", template: "%s | Songket Tenun Rajang" },
  description:
    "Heirloom Melanau-Sarawak songket, handwoven in Kampung Kuala Rajang, Belawai, Tanjung Manis since 1991. Sampin, kain sarung, selendang and bridal sets.",
};

export const viewport: Viewport = { themeColor: "#1F2D2A" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-MY" className={`${cormorant.variable} ${jakarta.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only z-50 bg-silk px-4 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <SmoothScroll />
        <BagProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}
