'use client';

import { motion } from 'framer-motion';
import { AnimatedNumber } from '@/components/admin/AnimatedNumber';

interface KpiItem {
  label: string;
  value: number;
  suffix?: string;
  accentColor: string;
}

interface KpiGridProps {
  visitors: number;
  clicks: number;
}

export function KpiGrid({ visitors, clicks }: KpiGridProps) {
  const clickRate = visitors ? Math.round((clicks / visitors) * 100) : 0;

  const items: KpiItem[] = [
    { label: 'Visitors', value: visitors, accentColor: 'var(--sky)' },
    { label: 'Buy clicks', value: clicks, accentColor: 'var(--magenta)' },
    { label: 'Click rate', value: clickRate, suffix: '%', accentColor: 'var(--amber)' },
    { label: 'Mobile visitors', value: 82, suffix: '%', accentColor: 'var(--plum)' },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          style={{ borderBottomColor: item.accentColor }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08, type: 'spring' }}
          className="rounded-[20px] border-b-[8px] bg-white p-4 sm:rounded-[24px] sm:p-[22px]"
        >
          <small className="block font-semibold opacity-70">{item.label}</small>
          <strong className="text-[1.9rem] font-extrabold leading-[1.1] text-brand-purple sm:text-[2.6rem]">
            <AnimatedNumber value={item.value} suffix={item.suffix} />
          </strong>
        </motion.div>
      ))}
    </div>
  );
}
