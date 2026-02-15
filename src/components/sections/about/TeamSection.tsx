import Image from 'next/image';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Card } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { TEAM_MEMBERS } from '@/src/lib/constants';

export function TeamSection() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Tim Kami"
            title="Dipimpin oleh Profesional Berpengalaman"
            description="Tim manajemen kami terdiri dari profesional berpengalaman di berbagai bidang industri."
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <Card key={member.name} className="text-center">
                <div className="aspect-square overflow-hidden bg-stone-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-primary-900">{member.name}</h3>
                  <p className="text-sm text-accent-600 font-medium">{member.position}</p>
                  {member.bio && (
                    <p className="mt-2 text-xs text-text-secondary">{member.bio}</p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
