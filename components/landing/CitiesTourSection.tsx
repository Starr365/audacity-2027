'use client';

import type { CSSProperties } from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CITY_TOUR_COUNT } from '@/data/conference';

export function CitiesTourSection() {
  return (
    <SectionContainer id="cities" surface="sky" className="text-center">
      <SectionHeading text="Lagos is stop one of twelve" />
      <p>The Audacity Conference is going city to city. Lagos opens the tour.</p>

      <div
        aria-hidden="true"
        className="mx-auto mt-[30px] flex max-w-[560px] flex-wrap justify-center gap-2.5"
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
              className={`h-[34px] w-[34px] rounded-full ${
                isFirst
                  ? 'city-dot-first bg-brand-magenta opacity-100'
                  : 'city-dot-wave bg-brand-purple opacity-25'
              }`}
            />
          );
        })}
      </div>
    </SectionContainer>
  );
}
