'use client';

import Link from 'next/link';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cn } from '@/src/lib/utils';
import { trackEvent } from '@/src/lib/analytics';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  trackingEvent?: string;
  trackingParams?: Record<string, string | number | boolean | undefined>;
  children: ReactNode;
}

const variants = {
  primary: 'bg-primary-700 text-white hover:bg-primary-800 shadow-md hover:shadow-lg',
  secondary: 'border-2 border-primary-700 text-primary-700 hover:bg-primary-50',
  ghost: 'text-primary-700 hover:bg-primary-50',
  white: 'bg-white text-primary-800 hover:bg-stone-50 shadow-md',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  trackingEvent,
  trackingParams,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    const handleLinkClick = () => {
      if (trackingEvent) trackEvent(trackingEvent, trackingParams);
    };

    return (
      <Link href={href} className={classes} onClick={trackingEvent ? handleLinkClick : undefined}>
        {children}
      </Link>
    );
  }

  const handleButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (trackingEvent) trackEvent(trackingEvent, trackingParams);
  };

  return (
    <button
      className={classes}
      onClick={onClick || trackingEvent ? handleButtonClick : undefined}
      {...props}
    >
      {children}
    </button>
  );
}
