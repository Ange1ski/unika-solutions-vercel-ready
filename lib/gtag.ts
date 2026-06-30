declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  action: string,
  params?: Record<string, string | number>
) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, params);
  }
}

// Predefined events
export const track = {
  ctaClick: (label: string) =>
    trackEvent("cta_click", { event_category: "cta", event_label: label }),
  formSubmit: () =>
    trackEvent("generate_lead", { event_category: "contact", event_label: "contact_form" }),
  pricingClick: (tier: string) =>
    trackEvent("pricing_click", { event_category: "pricing", event_label: tier }),
  telegramClick: () =>
    trackEvent("telegram_click", { event_category: "contact", event_label: "floating_button" }),
};
