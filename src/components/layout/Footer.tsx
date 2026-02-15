import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { GoldDivider } from '@/src/components/ui/GoldDivider';
import { BrandLogo } from '@/src/components/ui/BrandLogo';
import { COMPANY_INFO, NAV_LINKS, SERVICE_CATEGORIES } from '@/src/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-footer-bg text-stone-400">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(239,68,68,0.15),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(245,158,11,0.2),transparent_35%)]" />
      <div className="h-1 gold-gradient" />

      <Container className="relative py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2 lg:col-span-1">
            <BrandLogo imageClassName="bg-white/20" textClassName="text-white" />
            <p className="mt-4 text-sm leading-relaxed">
              {COMPANY_INFO.description}
            </p>
            <GoldDivider className="mt-6" width="w-12" />
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.filter((l) => !l.children).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-accent-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Layanan</h3>
            <ul className="mt-4 space-y-2">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/layanan/${service.slug}`} className="text-sm hover:text-accent-400 transition-colors">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Kontak</h3>
            <address className="mt-4 space-y-3 not-italic">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-accent-500 shrink-0" />
                <span>{COMPANY_INFO.address.street}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.province} {COMPANY_INFO.address.postalCode}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-accent-500 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-accent-400 transition-colors">{COMPANY_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-accent-500 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-accent-400 transition-colors">{COMPANY_INFO.email}</a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-accent-500 shrink-0" />
                <span>Senin - Jumat, 08:00 - 17:00 WIB</span>
              </div>
            </address>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-stone-800/80">
        <Container className="py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm md:flex-row">
            <p>&copy; {currentYear} {COMPANY_INFO.legalName}. Seluruh hak cipta dilindungi.</p>
            <div className="flex gap-4">
              <Link href="/kontak" className="hover:text-accent-400 transition-colors">Kebijakan Privasi</Link>
              <Link href="/kontak" className="hover:text-accent-400 transition-colors">Syarat &amp; Ketentuan</Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
