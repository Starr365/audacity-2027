'use client';

import { useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { PersonCard } from '@/components/ui/PersonCard';
import type { Speaker } from '@/types/conference';

interface MobileCardDeckProps {
  speakers: Speaker[];
  aspectClassName?: string;
}

export function MobileCardDeck({
  speakers,
  aspectClassName = 'aspect-[3/4]',
}: MobileCardDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = speakers.length;

  const advanceCard = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y < -45 || info.velocity.y < -280) {
      advanceCard();
    }
  };

  // Order speakers starting from the active front card so z-index & peek offsets stay crisp.
  const orderedStack = speakers.map((_, offset) => {
    const speakerIndex = (activeIndex + offset) % total;
    return { speaker: speakers[speakerIndex], offset, speakerIndex };
  });

  return (
    <div className="sm:hidden">
      <div className="relative mx-auto w-full max-w-[300px] pb-8">
        <div className={`relative w-full ${aspectClassName}`}>
          <AnimatePresence initial={false} mode="popLayout">
            {orderedStack.map(({ speaker, offset }) => {
              const isFront = offset === 0;
              const rotate = isFront ? 0 : offset % 2 === 1 ? 3 : -3;

              return (
                <motion.div
                  key={speaker.name}
                  style={{
                    zIndex: total - offset,
                    transformOrigin: '50% 80%',
                  }}
                  initial={
                    isFront
                      ? { scale: 0.94, y: 16, opacity: 0.9 }
                      : { scale: 1 - offset * 0.05, y: offset * 14, rotate, opacity: 1 }
                  }
                  animate={{
                    scale: 1 - offset * 0.05,
                    y: offset * 14,
                    rotate,
                    opacity: offset > 2 ? 0 : 1,
                  }}
                  exit={{
                    y: -240,
                    opacity: 0,
                    scale: 0.92,
                    rotate: -4,
                    transition: { duration: 0.25, ease: 'easeIn' },
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  drag={isFront ? 'y' : false}
                  dragConstraints={{ top: -160, bottom: 24 }}
                  dragElastic={0.35}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  className={`absolute inset-0 touch-none ${
                    isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  <PersonCard
                    speaker={speaker}
                    aspectClassName={aspectClassName}
                    disableMotion
                    className="h-full w-full shadow-[0_18px_36px_-14px_rgba(27,15,38,0.45)]"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-1 flex items-center justify-center gap-3">
        <div className="flex items-center gap-1.5" aria-label="Speaker card pagination">
          {speakers.map((speaker, index) => (
            <button
              key={speaker.name}
              type="button"
              aria-label={`Show ${speaker.name}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === activeIndex ? 'w-6 bg-brand-magenta' : 'w-2 bg-brand-purple/25'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={advanceCard}
          className="inline-flex items-center gap-1 rounded-full border border-brand-purple/20 bg-white px-3 py-1 text-xs font-bold text-brand-purple shadow-xs"
        >
          Swipe up
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </div>
  );
}
