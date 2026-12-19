'use client';

import { motion } from 'framer-motion';
import { MobileCardDeck } from '@/components/ui/MobileCardDeck';
import { PersonCard } from '@/components/ui/PersonCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ABOUT_SPEAKERS } from '@/data/conference';

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      surface="cream"
      innerClassName="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12"
    >
      <div>
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mb-2 inline-block rounded-full bg-brand-magenta/10 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-magenta"
        >
          About the Conference
        </motion.span>

        <SectionHeading text="The Audacity Conference 2027: Building Success Systems" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="space-y-4 border-l-4 border-brand-magenta pl-4 text-base font-semibold leading-relaxed text-brand-ink/90 sm:pl-5 sm:text-lg md:text-[1.2rem]"
        >
          <p>
            Desire alone isn’t enough. On 23 January 2027 at Celebr8 Center HQ, Ikeja, Lagos, host{' '}
            <strong className="font-extrabold text-brand-purple">Olushola Olaleye</strong> and
            co-host{' '}
            <strong className="font-extrabold text-brand-purple">Debola Deji-Kurunmi</strong>{' '}
            convene builders, leaders, and ambitious minds around one focus: building systems that
            keep producing results.
          </p>
          <p>
            Whether you’re an entrepreneur scaling a venture, a career professional, or a student,
            you’ll leave with repeatable frameworks for execution, leadership, and lasting growth.
          </p>
        </motion.div>
      </div>

      <div>
        <MobileCardDeck speakers={ABOUT_SPEAKERS} aspectClassName="aspect-[3/4.2]" />

        <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:ml-auto lg:w-full lg:max-w-[340px] lg:grid-cols-1">
          {ABOUT_SPEAKERS.map((speaker) => (
            <PersonCard
              key={speaker.name}
              speaker={speaker}
              aspectClassName="aspect-[4/4.5]"
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
