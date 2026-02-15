import type { Metadata } from 'next';
import { SERVICE_CATEGORIES } from '@/src/lib/constants';
import { createMetadata } from '@/src/lib/metadata';
import { ServiceHero } from '@/src/components/sections/services/ServiceHero';
import { ServiceDetail } from '@/src/components/sections/services/ServiceDetail';
import { ServiceCTA } from '@/src/components/sections/services/ServiceCTA';
import { JsonLd } from '@/src/components/shared/JsonLd';
import { COMPANY_INFO } from '@/src/lib/constants';

const service = SERVICE_CATEGORIES[0];

export const metadata: Metadata = createMetadata({
  title: service.title,
  description: service.description,
  path: `/layanan/${service.slug}`,
});

export default function KeamananPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.longDescription,
    provider: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName,
    },
    areaServed: { '@type': 'Country', name: 'Indonesia' },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <ServiceHero service={service} />
      <ServiceDetail service={service} />
      <ServiceCTA serviceName={service.shortTitle} />
    </>
  );
}
