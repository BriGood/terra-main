// Photos are the ones already in the Shopify product galleries. Deleting one
// from Shopify's Files breaks it here too.
export const GUIDE_IMAGE_BASE = 'https://cdn.shopify.com/s/files/1/0938/6216/6775/files';

export type Guide = {
  slug: string;
  name: string;
  subtitle: string;
  productHref: string;
  images: { file: string; alt: string }[];
  // `critical` sets a step's heading and text in muted red so it can't be skimmed past.
  // `warning` follows the body in the same red, for a step where only part is critical;
  // `afterWarning` returns to normal text for anything that has to come after it.
  steps: {
    title: string;
    body: string;
    warning?: string;
    afterWarning?: string;
    tip?: string;
    critical?: boolean;
  }[];
  maintenance?: string;
  // The guide shows the product's Shopify disclosures; these stand in for them only
  // when they can't be loaded.
  fallbackNotices: string[];
};

// Slugs are the public URL (/instructions/chip), so a printed QR or a support
// email can point at one product. Keep them stable.
export const GUIDES: Guide[] = [
  {
    slug: 'chip',
    name: 'CHIP (M-LOK)',
    subtitle: 'Battery & Parts Storage',
    productHref: '/shop/chip-cr2032-battery-storage-m-lok',
    images: [
      {
        file: 'chip-cr2032-battery-holder-mlok-stock-closed.png',
        alt: 'CHIP mounted on a rifle stock with the logo cap on',
      },
      {
        file: 'chip-cr2032-battery-holder-mlok-stock-empty.png',
        alt: 'CHIP mounted on a rifle stock with the cap off, showing the mounting screw inside the housing',
      },
    ],
    steps: [
      {
        title: 'Make safe',
        body: 'Keep the muzzle pointed in a safe direction. Ensure the safety is on. Remove the magazine. Unload the firearm and safely confirm the chamber is empty before you start.',
        critical: true,
      },
      {
        title: 'Choose your base',
        body: 'CHIP comes with two. Use the standard round base for M-LOK slots, or the D-shaped base for Magpul MOE SL-K and SL-M stocks.',
      },
      {
        title: 'Pick your spot',
        body: 'Choose a mounting point away from extreme heat, such as the gas block, suppressor, etc. Heat can damage the battery.',
        warning: 'Make sure CHIP will not interfere with the firearm’s controls or operation.',
      },
      {
        title: 'Remove the cap',
        body: 'Unscrew the logo cap and take out anything stored inside.',
      },
      {
        title: 'Assemble',
        body: 'Set the base where you intend to attach CHIP.',
      },
      {
        title: 'Mount it',
        body: 'Put a dab of thread locker on the Allen screw for a solid lockup. Pass the screw through the base and loosely thread on the T-nut. Line the T-nut up with the slot, then begin threading the screw. Make any final adjustments to the position before tightening until snug.',
        tip: 'The round M-LOK base has an off-center hole, so you can rotate it to tuck CHIP exactly where you want it.',
      },
      {
        title: 'Check the hold',
        body: 'Visually verify that the T-nut has fully indexed perpendicular to the M-LOK slot. If not, loosen the screw and retighten. Then try to move CHIP by hand. If it shifts or spins, snug it up a bit more. Do not overtighten.',
        warning: 'Perform one final check that CHIP does not interfere with the firearm’s controls or operation.',
        afterWarning: 'Recheck that it is tight after firing and before each use.',
      },
      {
        title: 'Done',
        body: 'Place contents inside. Check that the rubber O-ring is seated, then screw the cap on until it is snug.',
      },
    ],
    maintenance:
      'If the cap starts to feel gritty, wipe the O-ring and threads clean, then apply a small dab of lubricant to the O-ring. The O-ring is nitrile rubber, so it resists common petroleum-based lubricants.',
    fallbackNotices: [
      'Button cell and coin batteries pose a severe internal burn hazard if swallowed. Always keep new and old batteries out of reach of children. CHIP is not certified as child-resistant packaging.',
      'Prolonged exposure to elevated temperatures can degrade batteries. Consider heat when choosing a mounting location, and follow the battery manufacturer’s storage temperatures.',
    ],
  },
  {
    slug: 'talon',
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
        body: 'TALON works with standard 110g, 230g and 450g isobutane canisters. Inspect each leg and do not use if any are damaged or deformed.',
      },
      {
        title: 'Separate the legs',
        body: 'Pull the three nested legs apart.',
      },
      {
        title: 'Rock on the first leg',
        body: 'With the stove unlit, hold the leg at a 45° angle and hook its notch onto the rim at the base of the canister, toothed foot facing out. Rock the leg toward the canister until the magnet snaps it into place.',
      },
      {
        title: 'Add the other two',
        body: 'Rock on the remaining two legs the same way, spacing all three evenly around the canister.',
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
    maintenance:
      'Scrub the legs with a brush and warm, soapy water. If the magnets pick up iron particles from the dirt, wipe them clean or lift the particles off with a piece of tape.',
    fallbackNotices: [
      'Talons are a supplemental stabilizing accessory and do not eliminate the risk of tipping.',
      'Keep away from direct flame and excessive heat. Always follow the stove and fuel canister manufacturer’s safety instructions, including cookware and canister size limits.',
    ],
  },
  {
    slug: 'sixshooter',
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
        tip: 'Don’t stack pouches too high. They can keep the lid from sliding closed.',
      },
      {
        title: 'Snap it shut',
        body: 'Slide the lid back until the magnets click closed.',
      },
    ],
    maintenance:
      'The lid polishes itself and slides smoother with use. If it starts to feel gritty from pouch particles, wash the case and lid by hand with warm, soapy water and dry them fully before loading. Not dishwasher safe. If the magnets pick up any metal particles, wipe them clean or lift the particles off with a piece of tape.',
    fallbackNotices: [
      'Contains strong magnets that may interfere with pacemakers and other medical devices. Keep away from medical implants, and do not carry in a pocket over one.',
    ],
  },
];
