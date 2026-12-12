interface AdminHeaderProps {
  range: 7 | 14 | 30;
  onRangeChange: (nextRange: 7 | 14 | 30) => void;
}

const RANGE_OPTIONS: ReadonlyArray<7 | 14 | 30> = [7, 14, 30];

export function AdminHeader({ range, onRangeChange }: AdminHeaderProps) {
  return (
    <header className="mb-[26px] flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-[clamp(1.6rem,4vw,2.4rem)] text-brand-purple">
          Audacity 2027: website insights
        </h1>
        <p className="opacity-70">Admin view. Sample data for the demo.</p>
      </div>

      <div
        role="tablist"
        aria-label="Date range"
        className="flex overflow-hidden rounded-full border-[3px] border-brand-purple"
      >
        {RANGE_OPTIONS.map((days) => {
          const isActive = range === days;
          return (
            <button
              key={days}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onRangeChange(days)}
              className={`cursor-pointer px-[18px] py-2 font-bold transition-colors focus-visible:-outline-offset-3 ${
                isActive ? 'bg-brand-purple text-white' : 'text-brand-purple'
              }`}
            >
              {days} days
            </button>
          );
        })}
      </div>
    </header>
  );
}
