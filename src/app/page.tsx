import Carta from "@/components/Carta";
import { CartProvider } from "@/components/CartProvider";
import ComandaLazy from "@/components/ComandaLazy";
import Hambrometro from "@/components/Hambrometro";
import Header, { ComandaButton } from "@/components/Header";
import Hero from "@/components/Hero";
import MotionProvider from "@/components/MotionProvider";
import Sedes from "@/components/Sedes";
import Splash from "@/components/Splash";
import { brand, sedes } from "@/lib/config";
import { arepas } from "@/lib/menu";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: brand.name,
  description: brand.description,
  url: brand.siteUrl,
  servesCuisine: ["Colombiana", "Arepas", "Comida rápida"],
  priceRange: "$",
  department: sedes.map((s) => ({
    "@type": "Restaurant",
    name: `${brand.name} ${s.name}`,
    address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: brand.city, addressCountry: "CO" },
    telephone: `+${s.whatsapp}`,
  })),
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: {
      "@type": "MenuSection",
      name: "Arepas rellenas",
      hasMenuItem: arepas.map((a) => ({
        "@type": "MenuItem",
        name: a.name,
        description: a.desc,
        offers: { "@type": "Offer", price: a.price, priceCurrency: "COP" },
      })),
    },
  },
};

export default function Home() {
  return (
    <MotionProvider>
      <CartProvider>
        <Splash />
          <a href="#carta" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-mostaza focus:px-4 focus:py-2 focus:text-asfalto">
            Saltar a la carta
          </a>
          <Header />
          <main>
            <Hero />
            <Carta />
            <Hambrometro />
            <Sedes />
          </main>
          <ComandaButton floating />
          <ComandaLazy />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </CartProvider>
    </MotionProvider>
  );
}
