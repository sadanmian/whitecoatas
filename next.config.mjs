/** @type {import('next').NextConfig} */
const nextConfig = {
  // AVIF first (usually the smallest), WebP for browsers without it.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
