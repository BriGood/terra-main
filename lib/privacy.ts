'use client';

import { useSyncExternalStore } from 'react';
import { OPT_OUT_COOKIE, OPT_OUT_MAX_AGE } from '@/lib/privacy-cookie';

// The visitor's "do not sell or share my data" choice, made on /privacy-choices.
//
// It turns off Google Analytics here (app/components/Analytics.tsx) and travels to
// Shopify with the checkout link, because checkout runs on Shopify's own domain and
// can't see this site's cookies.
//
// Global Privacy Control, the browser-level version of the same request, counts as an
// opt-out for everyone rather than only in the states that require it.

export function hasGlobalPrivacyControl(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function isOptedOut(): boolean {
  if (typeof document === 'undefined') return false;
  return (
    hasGlobalPrivacyControl() ||
    document.cookie.split('; ').includes(`${OPT_OUT_COOKIE}=1`)
  );
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Null while server-rendering and hydrating: pages are cached and shared, so the choice
// is only known in the browser.
export function useOptedOut(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, isOptedOut, () => null);
}

export function setOptedOut(optedOut: boolean) {
  // Set here so it takes effect at once, even if the request below fails.
  const secure = location.protocol === 'https:' ? '; secure' : '';
  document.cookie = `${OPT_OUT_COOKIE}=${optedOut ? 1 : ''}; path=/; max-age=${optedOut ? OPT_OUT_MAX_AGE : 0}; samesite=lax${secure}`;
  listeners.forEach((listener) => listener());

  // Then again from the server: Safari deletes script-set cookies after seven days, which
  // would quietly undo the opt-out.
  fetch('/api/privacy-choice', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ optedOut }),
    keepalive: true,
  }).catch(() => {});
}

// For Storefront API cart operations. Shopify encodes it into the cart's checkoutUrl.
export function visitorConsentDirective(): string {
  return isOptedOut() ? '@inContext(visitorConsent: { saleOfData: false })' : '';
}

// The same signal for a direct checkout link, which isn't built by the API. `3s.AMP` is
// what Shopify writes into checkoutUrl for the directive above.
export function withCheckoutConsent(url: string, optedOut: boolean | null): string {
  return optedOut ? `${url}${url.includes('?') ? '&' : '?'}_cs=3s.AMP` : url;
}
