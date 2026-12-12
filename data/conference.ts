import type {
  FaqItem,
  GalleryMoment,
  HeroFact,
  NavLink,
  Speaker,
  SponsorTier,
  TicketTier,
} from '@/types/conference';

/** Seconds the opening curtain takes before the hero entrance sequence starts. */
export const HERO_REVEAL_DELAY = 1.9;

/** Target event timestamp: 23 January 2027, 8:00 AM WAT. */
export const EVENT_TARGET_MS = new Date('2027-01-23T08:00:00+01:00').getTime();

// TODO: replace with the organisers' real address.
export const SPONSOR_EMAIL = 'sponsors@example.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/the_olushola';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: '2026', href: '#last-year' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Partners', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_FACTS: HeroFact[] = [
  { id: 'cal', label: '23 January 2027', accentColor: 'var(--magenta)' },
  { id: 'clock', label: '8:00 AM', accentColor: 'var(--sky)' },
  { id: 'pin', label: 'Celebr8 Center HQ, Ikeja, Lagos', accentColor: 'var(--amber)' },
];

export const MARQUEE_PRIMARY = 'Success Systems Fearless Audacity Lagos 2027 ';
export const MARQUEE_SECONDARY = 'Build the systems. Make it possible. Lagos 2027. ';

export const ABOUT_SPEAKERS: Speaker[] = [
  {
    name: 'Olushola Olaleye',
    role: 'Host',
    photo: '/people/olushola.jpg',
    accentColor: 'var(--purple)',
  },
  {
    name: 'Debola Deji-Kurunmi',
    role: 'Guest',
    photo: '/people/debola.jpg',
    accentColor: 'var(--magenta)',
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

export const PAST_PARTNERS: string[] = [
  'Toptier',
  'Ecobank Business',
  'Echelon Strategy',
  'Me Branding You',
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    title: 'Title partner',
    description: 'Headline branding on stage, screens and the website, plus a speaking slot.',
    accentColor: 'var(--magenta)',
  },
  {
    title: 'Session partner',
    description: 'Your name on a session, a logo on the schedule and a mention to the online audience.',
    accentColor: 'var(--sky)',
  },
  {
    title: 'Exhibition partner',
    description: 'A booth in front of attendees who are there to meet and learn.',
    accentColor: 'var(--amber)',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'When and where is it?',
    answer: 'Saturday 23 January 2027 at Celebr8 Center HQ, Ikeja, Lagos. Doors open at 8:00 AM.',
  },
  {
    question: 'Who is it for?',
    answer:
      'Students, entrepreneurs, career professionals and anyone who wants to be more intentional about their growth.',
  },
  {
    question: 'What is the difference between the two tickets?',
    answer:
      'General access covers every session, the exhibition and the networking area. Prime adds reserved seating near the stage, priority check-in and complimentary refreshments.',
  },
  {
    question: 'How do I get my ticket?',
    answer:
      'Tickets are sold on Selar. Pick a category, pay, and the full event information is sent to you after purchase.',
  },
  {
    question: 'Is this the only city?',
    answer:
      'Lagos is the first stop in a 12-city Audacity Conference expansion. More cities will be announced.',
  },
];

export const CITY_TOUR_COUNT = 12;
