import type { NextConfig } from "next";

// Production deploys under /gru; local `next dev` serves at /
const basePath = process.env.NODE_ENV === "production" ? "/gru" : "";

const HEALTH_PLAN_ORIGIN = "https://health-plan-puce.vercel.app";

const nextConfig: NextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    // Safari refuses optimized images served as Content-Disposition: attachment.
    contentDispositionType: "inline",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // public/monkey.html (standalone page) at /gru/monkey
  async rewrites() {
    return [
      { source: "/monkey", destination: "/monkey.html" },
      // kanerowe.net/health-plan is a separate, password-protected project.
      ...["/health-plan", "/health-plan/:path*"].map((source) => ({
        source,
        destination: `${HEALTH_PLAN_ORIGIN}${source}`,
        basePath: false as const,
      })),
    ];
  },
  // Short link: kanerowe.net/monkey -> kanerowe.net/gru/monkey
  async redirects() {
    return basePath
      ? [
          {
            source: "/monkey",
            destination: `${basePath}/monkey`,
            basePath: false as const,
            permanent: false,
          },
        ]
      : [];
  },
  // No apex redirect: kanerowe.net/ will later be the main site.
  // This app only owns /gru via basePath in production.
};

export default nextConfig;
