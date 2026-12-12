interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Placeholder SVG mark + stacked wordmark.
 * Replace the SVG with an <img> of public/logo.svg when official artwork is ready.
 */
export function BrandLogo({ size = 44, className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-left text-[1.25rem] font-bold leading-none ${className}`}
    >
      <svg
        width={size}
        height={size * 0.8}
        viewBox="0 0 60 48"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 44 L26 6 L36 6" stroke="#6A2490" />
        <path d="M14 44 L32 13 L38 13 L52 44" stroke="#C92C86" />
        <path d="M24 44 L36 24" stroke="#3F1559" />
      </svg>
      <span>
        <i className="block not-italic text-brand-purple">The</i>
        <b className="block text-brand-magenta">Audacity</b>
        <i className="block not-italic text-brand-purple">Conference</i>
      </span>
    </span>
  );
}
