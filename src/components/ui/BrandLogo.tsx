import Link from 'next/link';
import { cn } from '@/src/lib/utils';
import { COMPANY_INFO } from '@/src/lib/constants';
import { ImageWithFallback } from '@/src/components/ui/ImageWithFallback';

interface BrandLogoProps {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showText?: boolean;
  href?: string;
}

export function BrandLogo({
  className,
  imageClassName,
  textClassName,
  showText = true,
  href = '/',
}: BrandLogoProps) {
  return (
    <Link href={href} className={cn('group inline-flex items-center gap-3', className)}>
      <span
        className={cn(
          'relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-1.5 ring-1 ring-white/35',
          imageClassName
        )}
      >
        <ImageWithFallback
          src={COMPANY_INFO.logoUrl}
          alt={COMPANY_INFO.name}
          width={96}
          height={96}
          sizes="(max-width: 640px) 56px, 64px"
          quality={100}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          fallbackSrc="/images/logo.svg"
        />
      </span>
      {showText && (
        <span className={cn('font-display text-lg font-bold text-white lg:text-xl', textClassName)}>
          Fadjar <span className="text-accent-300">Merah</span>
        </span>
      )}
    </Link>
  );
}
