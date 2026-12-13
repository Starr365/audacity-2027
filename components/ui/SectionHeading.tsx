'use client';

import { motion, type Variants } from 'framer-motion';

interface SectionHeadingProps {
  text: string;
  spacing?: 'tight' | 'normal';
  className?: string;
}

const headingVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const wordVariants: Variants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.2, 0.8, 0.2, 1],
    },
  },
};

export function SectionHeading({
  text,
  spacing = 'normal',
  className = '',
}: SectionHeadingProps) {
  const words = text.split(' ');
  const marginClass = spacing === 'tight' ? 'mb-1' : 'mb-4';

  return (
    <motion.h2
      variants={headingVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`${marginClass} text-[clamp(2rem,5vw,3.4rem)] leading-[1.02] ${className}`}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.06em] align-bottom"
        >
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
