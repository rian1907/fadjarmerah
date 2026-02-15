import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import type { ServiceCategory } from '@/src/types/services';

interface ServiceGridProps {
  services: ServiceCategory[];
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <AnimatedSection animation="fadeUp" stagger={0.15}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {services.map((service) => (
          <Link key={service.slug} href={`/layanan/${service.slug}`}>
            <Card className="h-full group">
              <div className="aspect-[16/9] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={338}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  style={{ objectPosition: service.imagePosition ?? 'center' }}
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-bold text-primary-900 group-hover:text-primary-700 transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="mt-2 text-sm text-text-secondary line-clamp-2">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 group-hover:gap-2 transition-all">
                  Selengkapnya <ArrowRight className="h-4 w-4" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </AnimatedSection>
  );
}
