/**
 * BGL website content — the single place to edit copy.
 *
 * Every service, sector and page block that still needs BGL's sign-off has
 * `status: 'draft'`. Draft items appear only while NEXT_PUBLIC_SITE_MODE is
 * `review`; the live site shows `confirmed` items only. Change a status to
 * `confirmed` once BGL approves the wording — no component changes needed.
 *
 * Do not add founding dates, volumes, years of experience, office locations,
 * network coverage, owned assets, certifications, client logos, testimonials,
 * response-time promises or tracking claims until BGL supplies evidence.
 */

export type Status = 'confirmed' | 'draft';

export const company = {
  legalName: 'Barco Global Logistics (Pvt) Ltd',
  shortName: 'BGL',
  name: 'Barco Global Logistics',
  description:
    'Barco Global Logistics plans and coordinates freight for importers, exporters and overseas forwarding partners.',
};

/**
 * Verified contact details. Leave a value empty until BGL confirms it —
 * click-to-call, email and WhatsApp links only appear for filled values.
 */
export const contact = {
  phone: '', // e.g. '+94 11 234 5678'
  email: '', // e.g. 'info@barcoglobal.com'
  whatsapp: '', // digits only with country code, e.g. '94771234567'
  address: '', // full postal address, one line
  hours: '', // e.g. 'Monday to Friday, 8.30am to 5.30pm'
  social: {
    linkedin: '',
    facebook: '',
  },
};

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Illustrative stock photography. Alt text describes the scene only and never
// implies the pictured people, vehicles or facilities belong to BGL.
export const images = {
  crane: {
    src: '/images/container-crane.webp',
    alt: 'A gantry crane lifting a blue shipping container beside a container ship at a port terminal',
    width: 1600,
    height: 900,
  },
  portShip: {
    src: '/images/port-container-ship.webp',
    alt: 'A loaded container ship sailing into a city port at sunrise, with cranes along the quay',
    width: 1600,
    height: 900,
  },
  air: {
    src: '/images/air-cargo.webp',
    alt: 'A palletised cargo load being raised into the nose door of a freighter aircraft at dawn',
    width: 1600,
    height: 900,
  },
  truck: {
    src: '/images/container-truck.webp',
    alt: 'A truck hauling a blue shipping container along an expressway lined with palm trees',
    width: 1600,
    height: 900,
  },
  warehouse: {
    src: '/images/warehouse.webp',
    alt: 'Two warehouse staff checking cartons on tall pallet racking, with a forklift in the aisle behind them',
    width: 1600,
    height: 900,
  },
  industriesWarehouse: {
    src: '/images/industries-warehouse.jpg',
    alt: 'Two warehouse staff in high-visibility vests checking cartons on blue pallet racking, one with a tablet, with a forklift in the aisle behind them',
    width: 1600,
    height: 900,
  },
  portTeam: {
    src: '/images/port-team-tablet.jpg',
    alt: 'Two logistics coordinators in hard hats and high-visibility vests reviewing a tablet on a port quay, with stacked containers, gantry cranes and a container ship behind them',
    width: 941,
    height: 1672,
  },
  portPlanning: {
    src: '/images/port-planning.webp',
    alt: 'Two logistics coordinators in hard hats reviewing a tablet beside stacked containers at a port',
    width: 1600,
    height: 1067,
  },
  officePlanning: {
    src: '/images/office-planning.webp',
    alt: 'Three colleagues reviewing shipping documents and a laptop in an office overlooking port cranes',
    width: 1600,
    height: 1067,
  },
} satisfies Record<string, ImageRef>;

export type IconName =
  | 'ship'
  | 'plane'
  | 'documents'
  | 'truck'
  | 'warehouse'
  | 'garment'
  | 'food'
  | 'retail'
  | 'machinery'
  | 'leaf'
  | 'gear';

export type Service = {
  slug: string;
  status: Status;
  icon: IconName;
  title: string;
  summary: string;
  intro: string;
  includes: string[];
  goodFor: string[];
  questions: string[];
  image: ImageRef;
};

