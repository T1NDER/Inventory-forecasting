import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Отключаем Turbopack из-за проблем с кириллицей в пути
  webpack: (config) => {
    return config;
  },
};

export default nextConfig;
