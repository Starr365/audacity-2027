'use client';

import { motion } from 'framer-motion';
import { HERO_REVEAL_DELAY, NAV_LINKS } from '@/data/conference';

export function Navbar() {
  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={{ opacity: 0, y: -24, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: HERO_REVEAL_DELAY, type: 'spring' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-[1080px] justify-center px-4 pt-4 sm:px-6 sm:pt-5"
    >
      <div className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1 rounded-full border-2 border-brand-purple/15 bg-white/85 px-3 py-1.5 shadow-md backdrop-blur-md sm:gap-2">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-brand-purple transition-colors hover:bg-brand-purple/10 hover:text-brand-magenta"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#tickets"
          className="ml-1 rounded-full bg-brand-purple px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-brand-magenta"
        >
          Get ticket
        </a>
      </div>
    </motion.nav>
  );
}
