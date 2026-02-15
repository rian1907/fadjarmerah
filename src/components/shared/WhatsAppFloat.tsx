'use client';

import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/src/lib/constants';
import { trackEvent } from '@/src/lib/analytics';

export function WhatsAppFloat() {
  const message = encodeURIComponent('Halo PT Fadjar Merah Indonesia, saya ingin bertanya mengenai layanan Anda.');
  const url = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:bg-green-600 hover:scale-110"
      aria-label="Hubungi kami via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
