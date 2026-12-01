import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";
export default function manifest(): MetadataRoute.Manifest {
  return { name: brand.name, short_name: brand.name, description: brand.description, start_url: "/", display: "standalone", background_color: "#17110d", theme_color: "#17110d", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
