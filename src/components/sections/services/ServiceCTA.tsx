import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { COMPANY_INFO } from '@/src/lib/constants';

interface ServiceCTAProps {
  serviceName: string;
}

export function ServiceCTA({ serviceName }: ServiceCTAProps) {
  const message = encodeURIComponent(
    `Halo PT Fadjar Merah Indonesia, saya tertarik dengan layanan ${serviceName}. Mohon informasi lebih lanjut.`
  );

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <AnimatedSection animation="scaleUp">
          <div className="red-gradient rounded-3xl px-8 py-16 text-center lg:px-16">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              Tertarik dengan Layanan {serviceName}?
            </h2>
            <p className="mt-4 text-stone-300 max-w-xl mx-auto">
              Hubungi kami untuk konsultasi gratis dan penawaran terbaik sesuai kebutuhan perusahaan Anda.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/kontak" size="lg" variant="white">
                Hubungi Kami
              </Button>
              <Button
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${message}`}
                size="lg"
                variant="secondary"
                className="border-white/30 text-white hover:bg-white/10"
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
