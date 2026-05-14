import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Raiz do pacote `web/` — evita aviso Turbopack por `package-lock.json` fora desta pasta.
   * `npm run build` / `next dev` executados em `web/` usam `process.cwd()` === este pacote.
   */
  turbopack: {
    root: process.cwd(),
  },
  /** Modo dev com Webpack: menos picos de CPU/RAM que Turbopack em alguns Macs (ver `scripts/dev.mjs`). */
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        aggregateTimeout: 400,
        ignored: ["**/node_modules/**", "**/.git/**", "**/.next/**"],
      };
    }
    return config;
  },
};

export default nextConfig;
