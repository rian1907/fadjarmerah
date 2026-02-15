import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { GSAPProvider } from '@/src/components/shared/GSAPProvider';
import { BackToTop } from '@/src/components/shared/BackToTop';
import { WhatsAppFloat } from '@/src/components/shared/WhatsAppFloat';
import { JsonLd } from '@/src/components/shared/JsonLd';
import { COMPANY_INFO } from '@/src/lib/constants';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.name} — ${COMPANY_INFO.tagline}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.description,
  metadataBase: new URL(COMPANY_INFO.website),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: COMPANY_INFO.name,
    description: COMPANY_INFO.description,
    url: COMPANY_INFO.website,
    siteName: COMPANY_INFO.name,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: COMPANY_INFO.name,
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: COMPANY_INFO.name,
    description: COMPANY_INFO.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_INFO.legalName,
  url: COMPANY_INFO.website,
  logo: COMPANY_INFO.logoUrl,
  description: COMPANY_INFO.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.address.street,
    addressLocality: COMPANY_INFO.address.city,
    addressRegion: COMPANY_INFO.address.province,
    postalCode: COMPANY_INFO.address.postalCode,
    addressCountry: 'ID',
  },
  telephone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <head>
        <link rel="manifest" href="/icons/site.webmanifest" />
        <meta name="theme-color" content="#991b1b" />
      </head>
      <body className="antialiased font-sans">
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <JsonLd data={organizationJsonLd} />
        <GSAPProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <WhatsAppFloat />
        </GSAPProvider>
      </body>
    </html>
  );
}
