interface MarqueeBandProps {
  text: string;
  variant?: 'primary' | 'reverse';
}

export function MarqueeBand({ text, variant = 'primary' }: MarqueeBandProps) {
  const isReverse = variant === 'reverse';

  return (
    <div
      aria-hidden="true"
      className={
        isReverse
          ? 'relative z-[2] -mx-5 -mb-2.5 mt-10 rotate-[1.4deg] overflow-hidden whitespace-nowrap bg-brand-magenta py-3 sm:py-4'
          : 'relative z-[2] -mx-5 -mt-5 -rotate-[1.6deg] overflow-hidden whitespace-nowrap bg-brand-amber py-3 sm:py-4'
      }
    >
      <div
        className={`marquee-track text-xl font-extrabold sm:text-[1.7rem] ${
          isReverse ? 'marquee-track-reverse text-white' : 'text-brand-purple'
        }`}
      >
        {[0, 1, 2, 3].map((item) => (
          <span key={item} className="mx-7">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
