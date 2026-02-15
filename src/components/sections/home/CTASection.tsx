import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <AnimatedSection animation="scaleUp">
          <div className="relative overflow-hidden rounded-3xl border border-accent-200/40 gold-gradient px-6 py-14 text-center shadow-2xl sm:px-8 lg:px-20 lg:py-20">
            <div className="relative z-10">
              <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                Siap Bermitra dengan Kami?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
                Konsultasikan kebutuhan bisnis Anda dengan tim profesional kami.
                Kami siap memberikan solusi terbaik untuk perusahaan Anda.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button
                  href="/kontak"
                  size="lg"
                  variant="white"
                  trackingEvent="cta_contact_click"
                  trackingParams={{ source: 'home_cta' }}
                >
                  Hubungi Kami Sekarang
                </Button>
                <Button
                  href="/layanan"
                  size="lg"
                  variant="secondary"
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Lihat Layanan
                </Button>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/10" />
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
