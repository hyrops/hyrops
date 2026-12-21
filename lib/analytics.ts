export const analyticsConfig = {
  ga4Id: (process.env.NEXT_PUBLIC_GA4_ID ?? "").trim(),
  gtmId: (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim(),
  metaPixelId: (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim(),
  googleAdsId: (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "").trim(),
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (analyticsConfig.ga4Id && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  if (analyticsConfig.gtmId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
  if (analyticsConfig.metaPixelId && typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, params);
  }
}
