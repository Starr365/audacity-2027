'use client';

import { BrandLogo } from '@/components/ui/BrandLogo';
import { INSTAGRAM_URL } from '@/data/conference';
import { getTicketUrl, handleTicketClick } from '@/lib/links';

export function Footer() {
  return (
    <footer className="bg-brand-ink py-[50px] text-center text-white">
      <div className="mx-auto max-w-[1080px] px-6">
        <BrandLogo size={36} />
        <p className="mb-1.5 mt-[18px]">Celebr8 Center HQ, Ikeja, Lagos · 23 January 2027</p>
        <p>
          <a
            href={getTicketUrl('footer')}
            onClick={handleTicketClick('footer')}
            className="text-brand-amber underline-offset-4 hover:underline"
          >
            Tickets on Selar
          </a>{' '}
          ·{' '}
          <a
            href={INSTAGRAM_URL}
            className="text-brand-amber underline-offset-4 hover:underline"
          >
            Instagram
          </a>
        </p>
      </div>
    </footer>
  );
}
