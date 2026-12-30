import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/app/components/HoverPrefetchLink';

export const metadata: Metadata = {
  title: 'Installation Instructions',
  description:
    'How to install and use your Terra Fieldworks gear: CHIP M-LOK battery storage, TALON stove legs, and the SIXSHOOTER magnetic pouch case.',
  alternates: { canonical: '/instructions' },
};

// Photos are the ones already in the Shopify product galleries. Deleting one
// from Shopify's Files breaks it here too.
const CDN = 'https://cdn.shopify.com/s/files/1/0938/6216/6775/files';

type Guide = {
  id: string;
  name: string;
  subtitle: string;
  productHref: string;
  images: { file: string; alt: string }[];
  steps: { title: string; body: string }[];
  notices: string[];
};

// Section ids are part of the public URL (/instructions#chip), so a printed QR
// or a support email can point at one product. Keep them stable.
const GUIDES: Guide[] = [
  {
    id: 'chip',
    name: 'CHIP (MLOK)',
    subtitle: 'Battery & Parts Storage',
    productHref: '/shop/chip-cr2032-battery-storage-m-lok',
    images: [
      {
        file: 'chip-cr2032-battery-holder-mlok-stock-empty.png',
        alt: 'CHIP mounted on a rifle stock with the cap off, showing the mounting screw inside the housing',
      },
      {
        file: 'chip-cr2032-battery-holder-mlok-stock-open.png',
        alt: 'CHIP mounted on a rifle stock with a CR2032 battery seated inside',
      },
    ],
    steps: [
      {
        title: 'Make safe',
        body: 'Unload the firearm, remove the magazine, and confirm the chamber is empty before you start.',
      },
      {
        title: 'Choose your base',
        body: 'CHIP comes with two. Use the standard base for M-LOK slots, or the stock base for Magpul MOE SL-K and SL-M stocks.',
      },
      {
        title: 'Open the housing',
        body: 'Unscrew the logo cap and take out anything stored inside.',
      },
      {
        title: 'Assemble',
        body: 'Set the housing on the base and pass the screw through both from the inside. Start the M-LOK nut on the end of the screw by a few threads, leaving it loose.',
      },
      {
        title: 'Mount it',
        body: 'Line the nut up with the slot and drop it through so the base sits flat. Tighten the screw with a hex key. The nut should turn and lock across the back of the slot. Snug is enough; do not overtighten.',
      },
      {
        title: 'Check the hold',
        body: 'Try to move the housing by hand. If it shifts or spins, loosen the screw, realign the nut, and tighten again.',
      },
      {
        title: 'Load and close',
        body: 'Place a CR2032 battery or small parts inside. Check that the rubber O-ring is seated, then screw the cap on until it is snug.',
      },
    ],
    notices: [
      'Button cell and coin batteries pose a severe internal burn hazard if swallowed. Always keep new and old batteries out of reach of children. CHIP is not certified as child-resistant packaging.',
      'Prolonged exposure to elevated temperatures can degrade batteries. Consider heat when choosing a mounting location, and follow the battery manufacturer’s storage temperatures.',
    ],
  },
  {
    id: 'talon',
    name: 'TALON',
    subtitle: 'Ultralight Stove Legs',
    productHref: '/shop/talons',
    images: [
      {
        file: 'talon-magnetic-canister-mounted-side.png',
        alt: 'TALON legs clipped to the base rim of a fuel canister, side view',
      },
      {
        file: 'talon-magnetic-canister-mounted-overhead.png',
        alt: 'Three TALON legs evenly spaced around a fuel canister, seen from above',
      },
    ],
    steps: [
      {
        title: 'Check the fit',
        body: 'TALON works with standard 110g, 230g and 450g isobutane canisters. Inspect each leg and do not use any that are damaged or deformed.',
      },
      {
        title: 'Separate the legs',
        body: 'Pull the three nested legs apart.',
      },
      {
        title: 'Clip on the first leg',
        body: 'With the stove unlit, fit the notch in the leg over the steel rim at the base of the canister, toothed foot pointing down and out. Press until the clip grips the rim and the magnet pulls the leg against the canister.',
      },
      {
        title: 'Add the other two',
        body: 'Space all three legs evenly around the canister, a third of the way apart.',
      },
      {
        title: 'Set and test',
        body: 'Stand the canister on firm, level ground. Make sure all three legs are secure and touching the ground before you light the stove.',
      },
      {
        title: 'Pack up',
        body: 'Let everything cool, pull the legs free, and nest them back together.',
      },
    ],
    notices: [
      'Talons are a supplemental stabilizing accessory and do not eliminate the risk of tipping.',
      'Keep away from direct flame and excessive heat. Always follow the stove and fuel canister manufacturer’s safety instructions, including cookware and canister size limits.',
    ],
  },
  {
    id: 'sixshooter',
    name: 'SIXSHOOTER',
    subtitle: 'Magnetic Pouch Case',
    productHref: '/shop/sixshooter',
    images: [
      {
        file: 'sixshooter-pouch-case-lid-sliding-open.png',
        alt: 'SIXSHOOTER from above with the lid slid partly open',
      },
      {
        file: 'sixshooter-pouch-case-open-with-pouches.png',
        alt: 'SIXSHOOTER with the lid slid open and three pouches inside',
      },
    ],
    steps: [
      {
        title: 'Slide it open',
        body: 'Push the lid lengthwise toward the open end of the case until the magnets release.',
      },
      {
        title: 'Load it',
        body: 'Lay pouches flat in the tray. It holds at least 6, and up to 10 of the most popular size.',
      },
      {
        title: 'Snap it shut',
        body: 'Slide the lid back until the magnets click it closed.',
      },
    ],
    notices: [
      'Contains strong magnets that may interfere with pacemakers and other medical devices. Keep at least 6 inches (15 cm) away from medical implants and do not carry in a chest pocket over an implant.',
    ],
  },
];

export default function InstructionsPage() {
  return (
    <main className="bg-black text-white px-6 pt-6 pb-24 lg:px-20">
      <div className="max-w-3xl mb-10">
        <h1 className="text-2xl font-extrabold uppercase tracking-tight mb-6">
          Installation Instructions
        </h1>
        <p className="text-[#888888] leading-relaxed mb-6">Pick your product to jump to its steps.</p>
        <nav aria-label="Products" className="flex flex-col sm:flex-row gap-3">
          {GUIDES.map((guide) => (
            <a
              key={guide.id}
              href={`#${guide.id}`}
              className="border border-[#333] px-5 py-4 text-center text-xs font-bold uppercase tracking-widest hover:border-white transition-colors"
            >
              {guide.name}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-14 max-w-3xl">
        {GUIDES.map((guide) => (
          // scroll-mt clears the fixed nav when arriving on a #hash.
          <section key={guide.id} id={guide.id} className="scroll-mt-24 border-t border-[#222] pt-6">
            <p className="text-xs uppercase tracking-widest text-[#888888] mb-4">{guide.subtitle}</p>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight mb-6">{guide.name}</h2>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {guide.images.map((image) => (
                <Image
                  key={image.file}
                  src={`${CDN}/${image.file}`}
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
                    <h3 className="font-bold uppercase tracking-wide mb-1">{step.title}</h3>
                    <p className="text-[#aaaaaa] leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 border border-[#333] p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-3">Safety</h3>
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
          </section>
        ))}

        <p className="border-t border-[#222] pt-6 text-[#888888] leading-relaxed">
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
