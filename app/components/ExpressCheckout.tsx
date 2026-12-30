'use client';

import Image from 'next/image';
import { useOptedOut, withCheckoutConsent } from '@/lib/privacy';

type Props = {
  variantId: string;
  storeDomain: string;
  checkoutUrl: string;
};

export default function ExpressCheckout({ checkoutUrl }: Props) {
  const optedOut = useOptedOut();

  return (
    <div className="flex flex-col gap-3">
      {/* Shop Pay. The purple is the link's own background and the artwork is just
          the logo, sized by height, so it stays put however wide the button gets. */}
      <a
        href={withCheckoutConsent(checkoutUrl, optedOut)}
        className="flex w-full h-12 items-center justify-center overflow-hidden bg-[#5433EB]"
      >
        <Image
          src="/Branding/buy-with-shop-button.svg"
          alt="Buy with Shop Pay"
          width={1088}
          height={128}
          className="h-full w-auto max-w-none shrink-0"
        />
      </a>

    </div>
  );
}
