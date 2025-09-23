import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // appDir: true,
  },
  images: {
    domains: [],
  },
  // Configuración para alias (opcional, ya está en tsconfig)
};

export default nextConfig;
