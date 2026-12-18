// SO FARMING static content. No certification, organic, free-range or origin claims are made here:
// the blueprint (18.14) requires those to be verified first.
export const categories = [
  { slug: 'eggs', label: 'SO EGGS', apiCategory: 'eggs', blurb: 'Eggs for households and businesses.' },
  { slug: 'dairy', label: 'SO DAIRY', apiCategory: 'dairy', blurb: 'Milk and dairy, with category-specific handling controls.' },
  { slug: 'meat', label: 'SO MEATS', apiCategory: 'meat', blurb: 'Meat, with category-specific handling and compliance controls.' },
  { slug: 'fresh', label: 'SO FRESH produce', apiCategory: 'fresh', blurb: 'Fresh fruit and vegetables.' },
];

export const steps = [
  ['Own-farm production', 'Selected SO-operated farms produce part of the range.'],
  ['Verified partner farms', 'Independent farms are reviewed and verified before they supply.'],
  ['Quality and handling', 'Quality checks and handling records, where the capability is active.'],
  ['Packing and delivery', 'Packed and delivered by SO FRESH, starting with contracted transport and approved facilities.'],
];

export const faqs = [
  ['Can I order online today?', 'Not yet. Online checkout opens only once fulfilment, pricing and compliance are ready. Use the wholesale enquiry form or contact us.'],
  ['Is partner-farm produce grown on an SO farm?', 'No. We always say whether a product comes from an SO-operated farm or a verified partner farm.'],
  ['Are products certified or organic?', 'We only state certification, organic or similar claims when they have been verified.'],
];

export const statusLabels = { PLANNED: 'Planned', PILOT: 'Pilot', LIVE: 'Live', UNAVAILABLE: 'Temporarily unavailable' };
