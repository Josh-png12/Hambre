import type { Metadata, Viewport } from "next";
import "@fontsource/bowlby-one";
import "@fontsource/bangers";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body>
        {/* Filtro de pintura gastada para el rótulo */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="gastado">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="ruido" />
            <feColorMatrix in="ruido" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  14 0 0 0 -9.4" result="huecos" />
            <feComposite in="SourceGraphic" in2="huecos" operator="out" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
