import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import Link from '@/app/components/HoverPrefetchLink';
import { GUIDES, GUIDE_IMAGE_BASE } from '@/lib/guides';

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

export default async function GuidePage({ params }: Props) {
  const { product } = await params;
  const guide = GUIDES.find((g) => g.slug === product);
  if (!guide) notFound();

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

        <div className="mt-8 border border-[#333] p-5">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-3">Safety</h2>
          {guide.notices.map((notice) => (
            <p key={notice} className="text-sm text-[#aaaaaa] leading-relaxed mb-3 last:mb-0">
              {notice}
            </p>
          ))}
        </div>

        <Link
          href={guide.productHref}
          className="inline-block mt-6 text-sm text-[#888888] underline underline-offset-4 decoration-[#555] hover:text-white hover:decoration-white transition-colors"
        >
          View {guide.name}
        </Link>

        <p className="mt-10 border-t border-[#222] pt-6 text-[#888888] leading-relaxed">
          Stuck on a step?{' '}
          <Link
            href="/contact"
            className="underline underline-offset-4 decoration-[#555] hover:text-white hover:decoration-white transition-colors"
          >
            Contact us
          </Link>{' '}
          and we&apos;ll help you get it sorted.
        </p>
      </div>
    </main>
  );
}
