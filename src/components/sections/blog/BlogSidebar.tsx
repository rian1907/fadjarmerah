import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { GoldDivider } from '@/src/components/ui/GoldDivider';
import { formatDate } from '@/src/lib/utils';
import type { BlogPost, BlogCategory } from '@/src/types/blog';

interface BlogSidebarProps {
  categories: { category: BlogCategory; count: number }[];
  recentPosts: BlogPost[];
}

export function BlogSidebar({ categories, recentPosts }: BlogSidebarProps) {
  return (
    <aside className="space-y-8">
      {/* Categories */}
      <Card hover={false}>
        <CardContent>
          <h3 className="font-display text-lg font-bold text-primary-900">Kategori</h3>
          <GoldDivider className="mt-2 mb-4" width="w-12" />
          <ul className="space-y-2">
            {categories.map(({ category, count }) => (
              <li key={category}>
                <span className="flex items-center justify-between text-sm text-text-secondary hover:text-primary-700 transition-colors">
                  <span>{category}</span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs">{count}</span>
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card hover={false}>
        <CardContent>
          <h3 className="font-display text-lg font-bold text-primary-900">Artikel Terbaru</h3>
          <GoldDivider className="mt-2 mb-4" width="w-12" />
          <ul className="space-y-4">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <h4 className="text-sm font-medium text-text-primary group-hover:text-primary-700 transition-colors line-clamp-2">
                    {post.frontmatter.title}
                  </h4>
                  <span className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                    <Calendar className="h-3 w-3" />
                    {formatDate(post.frontmatter.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}
