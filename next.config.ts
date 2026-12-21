import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/business", destination: "/business-solutions", permanent: true },
      { source: "/events", destination: "/event-websites", permanent: true },
      { source: "/technology", destination: "/technology-solutions", permanent: true },
      { source: "/web-development", destination: "/services/website-development", permanent: true },
      { source: "/ecommerce", destination: "/services/ecommerce-development", permanent: true },
      { source: "/mobile-apps", destination: "/services/mobile-app-development", permanent: true },
      { source: "/digital-marketing", destination: "/services/digital-marketing", permanent: true },
      { source: "/seo", destination: "/services/seo-services", permanent: true },
      { source: "/crm", destination: "/services/crm-development", permanent: true },
      { source: "/erp", destination: "/services/erp-development", permanent: true },
      { source: "/whatsapp-automation", destination: "/services/whatsapp-automation", permanent: true },
      { source: "/telegram-bots", destination: "/services/telegram-bot-development", permanent: true },
      { source: "/services/cloud", destination: "/services/cloud-solutions", permanent: true },
      { source: "/services/devops", destination: "/services/devops-services", permanent: true },
      { source: "/services/automation", destination: "/services/business-automation", permanent: true },
      { source: "/services/seo", destination: "/services/seo-services", permanent: true },
      { source: "/services/web-development", destination: "/services/website-development", permanent: true },
      { source: "/services/mobile-apps", destination: "/services/mobile-app-development", permanent: true },
    ];
  },
};

export default nextConfig;
