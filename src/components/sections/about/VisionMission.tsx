import { Eye, Target } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { Card, CardContent } from '@/src/components/ui/Card';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';

export function VisionMission() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnimatedSection animation="fadeLeft">
            <Card hover={false} className="h-full border-t-4 border-t-primary-700">
              <CardContent className="p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-primary-900">Visi</h2>
                </div>
                <p className="mt-4 text-text-secondary leading-relaxed">
                  Menjadi perusahaan penyedia jasa terpadu yang terkemuka dan terpercaya di Indonesia,
                  dengan standar layanan bermutu tinggi dan berorientasi pada kepuasan pelanggan serta
                  pembangunan sumber daya manusia yang profesional.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection animation="fadeRight">
            <Card hover={false} className="h-full border-t-4 border-t-accent-500">
              <CardContent className="p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                    <Target className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-primary-900">Misi</h2>
                </div>
                <ul className="mt-4 space-y-3 text-text-secondary leading-relaxed">
                  <li className="flex gap-2">
                    <span className="text-accent-500 font-bold">1.</span>
                    Memberikan layanan jasa keamanan, SDM, dan konsultasi yang profesional dan berkualitas.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent-500 font-bold">2.</span>
                    Mengembangkan sumber daya manusia yang kompeten, berintegritas, dan berdedikasi tinggi.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent-500 font-bold">3.</span>
                    Membangun kemitraan jangka panjang berdasarkan kepercayaan dan hasil yang terukur.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent-500 font-bold">4.</span>
                    Berkontribusi pada pembangunan ekonomi nasional melalui layanan perdagangan dan konstruksi.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
