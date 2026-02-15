import { cn } from '@/src/lib/utils';

interface GoldDividerProps {
  className?: string;
  width?: string;
}

export function GoldDivider({ className, width = 'w-20' }: GoldDividerProps) {
  return (
    <div
      className={cn('h-1 rounded-full gold-gradient', width, className)}
      role="separator"
    />
  );
}
