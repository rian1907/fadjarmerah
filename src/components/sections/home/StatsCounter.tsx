'use client';

import { Container } from '@/src/components/ui/Container';
import { useCountUp } from '@/src/hooks/useCountUp';
import { STATS } from '@/src/lib/constants';

function StatItem({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { count, ref } = useCountUp({ end: value });

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold text-white md:text-5xl">
        {count}
        {suffix && <span className="text-accent-400">{suffix}</span>}
      </div>
      <p className="mt-2 text-sm font-medium text-stone-300">{label}</p>
    </div>
  );
}

export function StatsCounter() {
  return (
    <section className="red-gradient py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
