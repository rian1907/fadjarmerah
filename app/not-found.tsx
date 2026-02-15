import { Container } from '@/src/components/ui/Container';
import { Button } from '@/src/components/ui/Button';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center red-gradient">
      <Container>
        <div className="text-center">
          <h1 className="font-display text-8xl font-bold text-accent-400 md:text-9xl">404</h1>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Halaman Tidak Ditemukan
          </h2>
          <p className="mt-4 text-lg text-stone-300 max-w-md mx-auto">
            Maaf, halaman yang Anda cari tidak tersedia. Silakan kembali ke halaman utama.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="/" size="lg" variant="white">
              Kembali ke Beranda
            </Button>
            <Button href="/kontak" size="lg" variant="secondary" className="border-white/30 text-white hover:bg-white/10">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
