import type { Metadata } from 'next';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { VisionMission } from '@/src/components/sections/about/VisionMission';
import { CompanyHistory } from '@/src/components/sections/about/CompanyHistory';
import { TeamSection } from '@/src/components/sections/about/TeamSection';
import { Certifications } from '@/src/components/sections/about/Certifications';
import { StatsCounter } from '@/src/components/sections/home/StatsCounter';
import { createMetadata } from '@/src/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Tentang Kami',
  description:
    'Kenali PT Fadjar Merah Indonesia lebih dekat — visi misi, sejarah perusahaan, tim manajemen, dan sertifikasi resmi kami.',
  path: '/tentang-kami',
});

export default function TentangKamiPage() {
  return (
    <>
      <PageHeader
        title="Tentang Kami"
        description="Kenali lebih dekat PT Fadjar Merah Indonesia, mitra terpercaya Anda sejak 2010."
        breadcrumbs={[{ label: 'Tentang Kami' }]}
      />
      <VisionMission />
      <CompanyHistory />
      <TeamSection />
      <StatsCounter />
      <Certifications />
    </>
  );
}
