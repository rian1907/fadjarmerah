import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { TIMELINE_EVENTS } from '@/src/lib/constants';

export function CompanyHistory() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Perjalanan Kami"
            title="Sejarah Perusahaan"
            description="Dari awal berdiri hingga menjadi perusahaan jasa terpadu berskala nasional."
          />
        </AnimatedSection>

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary-200 md:left-1/2 md:-translate-x-px" />

          {TIMELINE_EVENTS.map((event, index) => (
            <AnimatedSection
              key={event.year}
              animation={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
              delay={index * 0.1}
            >
              <div className={`relative mb-10 flex items-start gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary-700 text-white text-xs font-bold ring-4 ring-white z-10">
                  {event.year.slice(2)}
                </div>

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                  <div className="rounded-xl bg-stone-50 p-5 shadow-sm">
                    <span className="text-sm font-semibold text-accent-600">{event.year}</span>
                    <h3 className="mt-1 font-display text-lg font-bold text-primary-900">{event.title}</h3>
                    <p className="mt-1 text-sm text-text-secondary">{event.description}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
