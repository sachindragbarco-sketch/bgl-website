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
    'Barco Global Logistics provides ocean freight, air freight, customs coordination, land transport and logistics solutions for importers, exporters and forwarding partners in Sri Lanka.',
};

/**
 * Search titles and descriptions per page. Titles are used as-is (no
 * "| Barco Global Logistics" suffix), so each one carries its own brand.
 */
export const seo = {
  home: {
    title: 'Barco Global Logistics | Freight Forwarding & Logistics in Sri Lanka',
    description: company.description,
  },
  about: {
    title: 'About Barco Global Logistics | Freight Forwarder in Sri Lanka',
    description:
      'Learn about Barco Global Logistics, a Sri Lankan freight forwarding and logistics company supporting importers, exporters and overseas forwarding partners.',
  },
  services: {
    title: 'Freight & Logistics Services in Sri Lanka | BGL',
    description:
      'Explore BGL’s ocean freight, air freight, customs coordination, land transport and logistics support for businesses moving cargo to and from Sri Lanka.',
  },
  industries: {
    title: 'Sectors We Can Support | Barco Global Logistics',
    description:
      'Examples of the sectors Barco Global Logistics can support, from apparel and food to industrial equipment and automotive parts, moving cargo to and from Sri Lanka.',
  },
  network: {
    title: 'Global Network & Freight Forwarding Partnerships | BGL',
    description:
      'Connect with Barco Global Logistics for freight-forwarding partnerships and international cargo coordination through Sri Lanka.',
  },
  contact: {
    title: 'Contact & Request a Quote | Barco Global Logistics',
    description:
      'Request a freight quote, ask a question or start a partnership conversation with Barco Global Logistics in Sri Lanka.',
  },
  privacy: {
    title: 'Privacy Notice | Barco Global Logistics',
    description: 'How Barco Global Logistics uses the information you share through this website.',
  },
};

/**
 * Contact details supplied by BGL. Leave a value empty until BGL confirms it —
 * click-to-call, email and WhatsApp links only appear for filled values.
 */
export const contact = {
  /** Postal address, one line per entry. */
  address: ['Barco Global Logistics (Pvt) Ltd', 'Parkland #1, 1st Floor', 'No 33, Park Street', 'Colombo 02', 'Sri Lanka'],
  /** `name` is the person who answers that number, if it is a direct line. */
  phones: [
    { number: '+94 777 774918', name: '' },
    { number: '+94 773 111937', name: 'Sachindra' },
    { number: '+94 701 550 666', name: 'Lakmal' },
  ],
  emails: ['sachindra@barco.lk', 'lakmal@barco.lk'],
  whatsapp: '', // digits only with country code, e.g. '94771234567'
  hours: '24/7',
  social: {
    linkedin: '',
    facebook: '',
  },
};

export const hasContact = () =>
  contact.phones.length > 0 || contact.emails.length > 0 || !!contact.whatsapp || contact.address.length > 0;

