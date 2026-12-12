// Pushes events to window.dataLayer, which Google Tag Manager / GA4 read.
// Set NEXT_PUBLIC_GA_ID in .env.local to load Google Analytics (see layout.js).
export function track(name, data = {}) {
  if (typeof window === 'undefined') return;
  (window.dataLayer = window.dataLayer || []).push({ event: name, ...data });
}
