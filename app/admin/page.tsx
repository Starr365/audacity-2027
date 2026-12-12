'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { ConversionFunnelCard } from '@/components/admin/ConversionFunnelCard';
import { DailyTrafficChart } from '@/components/admin/DailyTrafficChart';
import { KpiGrid } from '@/components/admin/KpiGrid';
import { TicketSplitAndLocationsCard } from '@/components/admin/TicketSplitAndLocationsCard';
import { TrafficSourcesCard } from '@/components/admin/TrafficSourcesCard';
import { SAMPLE_DAYS, TOP_CITIES, TRAFFIC_SOURCES } from '@/data/admin';

export default function AdminPage() {
  const [range, setRange] = useState<7 | 14 | 30>(30);
  const [sales, setSales] = useState(412);

  const days = SAMPLE_DAYS.slice(-range);
  const visitors = days.reduce((total, day) => total + day.visitors, 0);
  const clicks = days.reduce((total, day) => total + day.clicks, 0);
  const maxVisitors = Math.max(...days.map((day) => day.visitors));

  return (
    <main className="mx-auto max-w-[1080px] px-6 pb-20 pt-9">
      <AdminHeader range={range} onRangeChange={setRange} />
      <KpiGrid visitors={visitors} clicks={clicks} />
      <DailyTrafficChart days={days} maxVisitors={maxVisitors} />

      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <TrafficSourcesCard sources={TRAFFIC_SOURCES} />
        <TicketSplitAndLocationsCard cities={TOP_CITIES} />
      </div>

      <ConversionFunnelCard
        visitors={visitors}
        clicks={clicks}
        sales={sales}
        onSalesChange={setSales}
      />
    </main>
  );
}