export const services: Service[] = [
  {
    slug: 'ocean-freight',
    status: 'draft',
    icon: 'ship',
    title: 'Ocean freight',
    summary:
      'Full container and shared container shipments, planned around your cargo, schedule and budget.',
    intro:
      'Sea freight is usually the most economical way to move larger volumes. We help you choose between a full container and shared space, then coordinate the booking and the handovers on either side of the voyage.',
    includes: [
      'Full container load (FCL) and less than container load (LCL) bookings',
      'Advice on container type, consolidation and sailing options',
      'Coordination of pick-up, port handling and onward delivery',
      'Support with shipping documents',
    ],
    goodFor: ['Regular import and export programmes', 'Heavy or high-volume cargo', 'Shipments where cost matters more than speed'],
    questions: [
      'What are you shipping, and roughly how much?',
      'Where is it now, and where does it need to go?',
      'When will it be ready, and when must it arrive?',
    ],
    image: images.portShip,
  },
  {
    slug: 'air-freight',
    status: 'draft',
    icon: 'plane',
    title: 'Air freight',
    summary:
      'For time-sensitive or high-value cargo, with options matched to how urgent the shipment is.',
    intro:
      'When time is the priority, air freight shortens the journey. We compare routings and service levels so you can balance speed against cost, and coordinate collection, handover and delivery.',
    includes: [
      'Airport-to-airport and door-to-door options',
      'Comparison of routings and service levels',
      'Guidance on packing, labelling and dimensions',
      'Coordination of collection and final delivery',
    ],
    goodFor: ['Urgent replenishment and samples', 'High-value or perishable goods', 'Small, time-critical consignments'],
    questions: [
      'What are the weight and dimensions of the cargo?',
      'Is there a delivery deadline?',
      'Does the cargo need special handling?',
    ],
    image: images.air,
  },
  {
    slug: 'customs-clearance',
    status: 'draft',
    icon: 'documents',
    title: 'Customs clearance and documentation',
    summary:
      'Preparing and checking the paperwork your goods need to clear at import and export.',
    intro:
      'Accurate paperwork keeps cargo moving. We help you prepare and check the documents for your shipment and coordinate the clearance steps, so questions are answered before they cause a delay.',
    includes: [
      'Review of commercial invoices, packing lists and permits',
      'Preparation of import and export documentation',
      'Coordination of the clearance process',
      'Guidance on the information authorities are likely to request',
    ],
    goodFor: ['First-time importers and exporters', 'Shipments with permits or special requirements', 'Businesses that want one point of contact'],
    questions: [
      'What is the product and its intended use?',
      'Which country is it coming from or going to?',
      'Do you already have the commercial documents?',
    ],
    image: images.officePlanning,
  },
  {
    slug: 'land-transport',
    status: 'draft',
    icon: 'truck',
    title: 'Land transport',
    summary:
      'Container and cargo haulage between ports, airports, factories and warehouses.',
    intro:
      'The road leg often decides whether a shipment arrives on time. We arrange haulage that connects your premises with ports, airports and warehouses, timed around the rest of the journey.',
    includes: [
      'Container and loose-cargo haulage',
      'Collections from suppliers and deliveries to customers',
      'Scheduling that links with sea and air bookings',
      'Coordination of loading and unloading windows',
    ],
    goodFor: ['Port and airport transfers', 'Factory and supplier collections', 'Final-mile delivery to your customer'],
    questions: [
      'Where should the cargo be collected and delivered?',
      'What type and size of vehicle does it need?',
      'Are there site access or timing restrictions?',
    ],
    image: images.truck,
  },
  {
    slug: 'warehousing-distribution',
    status: 'draft',
    icon: 'warehouse',
    title: 'Warehousing and distribution',
    summary:
      'Storage, handling and onward distribution arranged to suit your supply chain.',
    intro:
      'Sometimes goods need to wait between legs of their journey, or be split and sent onwards. We arrange storage and distribution that fits your stock flow and delivery schedule.',
    includes: [
      'Short and longer-term storage arrangements',
      'Receiving, handling and stock checks',
      'Picking, packing and onward dispatch',
      'Coordination with inbound and outbound transport',
    ],
    goodFor: ['Stock held between shipments', 'Splitting consignments for several customers', 'Seasonal or project inventory'],
    questions: [
      'How much space, and for how long?',
      'How will the goods arrive, and how will they leave?',
      'Do they need any storage conditions?',
    ],
    image: images.warehouse,
  },
];

export type Industry = {
  slug: string;
  status: Status;
  icon: IconName;
  title: string;
  summary: string;
};

