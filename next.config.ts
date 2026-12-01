import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El motor lee data/*.csv con fs en tiempo de ejecución: se incluyen en el trazado para Vercel (D-014).
  outputFileTracingIncludes: {
    "/*": ["./data/**/*"],
  },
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
};

export default nextConfig;
