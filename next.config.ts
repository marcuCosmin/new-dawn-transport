import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "standalone",
  // Lets phones on the home network use `next dev` through this PC's LAN address
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
