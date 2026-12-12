'use client';

import { motion } from 'framer-motion';
import { ActionButton } from '@/components/ui/ActionButton';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SPONSOR_EMAIL } from '@/data/conference';

export function SponsorsSection() {
  const sponsorMailto = `mailto:${SPONSOR_EMAIL}?subject=Sponsoring%20Audacity%20Conference%202027`;

  return (
    <SectionContainer id="sponsors" surface="cream">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12">
        <div>
          <SectionHeading text="Partner with us" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="space-y-4 text-base font-semibold leading-relaxed text-brand-ink/90 sm:text-lg"
          >
            <p>
              Align your brand with a room full of ambitious founders, creatives, and emerging
              leaders building sustainable success systems.
            </p>
            <p className="text-base font-medium text-brand-ink/80">
              For Sponsorship Details, Contact:{' '}
              <a
                href={sponsorMailto}
                className="break-words font-bold text-brand-purple underline decoration-brand-magenta decoration-2 underline-offset-4 hover:text-brand-magenta"
              >
                {SPONSOR_EMAIL}
              </a>
            </p>
          </motion.div>

          <div className="mt-5">
            <ActionButton href={sponsorMailto} variant="amber">
              Become a partner
            </ActionButton>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          className="grid place-items-center rounded-[26px] border-[3px] border-brand-purple bg-white p-7 text-center shadow-[6px_6px_0_var(--amber)] sm:rounded-[30px] sm:p-10 sm:shadow-[10px_10px_0_var(--amber)]"
        >
          <BrandLogo size={56} />
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-brand-purple/75">
            Lagos 2027 · Official Partnerships
          </p>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
