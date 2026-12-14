import type { NextConfig } from "next";

// No GitHub Pages o site fica em kekslala.github.io/quimica-acessivel/,
// então o prefixo só é aplicado no build. No `npm run dev` o site abre
// direto em localhost:3000/.
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/quimica-acessivel" : "",
  // gera jogo/index.html em vez de jogo.html (mais confiável no GitHub Pages)
  trailingSlash: true,
  images: { unoptimized: true },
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
