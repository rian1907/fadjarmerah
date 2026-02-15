import { ShieldCheck, Building, HardHat, BadgeCheck } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Card, CardContent } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { CERTIFICATIONS } from '@/src/lib/constants';

const iconMap: Record<string, React.ReactNode> = {
  'shield-check': <ShieldCheck className="h-8 w-8" />,
  building: <Building className="h-8 w-8" />,
  'hard-hat': <HardHat className="h-8 w-8" />,
  'badge-check': <BadgeCheck className="h-8 w-8" />,
};

export function Certifications() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Legalitas & Sertifikasi"
            title="Terdaftar & Bersertifikat Resmi"
            description="Seluruh operasional kami didukung oleh perizinan dan sertifikasi yang sah."
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <Card key={cert.name} className="text-center">
                <CardContent className="p-6">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                    {iconMap[cert.icon]}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-primary-900">{cert.name}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{cert.issuer}</p>
                  <p className="mt-1 text-xs text-text-muted">Sejak {cert.year}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
