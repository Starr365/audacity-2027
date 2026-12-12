'use client';

import { motion, type MotionStyle } from 'framer-motion';
import { ActionButton } from '@/components/ui/ActionButton';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CITY_TOUR_COUNT } from '@/data/conference';
import { getTicketUrl, handleTicketClick } from '@/lib/links';

export function CitiesTourSection() {
  return (
    <SectionContainer id="cities" surface="sky" className="text-center">
      <SectionHeading
        text="Lagos is first—opening the road to other states"
        spacing="tight"
      />

      <p className="mx-auto max-w-[640px] text-base font-semibold leading-relaxed sm:text-lg md:text-[1.2rem]">
        Lagos opens stop #1 of our 12-city expansion tour, paving the way as The Audacity
        Conference expands into other states across Nigeria and beyond. Be in the room where it
        begins.
      </p>

      <div
        aria-hidden="true"
        className="mx-auto mt-6 flex max-w-[560px] flex-wrap justify-center gap-2.5"
      >
        {Array.from({ length: CITY_TOUR_COUNT }, (_, index) => {
          const isFirst = index === 0;
          const dotStyle = { '--dot-index': index } as MotionStyle;

          return (
            <motion.i
              key={index}
              style={dotStyle}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: index * 0.07 }}
              className={`h-7 w-7 rounded-full sm:h-[34px] sm:w-[34px] ${
                isFirst
                  ? 'city-dot-first bg-brand-magenta opacity-100'
                  : 'city-dot-wave bg-brand-purple opacity-25'
              }`}
            />
          );
        })}
      </div>

      <div className="mt-6">
        <ActionButton href={getTicketUrl('cities')} onClick={handleTicketClick('cities')}>
          Get your Lagos ticket
        </ActionButton>
      </div>
    </SectionContainer>
  );
}
