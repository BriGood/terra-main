import type { Metadata } from 'next';
import FitHeading from '@/app/components/FitHeading';
import Link from '@/app/components/HoverPrefetchLink';
import { GUIDES } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Installation & Maintenance',
  description:
    'How to install, use and care for your Terra Fieldworks gear: CHIP M-LOK battery storage, TALON stove legs, and the SIXSHOOTER magnetic pouch case.',
  alternates: { canonical: '/instructions' },
};

export default function InstructionsPage() {
  return (
    <main className="min-h-[50vh] bg-black text-white px-6 pt-6 pb-24 lg:px-20">
      <div className="max-w-3xl [container-type:inline-size]">
        <FitHeading
          text="Installation & Maintenance"
          maxPx={24}
          className="font-extrabold uppercase tracking-tight leading-tight mb-6"
        />
        <nav aria-label="Products" className="flex flex-col sm:flex-row gap-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/instructions/${guide.slug}`}
              className="border border-[#333] px-5 py-4 text-center text-xs uppercase tracking-widest hover:border-white transition-colors"
            >
              <span className="block font-bold">{guide.name}</span>
              <span className="block mt-1 text-[#888888]">{guide.subtitle}</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
