import bundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

const inmutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["motion"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      // Archivos de /public con versión en el nombre: si cambian, cambia el nombre
      { source: "/fonts/:path*", headers: inmutable },
      { source: "/grano-v1.png", headers: inmutable },
      { source: "/textura-gastado-v2.png", headers: inmutable },
    ];
  },
};

// El analizador es de webpack: ANALYZE=true npx next build --webpack
export default process.env.ANALYZE === "true" ? bundleAnalyzer({ enabled: true, openAnalyzer: false })(nextConfig) : nextConfig;
