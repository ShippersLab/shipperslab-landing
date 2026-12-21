import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const retiredPages = {
  "/blog/como-organizar-una-empresa-de-eventos": "/casos/eventops",
  "/blog/como-pagarle-al-personal-de-eventos": "/casos/eventops",
  "/blog/como-migrar-de-woocommerce-a-tiendanube": "/integraciones",
  "/integraciones/tiendanube": "/integraciones",
  "/sistemas-de-gestion/pedidos": "/articulos/sistema-de-gestion-de-pedidos",
  "/como-trabajamos": "/nosotros",
  "/empecemos": "/",
};

function localizedDestination(prefix: string, destination: string) {
  if (destination === "/") return prefix || "/";
  return `${prefix}${destination}`;
}

const legacyRedirects = ["", "/en"].flatMap((prefix) => [
  ...Object.entries(retiredPages).map(([source, destination]) => ({
    source: `${prefix}${source}`,
    destination: localizedDestination(prefix, destination),
    permanent: true,
  })),
  { source: `${prefix}/blog`, destination: `${prefix}/articulos`, permanent: true },
  { source: `${prefix}/blog/:slug`, destination: `${prefix}/articulos/:slug`, permanent: true },
]);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 90, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920, 2560],
    imageSizes: [64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ["@hugeicons/core-free-icons"],
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      ...legacyRedirects,
      { source: "/llms-full.txt", destination: "/llms.txt", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
