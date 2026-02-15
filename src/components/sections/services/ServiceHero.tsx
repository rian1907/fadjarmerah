import Image from 'next/image';
import { Container } from '@/src/components/ui/Container';
import { Breadcrumb } from '@/src/components/layout/Breadcrumb';
import type { ServiceCategory } from '@/src/types/services';

interface ServiceHeroProps {
  service: ServiceCategory;
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden red-gradient py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(245,158,11,0.2),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(255,255,255,0.14),transparent_30%)]" />
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <Breadcrumb
              items={[
                { label: 'Layanan', href: '/layanan' },
                { label: service.shortTitle },
              ]}
            />
            <h1 className="mt-6 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-stone-300 max-w-lg">
              {service.longDescription}
            </p>
          </div>
          <div>
            <Image
              src={service.image}
              alt={service.title}
              width={800}
              height={520}
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
              className="h-auto w-full rounded-2xl border border-white/20 bg-white/10 object-cover object-center shadow-2xl"
              style={{ objectPosition: service.imagePosition ?? 'center' }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
