import { Shield, Users, Clock, Award, Handshake, MapPin } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { USP_ITEMS } from '@/src/lib/constants';

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="h-7 w-7" />,
  users: <Users className="h-7 w-7" />,
  clock: <Clock className="h-7 w-7" />,
  award: <Award className="h-7 w-7" />,
  handshake: <Handshake className="h-7 w-7" />,
  'map-pin': <MapPin className="h-7 w-7" />,
};

export function WhyChooseUs() {
  return (
    <section className="section-surface py-20 lg:py-28">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Keunggulan Kami"
            title="Mengapa Memilih Fadjar Merah?"
            description="Komitmen kami pada kualitas, profesionalisme, dan kepuasan pelanggan menjadikan kami mitra terbaik untuk bisnis Anda."
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {USP_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-primary-100/70 bg-white/90 p-6 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                  {iconMap[item.icon]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-primary-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-text-secondary leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