export const industries: Industry[] = [
  {
    slug: 'apparel-textiles',
    status: 'draft',
    icon: 'garment',
    title: 'Apparel and textiles',
    summary: 'Fabrics, trims and finished garments moving to and from manufacturing.',
  },
  {
    slug: 'food-beverage',
    status: 'draft',
    icon: 'food',
    title: 'Food and beverage',
    summary: 'Packaged foods, ingredients and beverages for importers and exporters.',
  },
  {
    slug: 'agriculture-exports',
    status: 'draft',
    icon: 'leaf',
    title: 'Agricultural exports',
    summary: 'Produce such as tea, spices and coconut products heading to overseas buyers.',
  },
  {
    slug: 'retail-consumer',
    status: 'draft',
    icon: 'retail',
    title: 'Retail and consumer goods',
    summary: 'Stock for shops and online sellers, from supplier to shelf.',
  },
  {
    slug: 'industrial-machinery',
    status: 'draft',
    icon: 'machinery',
    title: 'Industrial equipment',
    summary: 'Machinery, components and materials for manufacturing and construction.',
  },
  {
    slug: 'automotive-parts',
    status: 'draft',
    icon: 'gear',
    title: 'Automotive parts',
    summary: 'Spare parts and accessories for distributors and workshops.',
  },
];

export const approach = {
  status: 'draft' as Status,
  title: 'How we work with you',
  intro: 'Three steps, the same for every shipment, so you always know where things stand.',
  steps: [
    {
      title: 'Understand the requirement',
      body: 'Tell us what you are moving, where it is going and when it needs to arrive. We ask the questions that shape the plan: cargo, volume, terms and any constraints.',
    },
    {
      title: 'Discuss the options',
      body: 'We set out practical routes and modes, with the trade-offs in cost, timing and handling, so the choice is clear before anything is booked.',
    },
    {
      title: 'Coordinate the details',
      body: 'Once you decide, we coordinate bookings, documents and handovers with everyone involved, and keep you updated as the shipment moves.',
    },
  ],
};

export const home = {
  hero: {
    title: ['Your cargo.', 'Your next opportunity.'],
    body: 'Barco Global Logistics plans and coordinates freight for importers, exporters and overseas partners. Tell us what you are moving and we will work through the options with you.',
    primaryCta: 'Request a Quote',
    secondaryCta: 'Discuss Your Shipment',
    image: images.crane,
  },
  intro: {
    status: 'draft' as Status,
    title: 'Every shipment carries more than cargo.',
    body: [
      'Behind each consignment is a production schedule, a customer waiting at the other end and a business decision. We start by understanding what matters to you, then set out the practical ways to move it: route, mode, timing and paperwork.',
      'When you have chosen, we coordinate the details with the carriers and partners involved, so you can concentrate on the opportunity the cargo represents.',
    ],
    link: 'About BGL',
    image: images.portTeam,
  },
  services: {
    title: 'Services',
    intro: 'Freight and logistics services that can be combined into one coordinated plan.',
    helpTitle: 'Not sure which service you need?',
    helpBody: 'Describe the shipment and we will suggest the right combination.',
    helpCta: 'Describe your shipment',
  },
  industries: {
    title: 'Sectors we support',
    intro: 'Cargo from these sectors shapes much of our work.',
  },
  network: {
    title: 'Two ways to work with BGL',
    intro:
      'Freight moves through partnerships. Whether you have cargo to move or a network to connect, start the conversation here.',
    customer: {
      title: 'For importers and exporters',
      body: 'Planning a shipment, comparing options or reviewing an existing supply chain? Share the details and we will come back with a plan.',
      cta: 'Request a quote',
    },
    partner: {
      title: 'For overseas forwarding partners',
      body: 'If you are a freight forwarder or agent looking for a partner, tell us about your company and the trade lanes you cover.',
      cta: 'Start a partnership enquiry',
    },
  },
  finalCta: {
    title: 'What are you planning to move?',
    body: 'Share the cargo, the route and the timing. We will review it and come back to you with options.',
    cta: 'Request a Quote',
  },
};

