import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shop is hidden for now (no products yet). Its pages are kept in app/shop.
  // To bring it back later, delete this redirects() block and add the links again.
  async redirects() {
    return [
      { source: "/shop", destination: "/", permanent: false },
      { source: "/shop/:slug*", destination: "/", permanent: false },
      // The free community/forum is hidden too (discussions will live inside the paid community later).
      { source: "/community", destination: "/", permanent: false },
      { source: "/community/:slug*", destination: "/", permanent: false },
      { source: "/login", destination: "/", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
