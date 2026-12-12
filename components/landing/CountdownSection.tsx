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
    <div className="w-[clamp(70px,18vw,150px)] rounded-[20px] bg-white/[0.08] py-5">
      <span
        aria-label={`${value} ${label}`}
        className="block text-[clamp(2.2rem,8vw,4.8rem)] font-extrabold leading-[1.1] tabular-nums text-brand-sky"
      >
        {String(value).padStart(2, '0')}
      </span>
      <small className="text-[0.9rem] opacity-75">{label}</small>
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
      className="countdown-rings relative -mt-6 overflow-hidden bg-brand-purple pb-[90px] pt-[130px] text-center text-white"
    >
      <div className="relative z-[1] mx-auto max-w-[1080px] px-6">
        <SectionHeading text="Doors open in" />

        {remainingMs === null ? (
          <div className="mt-[30px] h-[150px]" />
        ) : (
          <div className="mt-[30px] flex justify-center gap-[clamp(10px,3vw,28px)]">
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