export const about = {
  status: 'draft' as Status,
  title: 'About BGL',
  intro:
    'Barco Global Logistics (Pvt) Ltd is a freight and logistics company. We help businesses plan how their goods move, compare the options and coordinate the details along the way.',
  image: images.officePlanning,
  sections: [
    {
      title: 'What we do',
      body: 'We arrange and coordinate the movement of cargo by sea, air and road, together with the documentation and handling that each journey needs. Our role is to turn a requirement into a workable plan and keep that plan on course.',
    },
    {
      title: 'Who we work with',
      body: 'Importers, exporters, procurement and supply-chain teams, business owners, and freight-forwarding partners overseas who need a dependable counterpart.',
    },
  ],
  principlesTitle: 'How we work',
  principles: [
    {
      title: 'Reliable',
      body: 'Clear commitments and plain facts. We tell you what we can do and follow through on it.',
    },
    {
      title: 'Precise',
      body: 'Specific details and correct terms, so instructions and documents leave no room for doubt.',
    },
    {
      title: 'Connected',
      body: 'Responsive and easy to reach, keeping customers and partners informed at each stage.',
    },
    {
      title: 'Progressive',
      body: 'Practical and forward-looking, focused on what comes next for your business.',
    },
  ],
};

export const network = {
  status: 'draft' as Status,
  title: 'Global network',
  intro:
    'International freight depends on good partners at each end of the journey. We welcome conversations with forwarders and agents who share our way of working.',
  sections: [
    {
      title: 'Working with partners',
      body: 'A shipment from one country to another passes through many hands. Strong partnerships between forwarders mean clearer instructions, fewer surprises and better service for the customer at both ends.',
    },
    {
      title: 'What we look for',
      body: 'Partners who communicate clearly, prepare accurate documents and respond when a shipment needs attention. We value long-term relationships built on transparency over one-off transactions.',
    },
    {
      title: 'What partners can expect',
      body: 'Prompt, straightforward communication, careful handling of instructions and documents, and a team that treats your customer’s cargo as carefully as our own.',
    },
  ],
  customerNote:
    'Moving cargo yourself? Tell us about the shipment and we will explain how it can be routed.',
};

/** Reviewed articles only. The Insights section and page stay hidden while empty. */
export type Insight = { slug: string; title: string; summary: string; date: string; body: string[] };
export const insights: Insight[] = [];

export const privacy = {
  /** Set to true only once BGL has approved the policy text below. */
  approved: false,
  lastUpdated: '',
  title: 'Privacy notice',
  intro:
    'This notice explains how Barco Global Logistics (Pvt) Ltd uses the information you share through this website.',
  sections: [
    {
      title: 'Information we collect',
      body: [
        'When you send an enquiry we collect the details you enter: your name, company, email address, phone number if given, country, and the information you provide about your cargo or your business.',
        'Like most websites, our hosting provider may record technical information such as your IP address and browser type to keep the site secure and working.',
      ],
    },
    {
      title: 'How we use it',
      body: [
        'We use enquiry details to respond to you, prepare quotations and discuss your shipment or partnership. We do not sell your information.',
        'We may share the details needed to plan a shipment with carriers, partners or authorities involved in moving it, only when you ask us to proceed.',
      ],
    },
    {
      title: 'How long we keep it',
      body: [
        'We keep enquiry information for as long as needed to respond and to maintain a record of our business communications, unless the law requires otherwise.',
      ],
    },
    {
      title: 'Your choices',
      body: [
        'You can ask us to show you, correct or delete the personal information we hold about you by contacting us using the details on our contact page.',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Visibility helpers                                                   */
/* ------------------------------------------------------------------ */

export const siteMode: 'review' | 'live' =
  process.env.NEXT_PUBLIC_SITE_MODE === 'live' ? 'live' : 'review';

export const isReview = siteMode === 'review';

export const isVisible = (item: { status: Status }) => isReview || item.status === 'confirmed';

export const visibleServices = () => services.filter(isVisible);
export const visibleIndustries = () => industries.filter(isVisible);
export const getService = (slug: string) => visibleServices().find((s) => s.slug === slug);

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://barcoglobal.com').replace(/\/$/, '');

export type NavItem = { href: string; label: string };

export function navItems(): NavItem[] {
  const items: NavItem[] = [{ href: '/', label: 'Home' }];
  if (isVisible(about)) items.push({ href: '/about', label: 'About' });
  if (visibleServices().length) items.push({ href: '/services', label: 'Services' });
  if (visibleIndustries().length) items.push({ href: '/industries', label: 'Industries' });
  if (isVisible(network)) items.push({ href: '/global-network', label: 'Global network' });
  if (insights.length) items.push({ href: '/insights', label: 'Insights' });
  items.push({ href: '/contact', label: 'Contact' });
  return items;
}

export const quoteHref = (service?: string) =>
  `/contact?type=quote${service ? `&service=${service}` : ''}#enquiry`;
export const partnerHref = '/contact?type=partnership#enquiry';
export const generalHref = '/contact?type=general#enquiry';
