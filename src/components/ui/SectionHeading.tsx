import { cn } from '@/src/lib/utils';
import { GoldDivider } from './GoldDivider';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = 'center', light = false, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-12', align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <span className={cn('text-sm font-semibold uppercase tracking-widest', light ? 'text-accent-400' : 'text-accent-600')}>
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-display text-3xl font-bold mt-2 md:text-4xl',
          light ? 'text-white' : 'text-primary-900'
        )}
      >
        {title}
      </h2>
      <GoldDivider className={cn('mt-4', align === 'center' ? 'mx-auto' : '')} />
      {description && (
        <p className={cn('mt-4 max-w-2xl text-lg', light ? 'text-stone-300' : 'text-text-secondary', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  );
}
