interface SkeletonProps {
  /** Width class (Tailwind) */
  width?: string;
  /** Height class (Tailwind) */
  height?: string;
  /** Border radius class */
  rounded?: string;
  className?: string;
}

/**
 * Skeleton — shimmer loading placeholder.
 */
export function Skeleton({
  width = 'w-full',
  height = 'h-4',
  rounded = 'rounded-lg',
  className = '',
}: SkeletonProps) {
  return (
    <div
      className={`skeleton-shimmer ${width} ${height} ${rounded} ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * PatientCardSkeleton — loading placeholder for patient cards.
 */
export function PatientCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-surface-200/60 p-6 space-y-4">
      <div className="flex items-center gap-3">
        <Skeleton width="w-12" height="h-12" rounded="rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton width="w-32" height="h-4" />
          <Skeleton width="w-24" height="h-3" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton width="w-full" height="h-3" />
        <Skeleton width="w-3/4" height="h-3" />
      </div>
      <div className="flex justify-between items-center">
        <Skeleton width="w-20" height="h-6" rounded="rounded-full" />
        <Skeleton width="w-16" height="h-3" />
      </div>
    </div>
  );
}

/**
 * PatientTableSkeleton — loading placeholder for patient table rows.
 */
export function PatientTableSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-surface-200/60 overflow-hidden">
      <div className="p-4 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 py-3">
            <Skeleton width="w-10" height="h-10" rounded="rounded-full" />
            <Skeleton width="w-32" height="h-4" />
            <Skeleton width="w-12" height="h-4" />
            <Skeleton width="w-28" height="h-4" className="flex-1" />
            <Skeleton width="w-20" height="h-6" rounded="rounded-full" />
            <Skeleton width="w-24" height="h-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
