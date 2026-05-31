import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Termux Android belum mendukung Turbopack native binding.
  // Dev/build sudah dipaksa pakai Webpack dari package.json.
};

export default nextConfig;
