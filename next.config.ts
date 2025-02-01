import type { NextConfig } from "next";

const headersConfig = {
  security: [
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "same-origin" },
    {
      key: "Permissions-Policy",
      value:
        "accelerometer=(self), camera=(self), geolocation=(self), microphone=(self)",
    }, 
  ],
  mediaSecurity: [
    {
      key: "Cache-Control",
      value: "public, max-age=3600, must-revalidate",
    },
    {
      key: "Expires",
      value: new Date(Date.now() + 3600000).toUTCString(), // 1 hour from now
    },
  ],
  api: [
    { key: "Access-Control-Allow-Origin", value: "https://poderdelveneno.azscience.org" },
    { key: "Access-Control-Allow-Credentials", value: "true" },
    {
      key: "Access-Control-Allow-Methods",
      value: "GET, POST, PUT, DELETE, OPTIONS",
    },
    {
      key: "Access-Control-Allow-Headers",
      value: "Content-Type, Authorization",
    },
  ],
}

const nextConfig: NextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  async headers() {
    const isDev = process.env.NODE_ENV === "development";
    return [
      {
        source: "/(.*)",
        headers: isDev
          ? headersConfig.security
          : [...headersConfig.mediaSecurity, ...headersConfig.security],
      },
      {
        source: "/api/(.*)",
        headers: headersConfig.api,
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
