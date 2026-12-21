export type CookieConsentStatus = 'accepted' | 'rejected' | null;

export const COOKIE_CONSENT_KEY = 'cgh_cookie_consent_v1';
export const COOKIE_PREFERENCES_EVENT = 'cgh:open-cookie-preferences';

export type AnalyticsEventName =
  | 'revenue_tab_click'
  | 'pricing_form_submit'
  | 'whatsapp_click'
  | 'audit_booked';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getCookieConsent(): CookieConsentStatus {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
  } catch {
    return null;
  }
  return null;
}

export function setCookieConsent(status: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, status);
  } catch {
    // Ignore storage errors
  }
  if (status === 'accepted') {
    window.dataLayer = window.dataLayer || [];
  }
}

export function openCookiePreferences(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_EVENT));
}

/**
 * Consent-gated event dispatcher.
 * Strictly blocks analytics / advertising pixel events unless the visitor explicitly accepted non-essential cookies.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (getCookieConsent() !== 'accepted') return;

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...(params || {}) });
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, params || {});
    }
  } catch {
    // Never disrupt UX for analytics failures
  }
}
