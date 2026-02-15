'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { trackEvent } from '@/src/lib/analytics';
import { NAV_LINKS } from '@/src/lib/constants';
import { BrandLogo } from '@/src/components/ui/BrandLogo';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    async function animate() {
      const { gsap } = await import('gsap');
      const overlay = overlayRef.current;
      const menu = menuRef.current;
      if (!overlay || !menu) return;

      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(menu, { x: '100%' }, { x: '0%', duration: 0.4, ease: 'power3.out' });
    }
    animate();
  }, [isOpen]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = async () => {
    const { gsap } = await import('gsap');
    const overlay = overlayRef.current;
    const menu = menuRef.current;
    if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.2 });
    if (menu) gsap.to(menu, { x: '100%', duration: 0.3, ease: 'power3.in', onComplete: onClose });
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div ref={overlayRef} className="absolute inset-0 bg-black/60" onClick={handleClose} />
      <div ref={menuRef} className="absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 p-4">
          <BrandLogo
            showText={false}
            className="rounded-lg"
            imageClassName="h-12 w-12 rounded-lg ring-1 ring-primary-100"
          />
          <button onClick={handleClose} className="p-2 rounded-lg hover:bg-stone-100" aria-label="Tutup menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="p-4 overflow-y-auto no-scrollbar" style={{ maxHeight: 'calc(100vh - 65px)' }}>
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                {link.children ? (
                  <div>
                    <button
                      onClick={() => setExpandedItem(expandedItem === link.href ? null : link.href)}
                      className={cn(
                        'flex w-full items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors',
                        pathname.startsWith(link.href) ? 'text-primary-700 bg-primary-50' : 'text-text-primary hover:bg-stone-50'
                      )}
                    >
                      {link.label}
                      <ChevronDown className={cn('h-4 w-4 transition-transform', expandedItem === link.href && 'rotate-180')} />
                    </button>
                    {expandedItem === link.href && (
                      <ul className="ml-4 mt-1 space-y-1 border-l-2 border-primary-200 pl-4">
                        <li>
                          <Link href={link.href} className="block px-3 py-2 text-sm text-text-secondary hover:text-primary-700 rounded-lg hover:bg-primary-50">
                            Semua Layanan
                          </Link>
                        </li>
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={cn(
                                'block px-3 py-2 text-sm rounded-lg transition-colors',
                                pathname === child.href ? 'text-primary-700 bg-primary-50' : 'text-text-secondary hover:text-primary-700 hover:bg-primary-50'
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      'block px-4 py-3 text-base font-medium rounded-lg transition-colors',
                      pathname === link.href ? 'text-primary-700 bg-primary-50' : 'text-text-primary hover:bg-stone-50'
                    )}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-6 border-t border-stone-200">
            <Link
              href="/kontak"
              onClick={() => trackEvent('cta_contact_click', { source: 'mobile_menu' })}
              className="flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-primary-700 text-white hover:bg-primary-800 transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
