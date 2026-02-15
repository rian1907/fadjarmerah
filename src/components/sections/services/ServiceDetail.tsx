import { CheckCircle } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Card, CardContent } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import type { ServiceCategory } from '@/src/types/services';

interface ServiceDetailProps {
  service: ServiceCategory;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        {/* Features */}
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Keunggulan"
            title="Mengapa Layanan Kami?"
            align="left"
          />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-16">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent-500 shrink-0 mt-0.5" />
                <span className="text-text-secondary">{feature}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        {/* Sub-services */}
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Layanan"
            title="Ruang Lingkup Layanan"
            align="left"
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.subServices.map((sub, index) => (
              <Card key={index} hover={false}>
                <CardContent className="p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-700 font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-primary-900">
                    {sub.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {sub.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
