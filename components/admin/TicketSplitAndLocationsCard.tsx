'use client';

import { motion } from 'framer-motion';
import type { CityShare } from '@/types/conference';

interface TicketSplitAndLocationsCardProps {
  cities: CityShare[];
}

export function TicketSplitAndLocationsCard({ cities }: TicketSplitAndLocationsCardProps) {
  return (
    <section className="rounded-[24px] bg-white p-5 sm:rounded-[28px] sm:p-7">
      <h2 className="mb-[18px] text-[1.25rem] tracking-[-0.01em]">Which ticket gets the clicks</h2>

      <div className="flex h-[46px] overflow-hidden rounded-[14px] text-xs font-bold sm:text-base">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '68%' }}
          transition={{ duration: 0.9 }}
          className="grid place-items-center whitespace-nowrap bg-brand-sky px-1"
        >
          General 68%
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '32%' }}
          transition={{ duration: 0.9 }}
          className="grid place-items-center whitespace-nowrap bg-brand-purple px-1 text-white"
        >
          Prime 32%
        </motion.div>
      </div>

      <h2 className="mb-[18px] mt-7 text-[1.25rem] tracking-[-0.01em]">Top locations</h2>

      {cities.map((city) => (
        <div
          key={city.name}
          className="grid grid-cols-[100px_1fr_40px] items-center gap-2.5 py-1 md:grid-cols-[130px_1fr_44px]"
        >
          <span>{city.name}</span>
          <div className="h-3.5 overflow-hidden rounded-lg bg-[#efe9f4]">
            <motion.i
              initial={{ width: 0 }}
              animate={{ width: `${city.percentage}%` }}
              transition={{ duration: 0.8 }}
              className="block h-full bg-brand-magenta"
            />
          </div>
          <b>{city.percentage}%</b>
        </div>
      ))}
    </section>
  );
}
