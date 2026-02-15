import type { Metadata } from 'next';
import { Container } from '@/src/components/ui/Container';
import { PageHeader } from '@/src/components/shared/PageHeader';
import { BlogList } from '@/src/components/sections/blog/BlogList';
import { BlogSidebar } from '@/src/components/sections/blog/BlogSidebar';
import { AnimatedSection } from '@/src/components/shared/AnimatedSection';
import { getBlogPosts, getBlogCategories } from '@/src/lib/blog';
import { createMetadata } from '@/src/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Blog',
  description:
    'Baca artikel dan informasi terbaru seputar keamanan, SDM, konsultasi bisnis, dan tips profesional dari PT Fadjar Merah Indonesia.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getBlogPosts();
  const categories = getBlogCategories();
  const recentPosts = posts.slice(0, 5);

  return (
    <>
      <PageHeader
        title="Blog"
        description="Artikel dan informasi terbaru dari PT Fadjar Merah Indonesia."
        breadcrumbs={[{ label: 'Blog' }]}
      />
      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AnimatedSection animation="fadeUp">
                <BlogList posts={posts} />
              </AnimatedSection>
            </div>
            <div>
              <AnimatedSection animation="fadeRight">
                <BlogSidebar categories={categories} recentPosts={recentPosts} />
              </AnimatedSection>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
