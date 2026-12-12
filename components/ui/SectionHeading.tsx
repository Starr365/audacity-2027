'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  text: string;
  spacing?: 'tight' | 'normal';
  className?: string;
}

export function SectionHeading({
  text,
  spacing = 'normal',
  className = '',
}: SectionHeadingProps) {
  const words = text.split(' ');
  const marginClass = spacing === 'tight' ? 'mb-1' : 'mb-4';

  return (
    <h2
      className={`${marginClass} text-[clamp(2rem,5vw,3.4rem)] leading-[1.02] ${className}`}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.06em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{
              duration: 0.65,
              delay: index * 0.05,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
