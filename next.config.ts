import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The glossaries used to live at /words; Substack articles still link there.
  async redirects() {
    return [
      { source: "/words", destination: "/glossary", permanent: true },
      { source: "/words/:slug", destination: "/glossary/:slug", permanent: true },
    ];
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
