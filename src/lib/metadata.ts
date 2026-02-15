import type { Metadata } from 'next';
import { COMPANY_INFO } from './constants';

const BASE_URL = COMPANY_INFO.website;

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
}

export function createMetadata({
  title,
  description,
  path = '',
  image = '/images/og-image.jpg',
  type = 'website',
}: PageMetadataOptions): Metadata {
  const url = `${BASE_URL}${path}`;
  const imageUrl = image.startsWith('http://') || image.startsWith('https://') ? image : `${BASE_URL}${image}`;
  const fullTitle = path === '' ? title : `${title} | ${COMPANY_INFO.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: COMPANY_INFO.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      locale: 'id_ID',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
