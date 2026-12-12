import type { CityShare, DailyTrafficPoint, TrafficSource } from '@/types/conference';

// SAMPLE DATA for the pitch. Replace with real numbers from GA4 / your analytics source.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function seededNoise(index: number): number {
  const x = Math.sin(index * 97.3) * 10000;
  return x - Math.floor(x);
}

export const SAMPLE_DAYS: DailyTrafficPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 11, 12 + i);
  const visitors = Math.round(90 + i * 8 + seededNoise(i) * 80);
  const clicks = Math.round(visitors * (0.17 + seededNoise(i + 40) * 0.09));

  return {
    label: `${date.getDate()} ${MONTHS[date.getMonth()]}`,
    visitors,
    clicks,
  };
});

export const TRAFFIC_SOURCES: TrafficSource[] = [
  { name: 'Instagram', percentage: 41, color: 'var(--magenta)' },
  { name: 'WhatsApp', percentage: 24, color: 'var(--sky)' },
  { name: 'Direct', percentage: 14, color: 'var(--purple)' },
  { name: 'X', percentage: 9, color: 'var(--amber)' },
  { name: 'Google', percentage: 7, color: 'var(--plum)' },
  { name: 'Other', percentage: 5, color: '#9a8fa6' },
];

export const TOP_CITIES: CityShare[] = [
  { name: 'Lagos', percentage: 58 },
  { name: 'Abuja', percentage: 11 },
  { name: 'Ibadan', percentage: 8 },
  { name: 'Port Harcourt', percentage: 6 },
  { name: 'Outside Nigeria', percentage: 9 },
];
