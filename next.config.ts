import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized:true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/upload/**",
      },
      {
        protocol: "https",
        hostname: "techsoftwebsolutions.com",
        pathname: "/techsoft/demo/opal/public/upload/**",
      },
      {
        protocol: "https",
        hostname: "admin.opallandscaping.com",
        pathname: "/upload/**",
      },
      {
        protocol: "https",
        hostname: "opallandscaping.com",
        pathname: "/upload/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
