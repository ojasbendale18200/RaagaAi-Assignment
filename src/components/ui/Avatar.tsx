interface AvatarProps {
  /** First name for initials */
  firstName: string;
  /** Last name for initials */
  lastName: string;
  /** Optional image URL */
  src?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Optional status indicator */
  status?: 'active' | 'critical' | 'inactive';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

const statusDot = {
  sm: 'w-2 h-2 right-0 bottom-0',
  md: 'w-2.5 h-2.5 right-0 bottom-0',
  lg: 'w-3 h-3 right-0.5 bottom-0.5',
};

const statusColors = {
  active: 'bg-emerald-500',
  critical: 'bg-red-500 animate-pulse',
  inactive: 'bg-gray-400',
};

/**
 * Generate a consistent HSL color from a name string.
 */
function nameToColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 55%, 55%)`;
}

/**
 * Avatar — displays user initials with a color-coded background or image.
 */
export function Avatar({
  firstName,
  lastName,
  src,
  size = 'md',
  status,
  className = '',
}: AvatarProps) {
  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase();
  const bgColor = nameToColor(`${firstName}${lastName}`);

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={`${firstName} ${lastName}`}
          className={`${sizeClasses[size]} rounded-full object-cover ring-2 ring-white`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-white ring-2 ring-white`}
          style={{ backgroundColor: bgColor }}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`absolute ${statusDot[size]} ${statusColors[status]} rounded-full ring-2 ring-white`}
        />
      )}
    </div>
  );
}
