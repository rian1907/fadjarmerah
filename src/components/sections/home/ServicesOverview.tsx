import Link from 'next/link';
import Image from 'next/image';
import { Shield, Users, Briefcase, Building2 } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Card, CardContent } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { SERVICE_CATEGORIES } from '@/src/lib/constants';

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="h-8 w-8" />,
  users: <Users className="h-8 w-8" />,
  briefcase: <Briefcase className="h-8 w-8" />,
  'building-2': <Building2 className="h-8 w-8" />,
};

export function ServicesOverview() {
  return (
    <section className="section-surface py-20 lg:py-28">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Layanan Kami"
            title="Solusi Profesional untuk Setiap Kebutuhan"
            description="Kami menyediakan berbagai layanan terpadu untuk mendukung keamanan, operasional, dan pertumbuhan bisnis Anda."
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CATEGORIES.map((service) => (
              <Link key={service.slug} href={`/layanan/${service.slug}`}>
                <Card className="h-full border border-primary-100/70 bg-white/95 group">
                  <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={500}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      unoptimized
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      style={{ objectPosition: service.imagePosition ?? 'center' }}
                    />
                  </div>
                  <CardContent className="flex flex-col items-center p-7 text-center lg:p-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
                      {iconMap[service.icon]}
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-primary-900">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
