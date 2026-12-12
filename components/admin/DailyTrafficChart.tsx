'use client';

import { motion } from 'framer-motion';
import type { DailyTrafficPoint } from '@/types/conference';

interface DailyTrafficChartProps {
  days: DailyTrafficPoint[];
  maxVisitors: number;
}

export function DailyTrafficChart({ days, maxVisitors }: DailyTrafficChartProps) {
  return (
    <section className="mb-5 rounded-[28px] bg-white p-7">
      <h2 className="mb-[18px] text-[1.25rem] tracking-[-0.01em]">
        Daily visitors and buy clicks
      </h2>

      <div className="flex h-[220px] items-end gap-[5px]">
        {days.map((day, index) => (
          <div
            key={day.label}
            title={`${day.label}: ${day.visitors} visitors, ${day.clicks} buy clicks`}
            className="flex h-full flex-1 items-end"
          >
            <motion.i
              initial={{ height: 0 }}
              animate={{ height: `${(day.visitors / maxVisitors) * 100}%` }}
              transition={{ delay: index * 0.02, duration: 0.6 }}
              className="flex w-full items-end overflow-hidden rounded-t-[6px] bg-brand-sky"
            >
              <motion.i
                initial={{ height: 0 }}
                animate={{ height: `${(day.clicks / day.visitors) * 100}%` }}
                transition={{ delay: 0.4 + index * 0.02, duration: 0.6 }}
                className="block w-full bg-brand-magenta"
              />
            </motion.i>
          </div>
        ))}
      </div>

      <p className="mt-3.5 flex items-center gap-2 text-[0.9rem]">
        <span className="ml-3 inline-block h-3.5 w-3.5 rounded-[4px] bg-brand-sky first:ml-0" />
        Visitors
        <span className="ml-3 inline-block h-3.5 w-3.5 rounded-[4px] bg-brand-magenta" />
        Buy clicks
      </p>
    </section>
  );
}
