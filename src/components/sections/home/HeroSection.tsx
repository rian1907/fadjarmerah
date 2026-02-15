'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { COMPANY_INFO } from '@/src/lib/constants';

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      // Skip animations, show immediately
      setGsapReady(true);
      return;
    }

    let cancelled = false;

    // Safety fallback: show content after 2 seconds if GSAP hasn't loaded
    const fallback = setTimeout(() => {
      if (!cancelled) setGsapReady(true);
    }, 2000);

    async function animate() {
      try {
        const { gsap } = await import('gsap');
        if (cancelled) return;
        clearTimeout(fallback);
        setGsapReady(true);

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(titleRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8 })
          .fromTo(taglineRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
          .fromTo(buttonsRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3');
      } catch {
        // GSAP failed to load
        setGsapReady(true);
      }
    }
    animate();

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  // Before GSAP is ready, hide elements for animation entrance.
  // Once ready (or on fallback), GSAP handles visibility, or we show them directly.
  const initialStyle = gsapReady ? undefined : { opacity: 0 };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden red-gradient">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-700/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-40 w-40 rounded-full bg-primary-600/15 blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-20" />
      </div>

      <Container className="relative z-10 py-32 lg:py-40">
        <div className="max-w-3xl">
          <span
            className="inline-flex rounded-full border border-accent-300/30 bg-accent-400/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent-100"
            style={initialStyle}
          >
            Solusi Korporat Terpadu
          </span>
          <h1
            ref={titleRef}
            className="mt-5 font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
            style={initialStyle}
          >
            Solusi Terpadu untuk{' '}
            <span className="text-accent-400">Keamanan</span>,{' '}
            <span className="text-accent-400">SDM</span>, dan{' '}
            <span className="text-accent-400">Bisnis</span> Anda
          </h1>
          <p
            ref={taglineRef}
            className="mt-6 text-lg text-stone-300 md:text-xl max-w-2xl"
            style={initialStyle}
          >
            {COMPANY_INFO.description}
          </p>
          <div
            ref={buttonsRef}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
            style={initialStyle}
          >
            <Button href="/layanan" size="lg" variant="white">
              Jelajahi Layanan
            </Button>
            <Button
              href="/kontak"
              size="lg"
              variant="secondary"
              className="border-white/30 text-white hover:bg-white/10"
              trackingEvent="cta_contact_click"
              trackingParams={{ source: 'hero' }}
            >
              Hubungi Kami
            </Button>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3" style={initialStyle}>
            <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-sm">
              <p className="text-xl font-bold text-accent-300">15+</p>
              <p className="text-xs text-stone-300">Tahun Pengalaman</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-sm">
              <p className="text-xl font-bold text-accent-300">500+</p>
              <p className="text-xs text-stone-300">Klien Aktif</p>
            </div>
            <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-sm col-span-2 sm:col-span-1">
              <p className="text-xl font-bold text-accent-300">24/7</p>
              <p className="text-xs text-stone-300">Respons Operasional</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-body-bg to-transparent pointer-events-none" />
    </section>
  );
}
