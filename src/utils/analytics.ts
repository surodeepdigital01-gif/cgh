export type CookieConsentValue = 'accepted' | 'rejected' | null;

export type TrackableEventName =
  | 'revenue_tab_click'
  | 'pricing_form_submit'
  | 'whatsapp_click'
  | 'audit_booked'
  | 'live_demo_click';

const CONSENT_STORAGE_KEY = 'cgh_cookie_consent_v1';
const CONSENT_EVENT_NAME = 'cgh:cookie-consent-change';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getCookieConsent(): CookieConsentValue {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
    return null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === 'accepted';
}

export function setCookieConsent(value: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: value }));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

export function clearCookieConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: null }));
  } catch {
    // Ignore storage errors
  }
}

export function onCookieConsentChange(
  callback: (value: CookieConsentValue) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (event: Event) => {
    const custom = event as CustomEvent<CookieConsentValue>;
    callback(custom.detail ?? getCookieConsent());
  };
  window.addEventListener(CONSENT_EVENT_NAME, handler);
  return () => window.removeEventListener(CONSENT_EVENT_NAME, handler);
}

/**
 * Consent-gated event dispatcher.
 * Strictly blocks analytics / ad pixel events until the visitor clicks "Accept All".
 */
export function trackEvent(
  eventName: TrackableEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;

  const payload = {
    event: eventName,
    ...(params || {}),
    timestamp: new Date().toISOString(),
  };

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, params || {});
    }
  } catch {
    // Never disrupt UX if analytics fails
  }
}
