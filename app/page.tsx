import dynamic from 'next/dynamic';
import { HeroSection } from '@/src/components/sections/home/HeroSection';
import { ServicesOverview } from '@/src/components/sections/home/ServicesOverview';
import { AboutPreview } from '@/src/components/sections/home/AboutPreview';
import { StatsCounter } from '@/src/components/sections/home/StatsCounter';

const WhyChooseUs = dynamic(
  () => import('@/src/components/sections/home/WhyChooseUs').then((mod) => mod.WhyChooseUs),
  { loading: () => <div className="h-72 w-full" /> }
);
const LatestBlog = dynamic(
  () => import('@/src/components/sections/home/LatestBlog').then((mod) => mod.LatestBlog),
  { loading: () => <div className="h-72 w-full" /> }
);
const CTASection = dynamic(
  () => import('@/src/components/sections/home/CTASection').then((mod) => mod.CTASection),
  { loading: () => <div className="h-56 w-full" /> }
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <AboutPreview />
      <StatsCounter />
      <WhyChooseUs />
      <LatestBlog />
      <CTASection />
    </>
  );
}
