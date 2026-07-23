import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VIP Chic — L'élégance à chaque détail",
  description:
    "VIP Chic — Boutique de sacs à main de luxe en Algérie. Paiement à la livraison dans toutes les wilayas. Sacs élégants, livraison rapide, qualité premium.",
  keywords: [
    "VIP Chic",
    "sacs à main",
    "sacs luxe Algérie",
    "maroquinerie",
    "paiement à la livraison",
    "sacs bandoulière",
    "sacs de soirée",
  ],
  authors: [{ name: "VIP Chic" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "VIP Chic — L'élégance à chaque détail",
    description:
      "Découvrez notre collection de sacs à main de luxe. Paiement à la livraison partout en Algérie.",
    siteName: "VIP Chic",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${cormorant.variable} ${jost.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
