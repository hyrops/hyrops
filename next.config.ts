import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "ais-dev-g735m267eqpy2v64dgwxwt-53923245042.asia-southeast1.run.app",
  ],
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/business", destination: "/website-development", permanent: true },
      { source: "/events", destination: "/event-websites", permanent: true },
      { source: "/technology", destination: "/crm-software", permanent: true },
      { source: "/technology-solutions", destination: "/crm-software", permanent: true },
      { source: "/web-development", destination: "/website-development", permanent: true },
      { source: "/ecommerce", destination: "/website-development", permanent: true },
      { source: "/mobile-apps", destination: "/app-development", permanent: true },
      { source: "/seo", destination: "/services/seo-services", permanent: true },
      { source: "/crm", destination: "/crm-software", permanent: true },
      { source: "/erp", destination: "/crm-software", permanent: true },
      { source: "/whatsapp-automation", destination: "/services/whatsapp-automation", permanent: true },
      { source: "/telegram-bots", destination: "/services/telegram-bot-development", permanent: true },
      { source: "/services/cloud", destination: "/crm-software", permanent: true },
      { source: "/services/cloud-solutions", destination: "/crm-software", permanent: true },
      { source: "/services/devops", destination: "/crm-software", permanent: true },
      { source: "/services/devops-services", destination: "/crm-software", permanent: true },
      { source: "/services/automation", destination: "/services/business-automation", permanent: true },
      { source: "/services/seo", destination: "/services/seo-services", permanent: true },
      { source: "/services/web-development", destination: "/website-development", permanent: true },
      { source: "/services/mobile-apps", destination: "/app-development", permanent: true },
    ];
  },
};

export default nextConfig;
