import { track } from './track';
import type { TrackLocation } from '@/types/conference';

const SELAR_CHECKOUT_URL = 'https://selar.com/0q94e9475g';

export function getTicketUrl(location: TrackLocation): string {
  return `${SELAR_CHECKOUT_URL}?utm_source=website&utm_medium=cta&utm_content=${location}`;
}

export function handleTicketClick(location: TrackLocation): () => void {
  return () => track('buy_click', { location });
}
