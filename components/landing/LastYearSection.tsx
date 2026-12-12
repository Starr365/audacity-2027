'use client';

import { motion } from 'framer-motion';
import { MobileCardDeck } from '@/components/ui/MobileCardDeck';
import { PersonCard } from '@/components/ui/PersonCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LAST_YEAR_METRICS, LAST_YEAR_SPEAKERS } from '@/data/conference';

export function LastYearSection() {
  return (
    <SectionContainer id="last-year" surface="white">
      <motion.span
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
        className="mb-2 inline-block rounded-full bg-brand-purple/10 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-purple"
      >
        2026 Recap · 24 January 2026
      </motion.span>

      <SectionHeading
        text="Last Year (2026): Fearless — Turning Bold Ideas into Breakthroughs"
        spacing="tight"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="mb-5 max-w-[680px] text-base font-semibold leading-relaxed text-brand-ink/90 sm:text-lg md:text-[1.2rem]"
      >
        What began as Olushola Olaleye’s milestone 30th-birthday gathering in Lagos sparked a
        high-impact movement—pulling massive momentum online and uniting founders, creatives, and
        professionals in the room and worldwide.
      </motion.p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {LAST_YEAR_METRICS.map((metric, index) => (
          <motion.div
            key={metric.value}
            style={{ borderTopColor: metric.accentColor }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-[22px] border-t-[6px] bg-brand-cream p-5 sm:p-6"
          >
            <strong className="block text-[2.4rem] font-extrabold leading-none text-brand-purple">
              {metric.value}
            </strong>
            <p className="mt-2 font-semibold text-brand-ink/85">{metric.label}</p>
          </motion.div>
        ))}
      </div>

      <MobileCardDeck speakers={LAST_YEAR_SPEAKERS} />

      <div className="hidden gap-[18px] sm:grid sm:grid-cols-3">
        {LAST_YEAR_SPEAKERS.map((speaker) => (
          <PersonCard key={speaker.name} speaker={speaker} />
        ))}
      </div>
    </SectionContainer>
  );
}
