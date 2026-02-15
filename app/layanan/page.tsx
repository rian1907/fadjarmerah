import type { Metadata } from 'next';
import { Container } from '@/src/components/ui/Container';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { ServiceGrid } from '@/src/components/sections/services/ServiceGrid';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { CTASection } from '@/src/components/sections/home/CTASection';
import { SERVICE_CATEGORIES } from '@/src/lib/constants';
import { createMetadata } from '@/src/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Layanan',
  description:
    'Jelajahi layanan lengkap PT Fadjar Merah Indonesia: keamanan, SDM, konsultasi bisnis, perdagangan, dan konstruksi.',
  path: '/layanan',
});

export default function LayananPage() {
  return (
    <>
      <PageHeader
        title="Layanan Kami"
        description="Solusi terpadu untuk keamanan, SDM, konsultasi, perdagangan, dan konstruksi."
        breadcrumbs={[{ label: 'Layanan' }]}
      />
      <section className="py-20 lg:py-28">
        <Container>
          <AnimatedSection animation="fadeUp">
            <SectionHeading
              eyebrow="Layanan Profesional"
              title="Apa yang Kami Tawarkan?"
              description="Kami menyediakan berbagai layanan profesional yang dirancang untuk memenuhi kebutuhan bisnis Anda."
            />
          </AnimatedSection>
          <ServiceGrid services={SERVICE_CATEGORIES} />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
