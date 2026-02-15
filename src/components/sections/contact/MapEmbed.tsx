import { Card } from '@/src/components/ui/Card';
import { COMPANY_INFO } from '@/src/lib/constants';

export function MapEmbed() {
  const mapSrc = `https://www.google.com/maps?q=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}&hl=id&z=17&output=embed`;

  return (
    <Card hover={false} className="overflow-hidden">
      <div className="aspect-[16/9] lg:aspect-[21/9]">
        <iframe
          src={mapSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi PT Fadjar Merah Indonesia"
        />
      </div>
    </Card>
  );
}
