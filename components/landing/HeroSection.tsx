'use client';

import type { CSSProperties, MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'framer-motion';
import { ActionButton } from '@/components/ui/ActionButton';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { HERO_FACTS, HERO_REVEAL_DELAY } from '@/data/conference';
import { getTicketUrl, handleTicketClick } from '@/lib/links';
import type { HeroFact } from '@/types/conference';

const HERO_ARCS = [
  { x: 0, y: 150, r: 330, color: 'var(--magenta)', angle: 20, delay: '1.7s' },
  { x: 1200, y: 120, r: 310, color: 'var(--sky)', angle: 200, delay: '1.95s' },
  { x: 0, y: 700, r: 320, color: 'var(--plum)', angle: 300, delay: '2.2s' },
  { x: 1200, y: 720, r: 300, color: 'var(--amber)', angle: 110, delay: '2.45s' },
] as const;

const BURST_COLORS = ['#C92C86', '#3DBFEA', '#F4A523', '#6A2490'] as const;

const FLOATING_ORBS = [
  { size: 96, color: '#C92C86', x: '9%', y: '64%', depth: 70, duration: '7s' },
  { size: 64, color: '#3DBFEA', x: '84%', y: '28%', depth: -90, duration: '5.5s' },
  { size: 46, color: '#F4A523', x: '72%', y: '76%', depth: 55, duration: '6.5s' },
] as const;

function HeroArcs() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1200 820"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {HERO_ARCS.map((arc, index) => {
        const arcStyle = {
          '--angle': `${arc.angle}deg`,
          '--delay': arc.delay,
          '--origin-x': `${arc.x}px`,
          '--origin-y': `${arc.y}px`,
        } as CSSProperties;

        return (
          <circle
            key={index}
            className="hero-arc"
            cx={arc.x}
            cy={arc.y}
            r={arc.r}
            pathLength="1"
            stroke={arc.color}
            style={arcStyle}
          />
        );
      })}
    </svg>
  );
}

