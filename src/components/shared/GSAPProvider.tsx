'use client';

import { useEffect } from 'react';

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    async function initGSAP() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.globalTimeline.timeScale(100);
      }
    }
    initGSAP();
  }, []);

  return <>{children}</>;
}
