import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/src/components/ui/Container';
import { Badge } from '@/src/components/ui/Badge';
import { Breadcrumb } from '@/src/components/layout/Breadcrumb';
import { BlogContent } from '@/src/components/sections/blog/BlogContent';
import { JsonLd } from '@/src/components/shared/JsonLd';
import { getBlogPost, getBlogPosts } from '@/src/lib/blog';
import { formatDate } from '@/src/lib/utils';
import { COMPANY_INFO } from '@/src/lib/constants';
import { createMetadata } from '@/src/lib/metadata';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return createMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${slug}`,
    image: post.frontmatter.image,
    type: 'article',
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    author: {
      '@type': 'Person',
      name: post.frontmatter.author,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName,
      logo: {
        '@type': 'ImageObject',
        url: COMPANY_INFO.logoUrl,
      },
    },
  };

  return (
    <>
      <JsonLd data={blogPostingJsonLd} />

      {/* Header */}
      <section className="red-gradient py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Breadcrumb
              items={[
                { label: 'Blog', href: '/blog' },
                { label: post.frontmatter.title },
              ]}
            />
            <Badge variant="accent" className="mt-6">{post.frontmatter.category}</Badge>
            <h1 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              {post.frontmatter.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-stone-300">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.frontmatter.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(post.frontmatter.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <Container>
          <article className="mx-auto max-w-3xl">
            <BlogContent content={post.content} />

            {/* Tags */}
            {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-stone-200 pt-6">
                {post.frontmatter.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            )}

            {/* Back link */}
            <div className="mt-10 pt-6 border-t border-stone-200">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Blog
              </Link>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
