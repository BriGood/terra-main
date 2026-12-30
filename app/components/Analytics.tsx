'use client';

import { useEffect } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { useOptedOut } from '@/lib/privacy';

// Google Analytics, unless the visitor has opted out. Nothing loads until the choice is
// known, so an opted-out visitor never contacts Google.
export default function Analytics({ gaId }: { gaId: string }) {
  const optedOut = useOptedOut();

  useEffect(() => {
    if (optedOut === null) return;
    // Google's own off switch, for when the tag was already running at opt-out.
    (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = optedOut;
    if (optedOut) deleteAnalyticsCookies();
  }, [gaId, optedOut]);

  return optedOut === false ? <GoogleAnalytics gaId={gaId} /> : null;
}

function deleteAnalyticsCookies() {
  // Set on the broadest domain that accepts them, so try each: www.example.com, example.com.
  const labels = location.hostname.split('.');
  const domains = labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`);
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of ['', ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
