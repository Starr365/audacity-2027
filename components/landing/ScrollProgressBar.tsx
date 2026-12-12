'use client';

import { motion, useScroll } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-50 h-[5px] origin-left bg-gradient-to-r from-brand-sky via-brand-magenta to-brand-amber"
    />
  );
}
