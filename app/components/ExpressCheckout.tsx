'use client';

import Image from 'next/image';
import { useCart } from '@/app/context/CartContext';
import { useOptedOut, withCheckoutConsent } from '@/lib/privacy';

type Props = {
  variantId: string;
  quantity: number;
  storeDomain: string;
};

export default function ExpressCheckout({ variantId, quantity, storeDomain }: Props) {
  const optedOut = useOptedOut();
  const { storefrontToken } = useCart();

  // The token tells Shopify which sales channel the order came from. Without it, the
  // order isn't credited to Headless like the ones placed through the cart.
  const checkoutUrl = `https://${storeDomain}/cart/${variantId}:${quantity}?access_token=${encodeURIComponent(storefrontToken)}`;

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
