import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { BlogPost, BlogCategory } from '@/src/types/blog';

const BLOG_DIR = path.join(process.cwd(), 'content/blog');

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'));

  const posts = files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '');
      const filePath = path.join(BLOG_DIR, filename);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      if (data.published === false) return null;

      return {
        slug,
        frontmatter: {
          title: data.title,
          description: data.description,
          date: data.date,
          author: data.author || 'Admin',
          category: data.category as BlogCategory,
          image: data.image,
          tags: data.tags || [],
          published: data.published !== false,
        },
        content,
        readingTime: readingTime(content).text.replace('read', 'baca'),
      } as BlogPost;
    })
    .filter((post): post is NonNullable<typeof post> => post !== null)
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());

  return posts;
}

export function getBlogPost(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  return {
    slug,
    frontmatter: {
      title: data.title,
      description: data.description,
      date: data.date,
      author: data.author || 'Admin',
      category: data.category as BlogCategory,
      image: data.image,
      tags: data.tags || [],
      published: data.published !== false,
    },
    content,
    readingTime: readingTime(content).text.replace('read', 'baca'),
  };
}

export function getBlogCategories(): { category: BlogCategory; count: number }[] {
  const posts = getBlogPosts();
  const categoryMap = new Map<BlogCategory, number>();

  posts.forEach((post) => {
    const count = categoryMap.get(post.frontmatter.category) || 0;
    categoryMap.set(post.frontmatter.category, count + 1);
  });

  return Array.from(categoryMap.entries()).map(([category, count]) => ({
    category,
    count,
  }));
}

export function getBlogPostsByCategory(category: BlogCategory): BlogPost[] {
  return getBlogPosts().filter((post) => post.frontmatter.category === category);
}
