import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // If you use Prismic images, you can leave this as-is.
    // Add remotePatterns if you store images elsewhere.
    remotePatterns: [
      { protocol: "https", hostname: "images.prismic.io" },
      { protocol: "https", hostname: "prismic-io.s3.amazonaws.com" },
    ],
  },
};

export default nextConfig;
