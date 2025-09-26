import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    }
      // appDir: true,
    },
    images: {
      domains: [],
    },
    webpack: (config) => {
      return config;
    },
    // Configuración para alias (opcional, ya está en tsconfig)
  };

  export default nextConfig;
