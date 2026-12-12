declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Pushes events to window.dataLayer, which Google Tag Manager / GA4 read.
 * Set NEXT_PUBLIC_GA_ID in .env.local to load Google Analytics (see app/layout.tsx).
 */
export function track(eventName: string, data: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...data });
}