interface FloatingOrbProps {
  size: number;
  color: string;
  x: string;
  y: string;
  depth: number;
  duration: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

function FloatingOrb({
  size,
  color,
  x,
  y,
  depth,
  duration,
  mouseX,
  mouseY,
}: FloatingOrbProps) {
  const translateX = useTransform(mouseX, (value) => value * depth);
  const translateY = useTransform(mouseY, (value) => value * depth);

  return (
    <motion.i
      aria-hidden="true"
      className="pointer-events-none absolute z-0 opacity-60 sm:opacity-100"
      style={{ left: x, top: y, x: translateX, y: translateY }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: HERO_REVEAL_DELAY + 1.2, type: 'spring' }}
    >
      <b
        className="orb-bob block rounded-full shadow-[0_24px_40px_-14px_rgba(63,21,89,0.5)]"
        style={{
          width: size,
          height: size,
          animationDuration: duration,
          background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.85) 0, ${color} 42%, rgba(27,15,38,0.45) 100%)`,
        }}
      />
    </motion.i>
  );
}

interface TitlePlateProps {
  text: string;
  direction: -1 | 1;
  delay: number;
  className: string;
}

function TitlePlate({ text, direction, delay, className }: TitlePlateProps) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{
        clipPath: direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
      }}
      animate={{ clipPath: 'inset(-40% -10% -40% -10%)' }}
      transition={{ delay, duration: 0.7, ease: [0.77, 0, 0.18, 1] }}
      className={`inline-block rounded-[16px] px-[0.5em] pb-[0.16em] pt-[0.08em] text-[clamp(2.5rem,11.5vw,7.5rem)] font-extrabold leading-none tracking-[-0.035em] shadow-[0_18px_40px_-18px_rgba(63,21,89,0.5)] sm:rounded-[18px] ${className}`}
    >
      {[...text].map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ y: -260, rotate: index % 2 ? 28 : -28, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 190,
            damping: 10,
            delay: delay + 0.3 + index * 0.07,
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

function ConfettiBurst({ delay }: { delay: number }) {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0" aria-hidden="true">
      <motion.b
        className="absolute -left-[30px] -top-[30px] h-[60px] w-[60px] rounded-full border-4 border-brand-magenta"
        initial={{ scale: 0, opacity: 0.6 }}
        animate={{ scale: 9, opacity: 0 }}
        transition={{ delay, duration: 1.3, ease: 'easeOut' }}
      />
      {Array.from({ length: 22 }, (_, index) => {
        const angle = (index / 22) * Math.PI * 2;
        const distance = 170 + (index % 3) * 70;
        return (
          <motion.i
            key={index}
            className="absolute -left-2 -top-2 h-4 w-4 rounded-full"
            style={{ backgroundColor: BURST_COLORS[index % BURST_COLORS.length] }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance * 0.7,
              scale: [0, 1.4, 0],
              opacity: [1, 1, 0],
            }}
            transition={{ delay, duration: 1.15, ease: 'easeOut' }}
          />
        );
      })}
    </span>
  );
}

function FactIcon({ id }: { id: HeroFact['id'] }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="box-content flex-none rounded-full p-[7px] text-brand-purple"
      style={{ backgroundColor: 'var(--chip-accent)' }}
    >
      {id === 'cal' && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </>
      )}
      {id === 'clock' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {id === 'pin' && (
        <>
          <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </>
      )}
    </svg>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const arcOffsetY = useTransform(scrollY, [0, 800], [0, 180]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    mouseX.set(event.clientX / window.innerWidth - 0.5);
    mouseY.set(event.clientY / window.innerHeight - 0.5);
  };

  return (
    <header
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden text-center"
    >
      <motion.div className="absolute inset-0" style={{ y: arcOffsetY }}>
        <HeroArcs />
      </motion.div>

      {FLOATING_ORBS.map((orb) => (
        <FloatingOrb
          key={`${orb.x}-${orb.y}`}
          {...orb}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      ))}

      <div className="relative z-[1] mx-auto flex w-full max-w-[1080px] flex-1 flex-col items-center justify-center px-5 pb-14 pt-24 sm:px-6 sm:pb-[70px] sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: HERO_REVEAL_DELAY, type: 'spring' }}
        >
          <BrandLogo />
        </motion.div>

        <h1
          aria-label="Building Success Systems"
          className="relative mb-[26px] mt-[34px] grid justify-items-center gap-2.5"
        >
          <span className="relative inline-block">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4, y: 12, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -6 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 14,
                delay: HERO_REVEAL_DELAY + 1.8,
              }}
              className="mb-1.5 block text-center text-[clamp(1.1rem,4.2vw,1.85rem)] font-extrabold uppercase tracking-[0.14em] text-brand-purple sm:absolute sm:-left-10 sm:-top-7 sm:mb-0 md:-left-16 md:-top-8"
            >
              Building
            </motion.span>
            <TitlePlate
              text="Success"
              direction={-1}
              delay={HERO_REVEAL_DELAY + 0.2}
              className="bg-brand-sky text-brand-purple"
            />
          </span>
          <TitlePlate
            text="Systems"
            direction={1}
            delay={HERO_REVEAL_DELAY + 0.7}
            className="bg-brand-magenta text-white md:ml-[8vw]"
          />
          <ConfettiBurst delay={HERO_REVEAL_DELAY + 1.75} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: HERO_REVEAL_DELAY + 1.95 }}
          className="mx-auto mb-7 max-w-[520px] text-[1.1rem]"
        >
          Don’t just desire success. Build the systems that make it possible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: HERO_REVEAL_DELAY + 2.1 }}
        >
          <div className="mb-[30px] flex flex-wrap justify-center gap-3 font-semibold">
            {HERO_FACTS.map((fact, index) => (
              <motion.span
                key={fact.id}
                style={
                  {
                    '--chip-accent': fact.accentColor,
                    boxShadow: `5px 5px 0 ${fact.accentColor}`,
                  } as MotionStyle
                }
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 160,
                  damping: 12,
                  delay: HERO_REVEAL_DELAY + 2.2 + index * 0.12,
                }}
                className="inline-flex max-w-full items-center gap-2 rounded-full border-[3px] border-brand-purple bg-white px-4 py-2 text-sm font-bold text-brand-purple sm:gap-2.5 sm:py-2.5 sm:pl-3 sm:pr-5 sm:text-base"
              >
                <FactIcon id={fact.id} />
                {fact.label}
              </motion.span>
            ))}
          </div>

          <ActionButton href={getTicketUrl('hero')} onClick={handleTicketClick('hero')}>
            Get your ticket
          </ActionButton>
        </motion.div>
      </div>
    </header>
  );
}
