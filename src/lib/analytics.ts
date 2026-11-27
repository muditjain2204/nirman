export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "portfolio_filter"
  | "project_view"
  | "project_live_visit"
  | "service_view"
  | "enquiry_submit"
  | "package_select";

export interface AnalyticsPayload {
  label?: string;
  category?: string;
  value?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Lightweight analytics hook ready for Google Analytics / GTM / custom event sinks.
 * Safely no-ops on server or when no analytics script is active.
 */
export function trackEvent(name: AnalyticsEventName, payload?: AnalyticsPayload): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, {
      event_category: payload?.category || "engagement",
      event_label: payload?.label,
      value: payload?.value,
    });
  }
}
