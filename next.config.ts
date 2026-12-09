import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // AVIF dipakai lebih dulu (30-50% lebih kecil dari WebP), fallback WebP.
    formats: ["image/avif", "image/webp"],
    // SVG dipakai untuk doodle dekoratif. Batasi juga CSP-nya agar aman.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
    // Vercel/Cloudflare menyimpan hasil optimasi selama setahun.
    minimumCacheTTL: 31536000,
    // Batasi varian ukuran agar kuota transformasi gambar tidak membengkak.
    deviceSizes: [420, 640, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 192, 256, 320, 384],
    // Beberapa gambar (hero, galeri) memakai quality 70; daftarkan agar Next.js
    // tidak memperingatkan dan transformasinya tidak ditolak.
    qualities: [70, 75, 90]
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      }
    ];
  }
};

export default nextConfig;
