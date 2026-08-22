import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SITE_METADATA } from '@/data/navigation';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: SITE_METADATA.seo.home.title,
    template: '%s | Ārohana Consultancy',
  },
  description: SITE_METADATA.seo.home.description,
  metadataBase: new URL('https://byarohana.com'),
  openGraph: {
    title: SITE_METADATA.seo.home.title,
    description: SITE_METADATA.seo.home.description,
    url: 'https://byarohana.com',
    siteName: 'Ārohana Consultancy',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-cream text-charcoal flex flex-col justify-between selection:bg-terracotta/20 selection:text-charcoal">
        <Header />
        <main className="flex-grow pt-24 md:pt-28">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
