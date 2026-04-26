import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

const interTight = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = "https://arocant.mx";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arocant — Decants de Perfumes Premium en Tuxtla Gutiérrez",
    template: "%s · Arocant",
  },
  description:
    "Descubre fragancias originales de Dior, Chanel, YSL y más en formato decant. Entrega personal en centros comerciales de Tuxtla Gutiérrez. Pago en efectivo o transferencia.",
  keywords: [
    "decants Tuxtla",
    "perfumes Tuxtla Gutiérrez",
    "fragancias originales Chiapas",
    "decants Dior",
    "decants Chanel",
    "decants YSL",
    "Arocant",
    "decants Chiapas",
    "perfumes a domicilio Tuxtla",
  ],
  authors: [{ name: "Arocant" }],
  creator: "Arocant",
  publisher: "Arocant",
  alternates: { canonical: siteUrl },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Arocant — Decants Premium en Tuxtla Gutiérrez",
    description:
      "Fragancias originales en formato decant. Entrega en centros comerciales de Tuxtla Gutiérrez.",
    url: siteUrl,
    siteName: "Arocant",
    type: "website",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arocant — Decants Premium",
    description: "Fragancias originales en decants. Entrega en Tuxtla Gutiérrez.",
  },
  other: {
    "geo.region": "MX-CHP",
    "geo.placename": "Tuxtla Gutiérrez",
    "geo.position": "16.7569;-93.1292",
    ICBM: "16.7569, -93.1292",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${interTight.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-arc-black text-arc-cream font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
