import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    const to = (source: string, destination: string) => ({
      source,
      destination,
      statusCode: 301 as const,
    });

    return [
      // електрик, сантехнік, меблі: підсторінки ведуть на головну сторінку послуги
      to("/kamianske/electryk/:path+", "/kamianske/electryk"),
      to("/kamianske/santehnik/:path+", "/kamianske/santehnik"),
      to("/services/electryk", "/kamianske/electryk"),
      to("/services/santehnik", "/kamianske/santehnik"),
      to("/services/zbirka-mebliv", "/kamianske/zbirka-mebliv"),

      // загальні сторінки старого сайту ведуть на головну
      to("/kamianske", "/"),
      to("/kamianske/handyman", "/"),
      to("/services", "/"),
      to("/order", "/"),
    ];
  },
};

export default nextConfig;