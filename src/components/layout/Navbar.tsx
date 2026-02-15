'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { trackEvent } from '@/src/lib/analytics';
import { NAV_LINKS } from '@/src/lib/constants';
import { Container } from '@/src/components/ui/Container';
import { BrandLogo } from '@/src/components/ui/BrandLogo';
import { MobileMenu } from './MobileMenu';
import { useScrollDirection } from '@/src/hooks/useScrollDirection';

export function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { scrollDirection, scrollY } = useScrollDirection();

  const isScrolled = scrollY > 0;
  const isHidden = scrollDirection === 'down' && scrollY > 200;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 border-b border-white/10 transition-all duration-300',
          isScrolled ? 'bg-navbar-bg/80 backdrop-blur-xl shadow-2xl' : 'bg-navbar-bg/95',
          isHidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <Container>
          <nav className="flex h-16 items-center justify-between gap-4 lg:h-20">
            <BrandLogo />

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setDropdownOpen(true)}
                  onMouseLeave={() => link.children && setDropdownOpen(false)}
                >
                  {link.children ? (
                    <>
                      <Link
                        href={link.href}
                        className={cn(
                          'flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/90 rounded-lg transition-colors hover:text-white hover:bg-white/10',
                          pathname.startsWith(link.href) && 'text-white bg-white/10'
                        )}
                      >
                        {link.label}
                        <ChevronDown className={cn('h-4 w-4 transition-transform', dropdownOpen && 'rotate-180')} />
                      </Link>
                      {dropdownOpen && (
                        <div className="absolute top-full left-0 mt-1 w-64 rounded-xl bg-white shadow-xl py-2 border border-stone-100">
                          <Link
                            href={link.href}
                            className="block px-4 py-2.5 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary-700 transition-colors"
                          >
                            Semua Layanan
                          </Link>
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                'block px-4 py-2.5 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary-700 transition-colors',
                                pathname === child.href && 'text-primary-700 bg-primary-50'
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        'px-4 py-2 text-sm font-medium text-white/90 rounded-lg transition-colors hover:text-white hover:bg-white/10',
                        pathname === link.href && 'text-white bg-white/10'
                      )}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/kontak"
                onClick={() => trackEvent('cta_contact_click', { source: 'navbar' })}
                className="hidden items-center rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-accent-600 lg:inline-flex lg:px-5 lg:py-2.5"
              >
                Hubungi Kami
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="flex flex-col gap-1.5 rounded-lg p-2 hover:bg-white/10 lg:hidden"
                aria-label="Buka menu"
              >
                <span className="block h-0.5 w-6 bg-white" />
                <span className="block h-0.5 w-6 bg-white" />
                <span className="block h-0.5 w-4 bg-white" />
              </button>
            </div>
          </nav>
        </Container>
      </header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
