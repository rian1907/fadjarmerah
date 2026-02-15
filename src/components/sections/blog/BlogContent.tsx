import { MDXRemote } from 'next-mdx-remote/rsc';

interface BlogContentProps {
  content: string;
}

export function BlogContent({ content }: BlogContentProps) {
  return (
    <article className="prose-blog">
      <MDXRemote source={content} />
    </article>
  );
}
