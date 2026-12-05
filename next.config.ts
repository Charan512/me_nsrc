import type { NextConfig } from "next";

const siteKey = process.env.TOPRANK_SITE_API_KEY;

const nextConfig: NextConfig = {
  async rewrites() {
    if (!siteKey) return [];
    const target = `https://api.toprankagent.com/public/blogs/${siteKey}`;
    return [
      {
        source: "/blog",
        destination: target,
      },
      {
        source: "/blog/:path*",
        destination: `${target}/:path*`,
      },
    ];
  },
};

export default nextConfig;
