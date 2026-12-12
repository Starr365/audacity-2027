import type { ReactNode } from 'react';

interface ActionButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'amber';
  className?: string;
  onClick?: () => void;
}

const VARIANT_CLASSES: Record<NonNullable<ActionButtonProps['variant']>, string> = {
  primary: 'bg-brand-purple text-white hover:bg-brand-magenta',
  amber: 'bg-brand-amber text-brand-ink',
};

export function ActionButton({
  href,
  children,
  variant = 'primary',
  className = '',
  onClick,
}: ActionButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`btn-shine inline-block rounded-full px-[30px] py-4 font-bold no-underline transition-[transform,background-color] duration-250 hover:-translate-y-[3px] hover:scale-[1.03] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
