import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    domains: ["rickandmortyapi.com"], // разрешаем внешние изображения
  },
};

export default nextConfig;
