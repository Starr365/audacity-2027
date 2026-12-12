import type { ReactNode } from 'react';

type SectionSurface = 'cream' | 'white' | 'purple' | 'sky';

interface SectionContainerProps {
  id?: string;
  surface?: SectionSurface;
  maxWidth?: 'default' | 'narrow';
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  cream: 'bg-brand-cream text-brand-ink',
  white: 'bg-white text-brand-ink',
  purple: 'bg-brand-purple text-white',
  sky: 'bg-brand-sky text-brand-purple',
};

export function SectionContainer({
  id,
  surface = 'cream',
  maxWidth = 'default',
  className = '',
  innerClassName = '',
  children,
}: SectionContainerProps) {
  const widthClass = maxWidth === 'narrow' ? 'max-w-[760px]' : 'max-w-[1080px]';

  return (
    <section
      id={id}
      className={`py-[70px] md:py-[100px] ${SURFACE_CLASSES[surface]} ${className}`}
    >
      <div className={`mx-auto px-6 ${widthClass} ${innerClassName}`}>{children}</div>
    </section>
  );
}
