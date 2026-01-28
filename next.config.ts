import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // Enable standalone output for optimized deployment
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // Ensure pnpm virtual store dependencies are traced correctly
  outputFileTracingIncludes: {
    "/**/*": ["./node_modules/**/*.pnpm/**/*"],
  },
};

export default nextConfig;
