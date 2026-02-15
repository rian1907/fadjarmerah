import type { Metadata } from 'next';
import { Container } from '@/src/components/ui/Container';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { ContactForm } from '@/src/components/sections/contact/ContactForm';
import { ContactInfo } from '@/src/components/sections/contact/ContactInfo';
import { MapEmbed } from '@/src/components/sections/contact/MapEmbed';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { JsonLd } from '@/src/components/shared/JsonLd';
import { COMPANY_INFO } from '@/src/lib/constants';
import { createMetadata } from '@/src/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Kontak',
  description:
    'Hubungi PT Fadjar Merah Indonesia untuk konsultasi, penawaran, atau informasi lebih lanjut mengenai layanan kami.',
  path: '/kontak',
});

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: COMPANY_INFO.legalName,
  description: COMPANY_INFO.description,
  url: COMPANY_INFO.website,
  telephone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.address.street,
    addressLocality: COMPANY_INFO.address.city,
    addressRegion: COMPANY_INFO.address.province,
    postalCode: COMPANY_INFO.address.postalCode,
    addressCountry: 'ID',
  },
  openingHours: 'Mo-Fr 08:00-17:00',
};

export default function KontakPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd} />
      <PageHeader
        title="Hubungi Kami"
        description="Kami siap membantu Anda. Silakan hubungi kami melalui formulir atau informasi kontak di bawah ini."
        breadcrumbs={[{ label: 'Kontak' }]}
      />
      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AnimatedSection animation="fadeUp">
                <ContactForm />
              </AnimatedSection>
            </div>
            <div>
              <AnimatedSection animation="fadeRight">
                <ContactInfo />
              </AnimatedSection>
            </div>
          </div>
        </Container>
      </section>
      <AnimatedSection animation="fadeUp">
        <MapEmbed />
      </AnimatedSection>
    </>
  );
}
