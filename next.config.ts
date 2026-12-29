import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/jump-start-battery.html",
        destination: "/jump-start",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