export const telHref = (number: string) => `tel:${number.replace(/[^+\d]/g, '')}`;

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
  /** Closing call to action, specific to the service. */
  cta: { title: string; body: string; label: string };
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: 'ocean-freight',
    status: 'confirmed',
    icon: 'ship',
    title: 'Ocean freight',
    summary:
      'Full container and shared container shipments, planned around your cargo, schedule and budget.',
    intro:
      'Sea freight is often a cost-effective option for moving larger cargo volumes. We help you choose between a full container and shared space, then coordinate the booking and the handovers on either side of the voyage.',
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
    cta: {
      title: 'Planning a sea shipment?',
      body: 'Tell us the cargo, the volume and the route. We will compare FCL and LCL options and come back to you.',
      label: 'Discuss an ocean shipment',
    },
    seoTitle: 'Ocean Freight Sri Lanka | FCL & LCL | BGL',
    seoDescription:
      'Ocean freight options for FCL and LCL cargo, coordinated around your route, timing and shipment requirements.',
  },
  {
    slug: 'air-freight',
    status: 'confirmed',
    icon: 'plane',
    title: 'Air freight',
    summary:
      'For urgent, time-sensitive or higher-value cargo, with options matched to how urgent the shipment is.',
    intro:
      'When time is the priority, air freight shortens the journey. We compare routings and service levels so you can balance speed against cost, and coordinate collection, handover and delivery.',
    includes: [
      'Airport-to-airport and door-to-door options',
      'Comparison of routings and service levels',
      'Guidance on packing, labelling and dimensions',
      'Coordination of collection and final delivery',
    ],
    goodFor: ['Urgent replenishment and samples', 'Higher-value consignments', 'Small, time-critical consignments'],
    questions: [
      'What are the weight and dimensions of the cargo?',
      'Is there a delivery deadline?',
      'Is there anything about the cargo or its packing we should know?',
    ],
    image: images.air,
    cta: {
      title: 'Need cargo moved quickly?',
      body: 'Share the weight, dimensions and deadline. We will compare routings and service levels for you.',
      label: 'Discuss an air shipment',
    },
    seoTitle: 'Air Freight Sri Lanka | BGL',
    seoDescription:
      'Air freight options for time-sensitive cargo, with routing and service levels matched to your delivery priorities.',
  },
  {
    slug: 'customs-clearance',
    status: 'confirmed',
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
      'Guidance on information commonly required for the clearance process',
    ],
    goodFor: ['First-time importers and exporters', 'Shipments with permits or special requirements', 'Businesses that want one point of contact'],
    questions: [
      'What is the product and its intended use?',
      'Which country is it coming from or going to?',
      'Do you already have the commercial documents?',
    ],
    image: images.officePlanning,
    cta: {
      title: 'Questions about your paperwork?',
      body: 'Tell us the product, the country and the documents you already have. We will tell you what else is needed.',
      label: 'Discuss your documentation',
    },
    seoTitle: 'Customs Clearance & Documentation Sri Lanka | BGL',
    seoDescription:
      'Help preparing and checking import and export documents, and arranging the customs clearance process for cargo moving through Sri Lanka.',
  },
  {
    slug: 'land-transport',
    status: 'confirmed',
    icon: 'truck',
    title: 'Land transport',
    summary:
      'Container and cargo haulage arranged between ports, airports, factories and warehouses.',
    intro:
      'The road leg often decides whether a shipment arrives on time. We arrange container and cargo haulage that connects your premises with ports, airports and warehouses, timed around the wider shipment plan.',
    includes: [
      'Arranging container and loose-cargo haulage',
      'Arranging collections from suppliers and deliveries to customers',
      'Scheduling that links with sea and air bookings',
      'Planning around loading and unloading windows',
    ],
    goodFor: ['Port and airport transfers', 'Factory and supplier collections', 'Onward delivery to your customer'],
    questions: [
      'Where should the cargo be collected and delivered?',
      'What type and size of vehicle does it need?',
      'Are there site access or timing restrictions?',
    ],
    image: images.truck,
    cta: {
      title: 'Need cargo collected or delivered?',
      body: 'Tell us the pick-up and delivery points, the cargo and any site restrictions. We will plan the road leg around the rest of the journey.',
      label: 'Discuss a road transfer',
    },
    seoTitle: 'Land Transport & Container Haulage Sri Lanka | BGL',
    seoDescription:
      'Container and cargo haulage arranged between ports, airports, factories and warehouses, timed around your sea and air bookings.',
  },
  {
    slug: 'warehousing-distribution',
    status: 'confirmed',
    icon: 'warehouse',
    title: 'Warehousing and distribution',
    summary:
      'Storage, handling and onward distribution arranged to suit your supply chain.',
    intro:
      'Sometimes goods need to wait between legs of their journey, or be split and sent onwards. We arrange warehousing and distribution based on your storage, handling and delivery requirements.',
    includes: [
      'Arranging short and longer-term storage',
      'Arranging receiving, handling and stock checks',
      'Arranging picking, packing and onward dispatch',
      'Coordination with inbound and outbound transport',
    ],
    goodFor: ['Stock held between shipments', 'Splitting consignments for several customers', 'Seasonal or project inventory'],
    questions: [
      'How much space, and for how long?',
      'How will the goods arrive, and how will they leave?',
      'Are there any handling or storage requirements we should know about?',
    ],
    image: images.warehouse,
    cta: {
      title: 'Need somewhere to hold your goods?',
      body: 'Tell us how much space you need, for how long, and how the goods will move in and out.',
      label: 'Discuss storage needs',
    },
    seoTitle: 'Warehousing & Distribution Sri Lanka | BGL',
    seoDescription:
      'Storage, handling and onward distribution arranged around your stock flow and delivery schedule.',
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
    status: 'confirmed',
    icon: 'garment',
    title: 'Apparel and textiles',
    summary: 'Fabrics, trims and finished garments moving to and from manufacturing.',
  },
  {
    slug: 'food-beverage',
    status: 'confirmed',
    icon: 'food',
    title: 'Food and beverage',
    summary: 'Packaged foods, ingredients and beverages for importers and exporters.',
  },
  {
    slug: 'agriculture-exports',
    status: 'confirmed',
    icon: 'leaf',
    title: 'Agricultural exports',
    // Product examples (tea, spices, coconut) removed until BGL confirms it has handled them.
    summary: 'Agricultural produce and processed goods heading to overseas buyers.',
  },
  {
    slug: 'retail-consumer',
    status: 'confirmed',
    icon: 'retail',
    title: 'Retail and consumer goods',
    summary: 'Stock for shops and online sellers, from supplier to shelf.',
  },
  {
    slug: 'industrial-machinery',
    status: 'confirmed',
    icon: 'machinery',
    title: 'Industrial equipment',
    summary: 'Machinery, components and materials for manufacturing and construction.',
  },
  {
    slug: 'automotive-parts',
    status: 'confirmed',
    icon: 'gear',
    title: 'Automotive parts',
    summary: 'Spare parts and accessories for distributors and workshops.',
  },
];

