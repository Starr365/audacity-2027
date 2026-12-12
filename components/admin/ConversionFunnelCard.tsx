'use client';

import { motion } from 'framer-motion';
import type { FunnelStep } from '@/types/conference';

interface ConversionFunnelCardProps {
  visitors: number;
  clicks: number;
  sales: number;
  onSalesChange: (value: number) => void;
}

export function ConversionFunnelCard({
  visitors,
  clicks,
  sales,
  onSalesChange,
}: ConversionFunnelCardProps) {
  const scrolled = Math.round(visitors * 0.48);
  const completedSales = Math.min(sales, clicks);
  const completionRate = clicks ? Math.round((completedSales / clicks) * 100) : 0;

  const steps: FunnelStep[] = [
    { label: 'Visited the site', count: visitors, color: 'var(--sky)' },
    { label: 'Reached the tickets section', count: scrolled, color: 'var(--plum)' },
    { label: 'Clicked a Buy button', count: clicks, color: 'var(--magenta)' },
    { label: 'Completed on Selar', count: completedSales, color: 'var(--amber)' },
  ];

  return (
    <section className="rounded-[28px] bg-white p-7">
      <h2 className="mb-[18px] text-[1.25rem] tracking-[-0.01em]">From visit to ticket</h2>

      {steps.map((step, index) => (
        <div
          key={step.label}
          className="grid grid-cols-[1fr_60px] items-center gap-3 py-2 md:grid-cols-[210px_1fr_70px]"
        >
          <span className="col-span-full md:col-span-1">{step.label}</span>
          <div className="h-[26px] overflow-hidden rounded-[10px] bg-[#efe9f4]">
            <motion.i
              style={{ backgroundColor: step.color }}
              initial={{ width: 0 }}
              animate={{ width: `${visitors ? (step.count / visitors) * 100 : 0}%` }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="block h-full"
            />
          </div>
          <b className="text-right">{step.count.toLocaleString()}</b>
        </div>
      ))}

      <label className="mt-5 flex flex-wrap items-center gap-3 font-semibold">
        Tickets sold on Selar in this period (type it in from your Selar dashboard)
        <input
          type="number"
          min={0}
          value={sales}
          onChange={(event) => onSalesChange(Math.max(0, Number(event.target.value) || 0))}
          className="w-[110px] rounded-xl border-[3px] border-brand-purple px-3 py-2 font-inherit"
        />
      </label>

      <p className="mt-3">
        Of the people who clicked Buy, <strong>{completionRate}%</strong> finished checkout. Selar
        owns the payment step, so this site can’t see completed sales on its own.
      </p>
    </section>
  );
}
