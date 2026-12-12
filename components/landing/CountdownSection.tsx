'use client';

import { useEffect, useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EVENT_TARGET_MS } from '@/data/conference';

interface CountdownCellProps {
  value: number;
  label: string;
}

function CountdownCell({ value, label }: CountdownCellProps) {
  return (
    <div className="w-full rounded-[16px] bg-white/[0.08] py-3.5 sm:w-[clamp(100px,18vw,150px)] sm:rounded-[20px] sm:py-5">
      <span
        aria-label={`${value} ${label}`}
        className="block text-[clamp(1.65rem,7vw,4.8rem)] font-extrabold leading-[1.1] tabular-nums text-brand-sky"
      >
        {String(value).padStart(2, '0')}
      </span>
      <small className="text-xs opacity-75 sm:text-[0.9rem]">{label}</small>
    </div>
  );
}

export function CountdownSection() {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    const updateRemaining = () => {
      setRemainingMs(Math.max(0, EVENT_TARGET_MS - Date.now()));
    };
    updateRemaining();
    const timer = setInterval(updateRemaining, 1000);
    return () => clearInterval(timer);
  }, []);

  const totalSeconds = remainingMs === null ? 0 : Math.floor(remainingMs / 1000);

  return (
    <section
      id="countdown"
      className="countdown-rings relative -mt-6 overflow-hidden bg-brand-purple pb-16 pt-24 text-center text-white sm:pb-[90px] sm:pt-[130px]"
    >
      <div className="relative z-[1] mx-auto max-w-[1080px] px-6">
        <SectionHeading text="Doors open in" />

        {remainingMs === null ? (
          <div className="mt-[30px] h-[150px]" />
        ) : (
          <div className="mt-6 grid grid-cols-4 gap-2 sm:mt-[30px] sm:flex sm:justify-center sm:gap-[clamp(14px,3vw,28px)]">
            <CountdownCell value={Math.floor(totalSeconds / 86400)} label="days" />
            <CountdownCell value={Math.floor(totalSeconds / 3600) % 24} label="hours" />
            <CountdownCell value={Math.floor(totalSeconds / 60) % 60} label="minutes" />
            <CountdownCell value={totalSeconds % 60} label="seconds" />
          </div>
        )}
      </div>
    </section>
  );
}
