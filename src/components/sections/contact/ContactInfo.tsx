import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { GoldDivider } from '@/src/components/ui/GoldDivider';
import { COMPANY_INFO } from '@/src/lib/constants';

const contactItems = [
  {
    icon: <MapPin className="h-5 w-5" />,
    label: 'Alamat',
    value: `${COMPANY_INFO.address.street}, ${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.province} ${COMPANY_INFO.address.postalCode}`,
    href: COMPANY_INFO.mapsUrl,
  },
  {
    icon: <Phone className="h-5 w-5" />,
    label: 'Telepon',
    value: COMPANY_INFO.phone,
    href: `tel:${COMPANY_INFO.phone}`,
  },
  {
    icon: <Mail className="h-5 w-5" />,
    label: 'Email',
    value: COMPANY_INFO.email,
    href: `mailto:${COMPANY_INFO.email}`,
  },
  {
    icon: <MessageCircle className="h-5 w-5" />,
    label: 'WhatsApp',
    value: `+${COMPANY_INFO.whatsapp}`,
    href: `https://wa.me/${COMPANY_INFO.whatsapp}`,
  },
  {
    icon: <Clock className="h-5 w-5" />,
    label: 'Jam Operasional',
    value: 'Senin - Jumat, 08:00 - 17:00 WIB',
    href: undefined,
  },
];

export function ContactInfo() {
  return (
    <Card hover={false}>
      <CardContent className="p-8">
        <h3 className="font-display text-2xl font-bold text-primary-900">Informasi Kontak</h3>
        <GoldDivider className="mt-3 mb-6" width="w-12" />
        <address className="not-italic space-y-5">
          {contactItems.map((item) => (
            <div key={item.label} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">{item.label}</p>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm text-text-primary hover:text-primary-700 transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-text-primary">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </address>
      </CardContent>
    </Card>
  );
}
