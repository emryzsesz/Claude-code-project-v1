import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The standalone portfolio page was retired; each service page now
      // carries its own portfolio section.
      { source: "/portfolio", destination: "/services/web-design", permanent: true },
    ];
  },
};

export default nextConfig;
