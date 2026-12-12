'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQ_ITEMS } from '@/data/conference';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <SectionContainer id="faq" surface="white" maxWidth="narrow">
      <SectionHeading text="Questions, answered" />

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.question}
              className={`rounded-[20px] border-2 transition-colors ${
                isOpen
                  ? 'border-brand-magenta bg-brand-cream/70'
                  : 'border-brand-purple/20 bg-white hover:border-brand-purple/50'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left text-base font-bold text-brand-purple sm:gap-5 sm:px-6 sm:py-5 sm:text-[1.15rem]"
              >
                <span>{item.question}</span>
                <i className="faq-icon" data-open={isOpen} aria-hidden="true" />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 pr-6 text-sm font-medium leading-relaxed text-brand-ink/85 sm:px-6 sm:pb-5 sm:pr-12 sm:text-base">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
