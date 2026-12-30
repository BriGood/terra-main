import { formatPrice, type Money } from '@/lib/shopify';

// Shopify's rate minimum is inclusive, so reaching the threshold exactly
// unlocks free shipping.
export default function FreeShippingProgress({
  total,
  threshold,
}: {
  total: { amount: string; currencyCode: string };
  threshold: Money;
}) {
  // A cart in another currency can't be compared with the threshold.
  if (threshold.amount <= 0 || total.currencyCode !== threshold.currencyCode) return null;

  // Whole cents, so float error can't leave a stray $0.00 remaining.
  const totalCents = Math.round(parseFloat(total.amount) * 100);
  const thresholdCents = Math.round(threshold.amount * 100);
  const remainingCents = Math.max(0, thresholdCents - totalCents);
  const unlocked = remainingCents === 0;
  const percent = Math.min(100, (totalCents / thresholdCents) * 100);

  return (
    <div>
      <p role="status" className={`text-sm mb-3 ${unlocked ? 'text-[#7FA36B]' : 'text-[#D08A4E]'}`}>
        {!unlocked ? (
          <>
            You&apos;re{' '}
            <span className="font-bold">
              {formatPrice((remainingCents / 100).toFixed(2), threshold.currencyCode)}
            </span>{' '}
            away from free shipping
          </>
        ) : (
          <span className="font-bold">Free shipping unlocked</span>
        )}
      </p>
      <div aria-hidden="true" className="h-1 bg-[#222]">
        <div
          className={`h-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none ${
            unlocked ? 'bg-[#7FA36B]' : 'bg-[#D08A4E]'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
