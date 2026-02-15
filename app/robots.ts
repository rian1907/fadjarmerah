import type { MetadataRoute } from 'next';
import { COMPANY_INFO } from '@/src/lib/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${COMPANY_INFO.website}/sitemap.xml`,
  };
}
