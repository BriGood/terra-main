'use client';

import { hasGlobalPrivacyControl, setOptedOut, useOptedOut } from '@/lib/privacy';

export default function PrivacyChoice() {
  const optedOut = useOptedOut();
  const fromBrowser = optedOut !== null && hasGlobalPrivacyControl();

  return (
    <div className="border border-[#222] p-6 lg:p-8">
      <p className="text-xs uppercase tracking-widest text-[#888888] mb-3">This browser</p>
      <p role="status" className="text-xl font-extrabold uppercase tracking-tight mb-3 min-h-7">
        {optedOut === null ? '' : optedOut ? "You're opted out" : "You're not opted out"}
      </p>
      <p className="text-sm text-[#888888] leading-relaxed mb-6">
        {fromBrowser
          ? 'Your browser is sending a Global Privacy Control signal, so we opted you out automatically. To change this, turn the signal off in your browser or its extensions.'
          : optedOut
            ? 'Google Analytics is off, and we tell Shopify not to sell or share your data when you check out.'
            : 'Opt out to turn off Google Analytics and tell Shopify not to sell or share your data when you check out.'}
      </p>
      {!fromBrowser && (
        <button
          type="button"
          onClick={() => setOptedOut(!optedOut)}
          disabled={optedOut === null}
          className={`w-full sm:w-auto border border-white px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer disabled:opacity-30 ${
            optedOut
              ? 'text-white hover:bg-white hover:text-black'
              : 'bg-white text-black hover:bg-[#d9d9d9] hover:border-[#d9d9d9]'
          }`}
        >
          {optedOut ? 'Opt back in' : 'Opt out'}
        </button>
      )}
    </div>
  );
}
