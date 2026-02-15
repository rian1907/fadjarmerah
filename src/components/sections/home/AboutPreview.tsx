import { CheckCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { GoldDivider } from '@/src/components/ui/GoldDivider';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { ImageWithFallback } from '@/src/components/ui/ImageWithFallback';

const highlights = [
  'Berpengalaman lebih dari 15 tahun',
  'Bersertifikat ISO 9001:2015',
  'Lebih dari 500 klien puas',
  'Jangkauan nasional di 15+ kota',
];

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <AnimatedSection animation="fadeLeft">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-primary-50">
                <ImageWithFallback
                  src="https://media.dunianobi.com/satpams.png"
                  alt="Tim PT Fadjar Merah Indonesia"
                  width={600}
                  height={450}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover object-top"
                  quality={100}
                  fallbackSrc="/images/team/placeholder.svg"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl gold-gradient opacity-20 -z-10" />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection animation="fadeRight">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-600">
                Tentang Kami
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-primary-900 md:text-4xl">
                Mitra Terpercaya untuk Bisnis Anda
              </h2>
              <GoldDivider className="mt-4" />
              <p className="mt-6 text-text-secondary leading-relaxed">
                PT Fadjar Merah Indonesia adalah perusahaan penyedia jasa terintegrasi yang telah
                melayani berbagai sektor industri di Indonesia sejak 2010. Dengan komitmen pada
                profesionalisme dan kualitas, kami terus berkembang menjadi mitra terpercaya bagi
                ratusan perusahaan di seluruh nusantara.
              </p>
              <ul className="mt-6 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent-500 shrink-0" />
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/tentang-kami">Selengkapnya</Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
