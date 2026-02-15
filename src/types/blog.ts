export interface BlogPostFrontmatter {
  title: string;
  description: string;
  date: string;
  author: string;
  category: BlogCategory;
  image?: string;
  tags?: string[];
  published?: boolean;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogPostFrontmatter;
  content: string;
  readingTime: string;
}

export type BlogCategory =
  | 'Keamanan'
  | 'SDM'
  | 'Konsultasi'
  | 'Konstruksi'
  | 'Perusahaan'
  | 'Tips';
