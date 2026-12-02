const ATTRIBUTION_KEY = "est_ads_attribution";

export interface AdsAttribution {
  landingPage?: string;
  referrer?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  capturedAt?: string;
}

const TRACKED_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

/**
 * Captures Google Ads / UTM query parameters into sessionStorage on first landing
 * so attribution persists across route navigation before a form is submitted.
 */
export function captureAttributionParams(): void {
  if (typeof window === "undefined") return;

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AdsAttribution = existingRaw ? JSON.parse(existingRaw) : {};

    let hasNewParams = false;
    const updated: AdsAttribution = {
      ...existing,
      landingPage: existing.landingPage || window.location.pathname,
      referrer: existing.referrer || document.referrer || undefined,
      capturedAt: existing.capturedAt || new Date().toISOString(),
    };

    for (const key of TRACKED_PARAMS) {
      const value = searchParams.get(key);
      if (value) {
        updated[key] = value;
        hasNewParams = true;
      }
    }

    if (hasNewParams || !existingRaw) {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(updated));
    }
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function getAttributionParams(): AdsAttribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as AdsAttribution) : {};
  } catch {
    return {};
  }
}
