'use client';

import { useState, type FormEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { Card, CardContent } from '@/src/components/ui/Card';
import { trackEvent } from '@/src/lib/analytics';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (formData: FormData) => {
    const newErrors: Record<string, string> = {};
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name?.trim()) newErrors.name = 'Nama wajib diisi';
    if (!email?.trim()) newErrors.email = 'Email wajib diisi';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Format email tidak valid';
    if (!message?.trim()) newErrors.message = 'Pesan wajib diisi';

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      trackEvent('contact_form_validation_error', {
        source: 'contact_page',
        error_count: Object.keys(validationErrors).length,
      });
      return;
    }

    setErrors({});
    // In production, this would send to an API
    setSubmitted(true);
    trackEvent('contact_form_submit', { source: 'contact_page' });
  };

  if (submitted) {
    return (
      <Card hover={false}>
        <CardContent className="p-8 text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h3 className="mt-4 font-display text-2xl font-bold text-primary-900">Pesan Terkirim!</h3>
          <p className="mt-2 text-text-secondary">
            Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.
          </p>
          <Button className="mt-6" onClick={() => setSubmitted(false)}>
            Kirim Pesan Lagi
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card hover={false}>
      <CardContent className="p-8">
        <h3 className="font-display text-2xl font-bold text-primary-900">Kirim Pesan</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Isi formulir di bawah ini dan tim kami akan menghubungi Anda segera.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="name"
              name="name"
              label="Nama Lengkap"
              placeholder="Nama Anda"
              error={errors.name}
            />
            <Input
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="email@perusahaan.com"
              error={errors.email}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="phone"
              name="phone"
              type="tel"
              label="Nomor Telepon"
              placeholder="08xxx"
            />
            <Input
              id="subject"
              name="subject"
              label="Subjek"
              placeholder="Perihal pesan Anda"
            />
          </div>
          <Textarea
            id="message"
            name="message"
            label="Pesan"
            placeholder="Tuliskan pesan atau pertanyaan Anda..."
            rows={5}
            error={errors.message}
          />
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Send className="mr-2 h-4 w-4" />
            Kirim Pesan
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
