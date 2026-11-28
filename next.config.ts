import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  rewrites: () => {
    return {
      beforeFiles: [
        {
          source: "/src/analytics/gtm.js",
          destination: "https://www.googletagmanager.com/gtm.js?id=GTM-WRDJJLDN",
        },
      ],
      afterFiles: [
        {
          source: "/src/analytics/gtm.js",
          destination: "https://www.googletagmanager.com/gtm.js?id=GTM-WRDJJLDN",
        },
      ],
    };
  },
};

export default nextConfig;
