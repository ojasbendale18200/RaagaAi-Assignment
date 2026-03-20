import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Optional hover effect */
  hoverable?: boolean;
  /** Optional padding override */
  noPadding?: boolean;
}

/**
 * Card — generic container with rounded corners, shadow, and optional hover lift.
 */
export function Card({
  children,
  className = '',
  hoverable = false,
  noPadding = false,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border border-surface-200/60 shadow-sm ${
        hoverable
          ? 'hover:shadow-lg hover:border-primary-200 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer'
          : ''
      } ${noPadding ? '' : 'p-6'} ${className}`}
    >
      {children}
    </div>
  );
}
