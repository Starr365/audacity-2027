import type { TrafficSource } from '@/types/conference';

interface TrafficSourcesCardProps {
  sources: TrafficSource[];
}

function buildConicGradient(sources: TrafficSource[]): string {
  let cursor = 0;
  const segments = sources.map((source) => {
    const start = cursor;
    cursor += source.percentage;
    return `${source.color} ${start}% ${cursor}%`;
  });
  return `conic-gradient(${segments.join(',')})`;
}

export function TrafficSourcesCard({ sources }: TrafficSourcesCardProps) {
  return (
    <section className="rounded-[28px] bg-white p-7">
      <h2 className="mb-[18px] text-[1.25rem] tracking-[-0.01em]">Where visitors come from</h2>

      <div className="flex flex-wrap items-center gap-[26px]">
        <div
          className="admin-donut h-[150px] w-[150px] rounded-full"
          style={{ background: buildConicGradient(sources) }}
        />

        <ul className="min-w-[160px] flex-1 list-none">
          {sources.map((source) => (
            <li key={source.name} className="flex items-center gap-2.5 py-1">
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: source.color }}
              />
              {source.name}
              <b className="ml-auto">{source.percentage}%</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
