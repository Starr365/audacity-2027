'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_REVEAL_DELAY, NAV_LINKS } from '@/data/conference';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={{ opacity: 0, y: -24, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: HERO_REVEAL_DELAY, type: 'spring' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-[1080px] flex-col items-center px-4 pt-3 sm:px-6 sm:pt-5"
    >
      {/* Desktop pill navbar */}
      <div className="pointer-events-auto hidden items-center justify-center gap-2 rounded-full border-2 border-brand-purple/15 bg-white/85 px-3 py-1.5 shadow-md backdrop-blur-md sm:inline-flex">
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

      {/* Mobile single-row compact bar + collapsible menu */}
      <div className="pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full border-2 border-brand-purple/15 bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-md sm:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-purple/10"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6l-12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <a
          href="#tickets"
          onClick={() => setMenuOpen(false)}
          className="rounded-full bg-brand-purple px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-brand-magenta"
        >
          Get ticket
        </a>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto mt-2 w-full rounded-3xl border-2 border-brand-purple/15 bg-white/95 p-2 shadow-lg backdrop-blur-md sm:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-center text-sm font-bold text-brand-purple transition-colors hover:bg-brand-purple/10 hover:text-brand-magenta"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
