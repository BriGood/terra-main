import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import Link from '@/app/components/HoverPrefetchLink';
import ProductNotices from '@/app/components/ProductNotices';
import { GUIDES, GUIDE_IMAGE_BASE, type Guide } from '@/lib/guides';
import { disclosuresToNotices, type Notice } from '@/lib/product-notices';
import { getProduct, renamedHandle } from '@/lib/shopify';

type Props = { params: Promise<{ product: string }> };

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ product: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await params;
  const guide = GUIDES.find((g) => g.slug === product);
  if (!guide) return { title: 'Instructions Not Found' };

  return {
    title: `${guide.name} Installation & Maintenance`,
    description: `Step-by-step instructions, care and safety notes for ${guide.name}, the Terra Fieldworks ${guide.subtitle.toLowerCase()}.`,
    alternates: { canonical: `/instructions/${guide.slug}` },
  };
}

// The product's own disclosures, so they're edited once in Shopify. Empty if Shopify
// can't be reached, which must not take the instructions down with it.
async function loadDisclosures(guide: Guide): Promise<Notice[]> {
  const handle = guide.productHref.split('/').pop()!;
  try {
    let product = await getProduct(handle);
    const renamed = renamedHandle(handle);
    if (!product && renamed) product = await getProduct(renamed);
    return disclosuresToNotices(product?.disclosures ?? []);
  } catch (e) {
    console.error(`Loading disclosures for ${guide.name} failed:`, e);
    return [];
  }
}

export default async function GuidePage({ params }: Props) {
  const { product } = await params;
  const guide = GUIDES.find((g) => g.slug === product);
  if (!guide) notFound();

  const disclosures = await loadDisclosures(guide);

  return (
    <main className="bg-black text-white px-6 pt-14 pb-24 lg:px-20">
      <Breadcrumbs crumbs={[{ label: 'InstructiØns', href: '/instructions' }, { label: guide.name }]} />
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-widest text-[#888888] mb-4">{guide.subtitle}</p>
        <h1 className="text-2xl font-extrabold uppercase tracking-tight mb-6">{guide.name}</h1>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {guide.images.map((image) => (
            <Image
              key={image.file}
              src={`${GUIDE_IMAGE_BASE}/${image.file}`}
              alt={image.alt}
              width={800}
              height={600}
              sizes="(min-width: 768px) 378px, 50vw"
              className="w-full h-auto"
            />
          ))}
        </div>

        <ol className="flex flex-col gap-6">
          {guide.steps.map((step, i) => (
            <li key={step.title} className="flex gap-5">
              <span aria-hidden="true" className="w-6 shrink-0 text-2xl font-extrabold leading-none text-[#888888]">
                {i + 1}
              </span>
              <div>
                <h2 className={`font-bold uppercase tracking-wide mb-1 ${step.critical ? 'text-[#D4625A]' : ''}`}>{step.title}</h2>
                <p className={`leading-relaxed ${step.critical ? 'text-[#D4625A]' : 'text-[#aaaaaa]'}`}>
                  {step.body}
                  {step.warning && <span className="text-[#D4625A]"> {step.warning}</span>}
                  {step.afterWarning && ` ${step.afterWarning}`}
                </p>
                {step.tip && (
                  <p className="mt-3 border-l-2 border-[#555] pl-4 text-[#aaaaaa] leading-relaxed">
                    <strong className="text-white">Pro tip:</strong> {step.tip}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        {guide.maintenance && (
          <div className="mt-8 border-t border-[#222] pt-6">
            <h2 className="font-bold uppercase tracking-wide mb-1">Maintenance</h2>
            <p className="text-[#aaaaaa] leading-relaxed">{guide.maintenance}</p>
          </div>
        )}

        {disclosures.length === 0 && (
          <div className="mt-8 border border-[#333] p-5">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3">Safety</h2>
            {guide.fallbackNotices.map((notice) => (
              <p key={notice} className="text-sm text-[#aaaaaa] leading-relaxed mb-3 last:mb-0">
                {notice}
              </p>
            ))}
          </div>
        )}

        <ProductNotices notices={disclosures} />

        <Link
          href={guide.productHref}
          className="inline-block mt-6 text-sm text-link underline underline-offset-4 hover:text-white transition-colors"
        >
          View {guide.name}
        </Link>

        <p className="mt-10 border-t border-[#222] pt-6 text-[#888888] leading-relaxed">
          Stuck on a step?{' '}
          <Link
            href="/contact"
            className="text-link underline underline-offset-4 hover:text-white transition-colors"
          >
            Contact us
          </Link>{' '}
          and we&apos;ll help you get it sorted.
        </p>
      </div>
    </main>
  );
}
