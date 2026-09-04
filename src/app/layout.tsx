import type { Metadata } from 'next';
import { Poppins, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AdminFloatingTrigger } from '@/components/admin/AdminFloatingTrigger';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { KreovixLoader } from '@/components/motion/KreovixLoader';
import { SITE_METADATA } from '@/data/navigation';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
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
    <html lang="en" className={`${poppins.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-stodio-bg text-stodio-white font-sans flex flex-col justify-between selection:bg-stodio-red selection:text-white">
        <SmoothScrollProvider>
          <KreovixLoader />
          <CustomCursor />
          <Header />
          <main className="flex-grow pt-24 md:pt-28">{children}</main>
          <Footer />
          <AdminFloatingTrigger />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
