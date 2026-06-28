import { siteConfig } from "@/data/siteConfig";

type GtagArgs =
  | ["js", Date]
  | ["config", string, Record<string, unknown>?]
  | ["event", string, Record<string, unknown>?];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export type ContactChannel = "call" | "sms" | "email" | "messenger";

/**
 * Track a contact action (call, SMS, email, messenger click).
 * Sends a GA4 event when a measurement ID is configured; otherwise no-ops.
 */
export function trackContact(channel: ContactChannel, source: string) {
  if (typeof window === "undefined") return;

  const payload = {
    contact_channel: channel,
    source,
    phone_number: siteConfig.phoneIntl,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", "contact_click", payload);
    if (channel === "call") {
      // GA4 recommended event
      window.gtag("event", "generate_lead", { method: "phone", source });
    }
  } else if (import.meta.env.DEV) {
    console.info("[analytics] contact_click", payload);
  }
}