export const approach = {
  status: 'confirmed' as Status,
  title: 'How we work with you',
  intro: 'A clear three-step approach to every shipment, so you always know where things stand.',
  /** One-line version for pages other than Home, which carries the full steps. */
  summary: 'Our approach is simple: understand the requirement, discuss the options and coordinate the details.',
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
    body: 'Barco Global Logistics is a Sri Lankan freight forwarder helping importers, exporters and overseas partners plan and coordinate cargo by sea, air and road. Tell us what you are moving, where it needs to go and when it needs to arrive, and we will identify practical options.',
    primaryCta: 'Request a Quote',
    secondaryCta: 'Discuss Your Shipment',
    image: images.crane,
  },
  intro: {
    status: 'confirmed' as Status,
    title: 'Every shipment carries more than cargo.',
    body: [
      'Behind each consignment is a production schedule, a customer waiting at the other end and a business decision. We set out the practical ways to move it: route, mode, timing and paperwork.',
      'Then we manage the details with the carriers and partners involved, so you can concentrate on the opportunity the cargo represents.',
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
    // Change to experience-based wording only once BGL confirms work in every listed sector.
    title: 'Sectors we can support',
    intro: 'Examples of sectors we can support.',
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
  status: 'confirmed' as Status,
  title: 'About BGL',
  intro:
    'Barco Global Logistics (Pvt) Ltd is a freight and logistics company. We help businesses plan how their goods move, compare the options and coordinate the details along the way.',
  image: images.officePlanning,
  /**
   * "BGL at a glance" proof points. The panel stays hidden while this is
   * empty. Add only facts BGL has confirmed in writing, e.g. licence number
   * (with permission to display it), location, memberships, year established.
   */
  facts: [] as { label: string; value: string }[],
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
      title: 'Practical',
      body: 'Focused on workable options and what comes next for your business.',
    },
  ],
};

export const network = {
  status: 'confirmed' as Status,
  title: 'Global Network & Partnerships',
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
      body: 'Prompt, straightforward communication, careful handling of instructions and documents, and a team that treats your customer’s cargo with the same care we bring to every BGL shipment.',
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
        // Framed as company practice, not statutory rights. Counsel to confirm before approval.
        'As a matter of company practice, if you would like to see, correct or delete the personal information we hold about you, contact us using the details on our contact page.',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Visibility helpers                                                   */
/* ------------------------------------------------------------------ */

/** Live unless a build explicitly asks for the review version. */
export const siteMode: 'review' | 'live' =
  process.env.NEXT_PUBLIC_SITE_MODE === 'review' ? 'review' : 'live';

export const isReview = siteMode === 'review';

export const isVisible = (item: { status: Status }) => isReview || item.status === 'confirmed';

/** The privacy page, and every link to it, exists on the live site only once approved. */
export const privacyVisible = isReview || privacy.approved;

export const visibleServices = () => services.filter(isVisible);
export const visibleIndustries = () => industries.filter(isVisible);
export const getService = (slug: string) => visibleServices().find((s) => s.slug === slug);

// Falls back to the Vercel production domain, so canonical URLs are never a placeholder.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '');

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
