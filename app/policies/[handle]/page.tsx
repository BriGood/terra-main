import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPolicy } from '@/lib/shopify';

// Deduped so generateMetadata and the page share a single Shopify request per render.
const loadPolicy = cache(getPolicy);

// Shopify's policy text links to its own opt-out page, which only exists on the hidden
// theme and redirects here before anyone can use it. Ours replaces it.
function linkToPrivacyChoices(html: string): string {
  return html.replace(/href="[^"]*\/pages\/data-sharing-opt-out[^"]*"/g, 'href="/privacy-choices"');
}

export async function generateStaticParams() {
  return [
    { handle: 'privacy-policy' },
    { handle: 'terms-of-service' },
    { handle: 'refund-policy' },
    { handle: 'shipping-policy' },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const policy = await loadPolicy(handle);

  if (!policy) return { title: 'Not Found' };

  return {
    title: policy.title,
    description: `${policy.title} for Terra Fieldworks.`,
    alternates: { canonical: `/policies/${handle}` },
  };
}

export default async function PolicyPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const policy = await loadPolicy(handle);
  if (!policy) notFound();

  return (
    <main className="bg-black text-white px-6 pt-6 pb-24 lg:px-20">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-extrabold uppercase tracking-tight mb-10">
          {policy.title}
        </h1>
        <div
          className="policy-body text-[#888888] leading-relaxed text-sm"
          dangerouslySetInnerHTML={{ __html: linkToPrivacyChoices(policy.body) }}
        />
      </div>
    </main>
  );
}
