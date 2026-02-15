import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { JsonLd } from '@/src/components/shared/JsonLd';
import { COMPANY_INFO } from '@/src/lib/constants';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [{ label: 'Beranda', href: '/' }, ...items];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? `${COMPANY_INFO.website}${item.href}` : undefined,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            return (
              <li key={index} className="flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/50" />}
                {isLast ? (
                  <span className="text-accent-400 font-medium">{item.label}</span>
                ) : (
                  <Link
                    href={item.href || '/'}
                    className={cn(
                      'text-white/70 hover:text-white transition-colors',
                      index === 0 && 'flex items-center gap-1'
                    )}
                  >
                    {index === 0 && <Home className="h-3.5 w-3.5" />}
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
