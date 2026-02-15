import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { ImageWithFallback } from '@/src/components/ui/ImageWithFallback';
import { formatDate } from '@/src/lib/utils';
import type { BlogPost } from '@/src/types/blog';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="h-full group">
        {post.frontmatter.image && (
          <div className="aspect-[4/3] overflow-hidden bg-stone-100 sm:aspect-[16/10]">
            <ImageWithFallback
              src={post.frontmatter.image}
              alt={post.frontmatter.title}
              width={800}
              height={500}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
              fallbackSrc="/images/team/placeholder.svg"
            />
          </div>
        )}
        <div className="p-6">
          <Badge variant="primary">{post.frontmatter.category}</Badge>
          <h3 className="mt-3 font-display text-lg font-bold text-primary-900 line-clamp-2 group-hover:text-primary-700 transition-colors">
            {post.frontmatter.title}
          </h3>
          <p className="mt-2 text-sm text-text-secondary line-clamp-2">
            {post.frontmatter.description}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.frontmatter.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
