'use client';

import { BrandLogo } from '@/components/ui/BrandLogo';
import { SOCIAL_LINKS } from '@/data/conference';
import { getTicketUrl, handleTicketClick } from '@/lib/links';
import type { SocialLink } from '@/types/conference';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  if (id === 'instagram') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (id === 'youtube') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-ink py-[50px] text-center text-white">
      <div className="mx-auto max-w-[1080px] px-6">
        <BrandLogo size={36} />
        <p className="mb-2 mt-[18px]">Celebr8 Center HQ, Ikeja, Lagos · 23 January 2027</p>
        <p>
          <a
            href={getTicketUrl('footer')}
            onClick={handleTicketClick('footer')}
            className="font-semibold text-brand-amber underline-offset-4 hover:underline"
          >
            Tickets on Selar
          </a>
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-brand-amber transition-colors hover:border-brand-amber hover:bg-brand-amber hover:text-brand-ink"
            >
              <SocialIcon id={social.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
