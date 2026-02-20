import { CheckCircle2 } from 'lucide-react';

interface VerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function VerifiedBadge({ size = 'md', className = '' }: VerifiedBadgeProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className={`inline-flex items-center justify-center ${sizes[size]} ${className}`}>
      <CheckCircle2 
        className={`${sizes[size]} text-[#39D353] fill-[#39D353]`}
        strokeWidth={2.5}
      />
    </div>
  );
}
