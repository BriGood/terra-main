'use client';

import Image from 'next/image';
import Link from '@/app/components/HoverPrefetchLink';
import { useCart } from '@/app/context/CartContext';
import { formatPrice } from '@/lib/shopify';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import FreeShippingProgress from '@/app/components/FreeShippingProgress';

// From lg up the cart reads as a table; the header row and every line share these
// columns. Below that, each line is a compact card with the quantity under the title.
const TABLE_COLUMNS = 'lg:grid-cols-[8rem_minmax(0,1fr)_7rem_9rem_7rem]';

export default function CartPage() {
  const {
    cart, itemCount, loading, updateQuantity, removeItem, checkoutUrl, freeShippingThreshold,
  } = useCart();

  return (
    <main className="bg-black text-white px-6 pt-14 pb-24 lg:px-20">
      <Breadcrumbs crumbs={[{ label: 'HØme', href: '/' }, { label: 'Cart' }]} />
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold uppercase tracking-tight mb-12">Cart</h1>

        {itemCount === 0 ? (
          <>
            <p className="text-[#888888] mb-6">Your cart is empty.</p>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-widest text-white border border-white px-6 py-3 hover:bg-white hover:text-black transition-colors"
            >
              Continue ShØpping
            </Link>
          </>
        ) : (
          <>
            {/* Column headings */}
            <div
              aria-hidden="true"
              className={`hidden lg:grid ${TABLE_COLUMNS} gap-x-6 border-b border-[#222] pb-4 text-xs uppercase tracking-widest text-[#888888]`}
            >
              <span className="col-span-2">Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
            </div>

            <div className="flex flex-col gap-8 lg:gap-0">
              {cart?.lines.map((line) => {
                const { product, price, title: variantTitle } = line.merchandise;
                return (
                  <div
                    key={line.id}
                    className={`grid grid-cols-[6rem_minmax(0,1fr)_auto] ${TABLE_COLUMNS} gap-x-6 gap-y-3 items-start lg:items-center lg:border-b lg:border-[#222] lg:py-6`}
                  >
                    {/* Image */}
                    <div className="relative row-span-2 lg:row-span-1 w-24 h-24 lg:w-32 lg:h-32 bg-[#111] overflow-hidden">
                      {product.featuredImage && (
                        <Image
                          src={product.featuredImage.url}
                          alt={product.featuredImage.altText ?? product.title}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 128px, 96px"
                        />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/shop/${product.handle}`}
                        className="font-bold uppercase tracking-widest hover:text-[#888888] transition-colors"
                      >
                        {product.title}
                      </Link>
                      {variantTitle !== 'Default Title' && (
                        <p className="text-sm text-[#888888]">{variantTitle}</p>
                      )}
                      <p className="lg:hidden text-sm text-[#888888]">
                        {formatPrice(price.amount, price.currencyCode)}
                      </p>
                    </div>

                    {/* Unit price */}
                    <p className="hidden lg:block text-center text-[#888888]">
                      {formatPrice(price.amount, price.currencyCode)}
                    </p>

                    {/* Quantity controls */}
                    <div className="col-start-2 row-start-2 lg:col-start-4 lg:row-start-1 lg:justify-self-center flex items-center w-fit border border-[#333]">
                      <button
                        onClick={() => line.quantity > 1 ? updateQuantity(line.id, line.quantity - 1) : removeItem(line.id)}
                        disabled={loading}
                        aria-label={`Decrease quantity of ${product.title}`}
                        className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white hover:bg-[#222] transition-colors cursor-pointer disabled:opacity-30"
                      >
                        −
                      </button>
                      <span className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center text-sm">
                        {line.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(line.id, line.quantity + 1)}
                        disabled={loading}
                        aria-label={`Increase quantity of ${product.title}`}
                        className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center text-white hover:bg-[#222] transition-colors cursor-pointer disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>

                    {/* Line total + remove */}
                    <div className="col-start-3 row-start-1 lg:col-start-5 flex flex-col items-end gap-2">
                      <p className="font-bold">
                        {formatPrice(
                          (parseFloat(price.amount) * line.quantity).toString(),
                          price.currencyCode
                        )}
                      </p>
                      <button
                        onClick={() => removeItem(line.id)}
                        disabled={loading}
                        className="text-xs text-[#888888] hover:text-white transition-colors cursor-pointer disabled:opacity-30"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary: full width on phones, tucked under the right-hand columns on desktop */}
            <div className="mt-8 border-t border-[#222] pt-6 lg:border-t-0 lg:pt-0 lg:ml-auto lg:w-[26rem] flex flex-col gap-6">
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-sm uppercase tracking-widest text-[#888888]">Subtotal</span>
                  <span className="text-xl font-bold">
                    {cart && formatPrice(cart.totalAmount.amount, cart.totalAmount.currencyCode)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#888888]">Taxes and shipping calculated at checkout.</p>
              </div>

              {cart && freeShippingThreshold && (
                <FreeShippingProgress total={cart.totalAmount} threshold={freeShippingThreshold} />
              )}

              {/* Checkout */}
              <a
                href={checkoutUrl ?? '#'}
                className="bg-white text-black text-sm font-bold uppercase tracking-widest px-8 py-4 text-center hover:bg-[#ccc] transition-colors"
              >
                Checkout
              </a>

              <Link
                href="/shop"
                className="self-center text-xs uppercase tracking-widest text-link underline underline-offset-4 hover:text-white transition-colors"
              >
                Continue ShØpping
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
