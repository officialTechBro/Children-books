import type { NextConfig } from "next";

const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

const nextConfig: NextConfig = {
  cacheComponents: true,
  compress: true,
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return process.env.NODE_ENV === "production"
      ? [{ source: "/dev/components", destination: "/404", permanent: false }]
      : [];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 14_400,
    remotePatterns: cloudinaryCloudName
      ? [
          {
            protocol: "https",
            hostname: "res.cloudinary.com",
            pathname: `/${cloudinaryCloudName}/**`,
          },
        ]
      : [],
  },
};

export default nextConfig;
