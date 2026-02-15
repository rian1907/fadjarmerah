import { Container } from '@/src/components/ui/Container';
import { Breadcrumb } from '@/src/components/layout/Breadcrumb';

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHeader({ title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden red-gradient py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(245,158,11,0.2),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(255,255,255,0.14),transparent_30%)]" />
      <Container>
        <div className="relative text-center">
          <h1 className="font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-lg text-stone-300 max-w-2xl mx-auto">
              {description}
            </p>
          )}
          <div className="mt-6 flex justify-center">
            <Breadcrumb items={breadcrumbs} />
          </div>
        </div>
      </Container>
    </section>
  );
}
