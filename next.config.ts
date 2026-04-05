import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'unavatar.io',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3002/:path*',
      },
      {
        source: '/socket.io/:path*',
        destination: 'http://localhost:3002/socket.io/:path*',
      },
    ];
  },
};

export default nextConfig;
