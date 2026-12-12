import type {
  EventMetric,
  FaqItem,
  GalleryMoment,
  HeroFact,
  NavLink,
  SocialLink,
  Speaker,
  TicketTier,
} from '@/types/conference';

/** Seconds the opening curtain takes before the hero entrance sequence starts. */
export const HERO_REVEAL_DELAY = 1.9;

/** Target event timestamp: 23 January 2027, 8:00 AM WAT. */
export const EVENT_TARGET_MS = new Date('2027-01-23T08:00:00+01:00').getTime();

export const SPONSOR_EMAIL = 'sponsors@theaudacityconference.com';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/theaudacity.conference/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@the_olushola',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://web.facebook.com/people/The-Olushola/100081910939164/',
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Partners', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_FACTS: HeroFact[] = [
  { id: 'cal', label: '23 January 2027', accentColor: 'var(--magenta)' },
  { id: 'clock', label: '8:00 AM', accentColor: 'var(--sky)' },
  { id: 'pin', label: 'Celebr8 Center HQ, Ikeja, Lagos', accentColor: 'var(--amber)' },
];

export const MARQUEE_PRIMARY = 'The Audacity Conference 2027 ';
export const MARQUEE_SECONDARY = 'Be Bold. Be Daring. Be Swift. ';

export const ABOUT_SPEAKERS: Speaker[] = [
  {
    name: 'Olushola Olaleye',
    role: 'Host',
    photo: '/people/olushola.jpg',
    accentColor: 'var(--purple)',
  },
  {
    name: 'Debola Deji-Kurunmi',
    role: 'Co-host',
    photo: '/people/debola.jpg',
    accentColor: 'var(--magenta)',
  },
];

export const LAST_YEAR_METRICS: EventMetric[] = [
  {
    value: '8,000+',
    label: 'Registrations in under 24 hours of launch',
    accentColor: 'var(--magenta)',
  },
  {
    value: '1,000s',
    label: 'Founders, creatives & professionals in Lagos + online',
    accentColor: 'var(--sky)',
  },
  {
    value: '3',
    label: 'Keynote powerhouses alongside host Olushola Olaleye',
    accentColor: 'var(--amber)',
  },
];

export const LAST_YEAR_SPEAKERS: Speaker[] = [
  {
    name: 'Mrs Ibukun Awosika',
    role: 'Speaker',
    photo: '/people/ibukun.jpg',
    accentColor: 'var(--plum)',
  },
  {
    name: 'Apostle Emmanuel Iren',
    role: 'Speaker',
    photo: '/people/iren.jpg',
    accentColor: 'var(--magenta)',
  },
  {
    name: 'TriciaBiz',
    role: 'Speaker',
    photo: '/people/triciabiz.jpg',
    accentColor: 'var(--sky)',
  },
];

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'general',
    name: 'General access',
    price: '₦12,000',
    perks: [
      'All conference sessions',
      'Standard seating',
      'Exhibition and partner booths',
      'General networking area',
    ],
    ctaLabel: 'Buy general access',
  },
  {
    id: 'prime',
    name: 'Prime / Premium',
    price: '₦60,000',
    perks: [
      'Everything in General access',
      'Reserved seating closer to the stage',
      'Priority check-in',
      'Complimentary refreshments',
    ],
    ctaLabel: 'Buy prime',
    featured: true,
  },
];

// Drop photos in public/gallery/1.jpg ... 6.jpg. Until then, branded tiles show.
export const GALLERY_MOMENTS: GalleryMoment[] = [
  { title: 'The room', accentColor: 'var(--purple)', imageSrc: '/gallery/1.jpg' },
  { title: 'On stage', accentColor: 'var(--magenta)', imageSrc: '/gallery/2.jpg' },
  { title: 'Networking', accentColor: 'var(--sky)', imageSrc: '/gallery/3.jpg' },
  { title: 'Q&A', accentColor: 'var(--amber)', imageSrc: '/gallery/4.jpg' },
  { title: 'Backstage', accentColor: 'var(--plum)', imageSrc: '/gallery/5.jpg' },
  { title: 'After the talks', accentColor: 'var(--magenta)', imageSrc: '/gallery/6.jpg' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'When and where is The Audacity Conference 2027?',
    answer:
      'Saturday, 23 January 2027 at Celebr8 Center HQ, Ikeja, Lagos. Doors open at 8:00 AM WAT—arrive early for check-in, networking, and exhibition booths.',
  },
  {
    question: 'What is "Building Success Systems" all about?',
    answer:
      'This year moves beyond hype and motivation into practical, repeatable systems for business execution, leadership, career clarity, and sustainable growth.',
  },
  {
    question: 'Who is hosting and speaking at the Lagos edition?',
    answer:
      'The Audacity Conference 2027 is hosted by Olushola Olaleye alongside co-host Debola Deji-Kurunmi (DDK), bringing together leaders, builders, and practitioners in one room.',
  },
  {
    question: 'Who should attend?',
    answer:
      'Entrepreneurs, founders, career professionals, creatives, and students who want clear frameworks and real-world accountability to turn ambition into consistent results.',
  },
  {
    question: 'What is the difference between General Access (₦12,000) and Prime / Premium (₦60,000)?',
    answer:
      'General Access includes all conference sessions, standard seating, partner booths, and general networking. Prime / Premium adds reserved seating closer to the stage, priority check-in, and complimentary refreshments.',
  },
  {
    question: 'How do I receive my ticket after payment?',
    answer:
      'Tickets are processed securely on Selar. Once your payment is confirmed, your ticket confirmation and full event entry details are sent straight to your email.',
  },
  {
    question: 'Will The Audacity Conference come to other states or cities?',
    answer:
      'Yes. Lagos is stop #1 of our 12-city expansion tour, opening the way for upcoming editions across other Nigerian states and beyond.',
  },
];

export const CITY_TOUR_COUNT = 12;
