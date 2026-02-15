import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { BlogCard } from '@/src/components/sections/blog/BlogCard';
import { getBlogPosts } from '@/src/lib/blog';

export function LatestBlog() {
  const posts = getBlogPosts().slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <AnimatedSection animation="fadeUp">
          <SectionHeading
            eyebrow="Blog"
            title="Artikel & Informasi Terbaru"
            description="Ikuti artikel dan informasi terbaru seputar keamanan, SDM, dan bisnis dari tim kami."
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </AnimatedSection>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:text-primary-800 transition-colors"
          >
            Lihat Semua Artikel
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
