import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md';
  className?: string;
}

const sizeMap = {
  sm: 'h-8',
  md: 'h-12',
} as const;

export function Logo({ size = 'sm', className }: LogoProps) {
  return (
    <img
      src="/logo-gd.png"
      alt="Grupo Digital"
      className={cn(sizeMap[size], 'w-auto object-contain', className)}
    />
  );
}
