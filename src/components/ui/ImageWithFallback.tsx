'use client';

import Image from 'next/image';
import { useState } from 'react';
import { DEFAULT_BLUR_DATA_URL } from '@/src/lib/image';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  quality?: number;
  priority?: boolean;
  fallbackSrc?: string;
}

export function ImageWithFallback({
  src,
  alt,
  width,
  height,
  className,
  sizes,
  quality,
  priority = false,
  fallbackSrc = '/images/team/placeholder.svg',
}: ImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <Image
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      quality={quality}
      priority={priority}
      unoptimized={currentSrc.startsWith('http://') || currentSrc.startsWith('https://')}
      placeholder="blur"
      blurDataURL={DEFAULT_BLUR_DATA_URL}
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}
