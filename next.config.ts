import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: "/servicios/seo-tecnico",
        destination: "/proyectos/snowy/seo",
        permanent: true,
      },
      {
        source: "/en/services/technical-seo",
        destination: "/en/projects/snowy/seo",
        permanent: true,
      },
    ];
  },
  outputFileTracingExcludes: {
    "**/*": [
      "./node_modules/sharp/**",
      "./node_modules/@img/**",
      "./node_modules/.pnpm/**/sharp/**",
      "./node_modules/.pnpm/**/@img/**",
    ],
  },
};

export default nextConfig;
