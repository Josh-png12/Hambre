import type { Metadata, Viewport } from "next";
// Bowlby One se declara en globals.css (URL fija para poder precargarla)
import "@fontsource/bangers/latin-400.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./globals.css";
import { brand } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: `${brand.name} | Arepas rellenas en ${brand.city}`, template: `%s | ${brand.name}` },
  description: brand.description,
  keywords: ["arepas rellenas", `arepas ${brand.city}`, "comida rápida", "arepa de cerdo", "arepa de pollo", "arepa de chivo", "Hambre arepas"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_CO", siteName: brand.name, title: `${brand.name}: arepas rellenas`, description: brand.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#17110d", width: "device-width", initialScale: 1 };

// Corre antes de pintar: apaga el splash si ya se vio en la sesión o si se pidió menos movimiento
const splashScript = `(function(d){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("hambre:splash"))d.dataset.splash="off"}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/bowlby-one-latin-400-v5.woff2" crossOrigin="anonymous" />
        <noscript>
          <style>{"#splash{display:none}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
