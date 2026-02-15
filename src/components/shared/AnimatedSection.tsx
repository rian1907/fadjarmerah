'use client';

import { useRef, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'fadeIn' | 'scaleUp';
  delay?: number;
  duration?: number;
  stagger?: number;
  threshold?: number;
}

const animationConfigs = {
  fadeUp: { from: { opacity: 0, y: 60 }, to: { opacity: 1, y: 0 } },
  fadeDown: { from: { opacity: 0, y: -40 }, to: { opacity: 1, y: 0 } },
  fadeLeft: { from: { opacity: 0, x: -60 }, to: { opacity: 1, x: 0 } },
  fadeRight: { from: { opacity: 0, x: 60 }, to: { opacity: 1, x: 0 } },
  fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
  scaleUp: { from: { opacity: 0, scale: 0.8 }, to: { opacity: 1, scale: 1 } },
};

function clearGSAPProps(el: Element) {
  const htmlEl = el as HTMLElement;
  htmlEl.style.opacity = '';
  htmlEl.style.transform = '';
}

export function AnimatedSection({
  children,
  className,
  animation = 'fadeUp',
  delay = 0,
  duration = 0.8,
  stagger,
  threshold = 0.2,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;

    let cleanup: (() => void) | undefined;
    let animated = false;

    // Safety fallback: if GSAP hasn't animated elements within 4 seconds, make them visible
    const safetyTimeout = setTimeout(() => {
      if (!animated && element) {
        clearGSAPProps(element);
        Array.from(element.children).forEach(clearGSAPProps);
      }
    }, 4000);

    async function animate() {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        const config = animationConfigs[animation];

        if (stagger && element) {
          const childElements = element.children;
          gsap.set(childElements, config.from);
          const tween = gsap.to(childElements, {
            ...config.to,
            duration,
            delay,
            stagger,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: `top ${100 - threshold * 100}%`,
              once: true,
            },
            onComplete: () => {
              animated = true;
            },
          });
          cleanup = () => {
            tween.kill();
            ScrollTrigger.getAll().forEach((t) => {
              if (t.trigger === element) t.kill();
            });
          };
        } else if (element) {
          gsap.set(element, config.from);
          const tween = gsap.to(element, {
            ...config.to,
            duration,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: `top ${100 - threshold * 100}%`,
              once: true,
            },
            onComplete: () => {
              animated = true;
            },
          });
          cleanup = () => {
            tween.kill();
            ScrollTrigger.getAll().forEach((t) => {
              if (t.trigger === element) t.kill();
            });
          };
        }
      } catch {
        // GSAP failed to load — ensure element is visible
        if (element) {
          clearGSAPProps(element);
          Array.from(element.children).forEach(clearGSAPProps);
        }
      }
    }

    animate();

    return () => {
      clearTimeout(safetyTimeout);
      cleanup?.();
    };
  }, [animation, delay, duration, stagger, threshold]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
