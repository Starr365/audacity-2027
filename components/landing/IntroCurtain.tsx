'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const INTRO_PATHS = [
  { d: 'M4 44 L26 6 L36 6', stroke: '#3DBFEA' },
  { d: 'M14 44 L32 13 L38 13 L52 44', stroke: '#C92C86' },
  { d: 'M24 44 L36 24', stroke: '#F4A523' },
] as const;

export function IntroCurtain() {
  const [dismissed, setDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDismissed(true);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    document.body.style.overflow = dismissed ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0 }}
      animate={{ y: '-108%' }}
      transition={{ delay: 1.35, duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setDismissed(true)}
      className="fixed inset-0 z-[100] grid place-content-center justify-items-center gap-[18px] rounded-b-[50%_14vh] bg-brand-purple text-white"
    >
      <svg
        width="130"
        height="104"
        viewBox="0 0 60 48"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
      >
        {INTRO_PATHS.map((path, index) => (
          <motion.path
            key={path.d}
            d={path.d}
            stroke={path.stroke}
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ delay: 0.15 + index * 0.25, duration: 0.7 }}
          />
        ))}
      </svg>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-[1.1rem] font-bold"
      >
        The Audacity Conference 2027
      </motion.p>

      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 1.1, ease: 'easeInOut' }}
        className="block h-[5px] w-[180px] origin-left rounded-[5px] bg-gradient-to-r from-brand-sky via-brand-magenta to-brand-amber"
      />
    </motion.div>
  );
}
