export type TrackLocation = 'hero' | 'general' | 'prime' | 'footer' | 'navbar' | 'cities';

export type BrandColorVar =
  | 'var(--purple)'
  | 'var(--plum)'
  | 'var(--magenta)'
  | 'var(--sky)'
  | 'var(--amber)';

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'facebook';
  label: string;
  href: string;
}

export interface HeroFact {
  id: 'cal' | 'clock' | 'pin';
  label: string;
  accentColor: BrandColorVar;
}

export interface Speaker {
  name: string;
  role: string;
  photo?: string;
  accentColor: BrandColorVar;
}

export interface EventMetric {
  value: string;
  label: string;
  accentColor: BrandColorVar;
}

export interface TicketTier {
  id: 'general' | 'prime';
  name: string;
  price: string;
  perks: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface GalleryMoment {
  title: string;
  accentColor: BrandColorVar;
  imageSrc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DailyTrafficPoint {
  label: string;
  visitors: number;
  clicks: number;
}

export interface TrafficSource {
  name: string;
  percentage: number;
  color: string;
}

export interface CityShare {
  name: string;
  percentage: number;
}

export interface FunnelStep {
  label: string;
  count: number;
  color: string;
}
