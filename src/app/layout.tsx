import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import MobileCtaBar from '@/components/layout/mobile-cta-bar';
import { CONTACT_INFO } from '@/lib/constants';
import { ReservationProvider } from '@/context/reservation-context';
import ReservationModal from '@/components/layout/reservation-modal';

const title = 'Bistro Timorossi - Restaurant in Ingelheim';
const description = 'Genießen Sie mediterrane Küche, Tapasfreuden und erlesene Weine in unserem gemütlichen Bistro in Ingelheim. Wir bieten auch Abholservice und Catering.';

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s | Bistro Timorossi',
  },
  description: description,
  openGraph: {
    title: title,
    description: description,
    type: 'website',
    locale: 'de_DE',
    url: 'https://bistro-timorossi.de', // Replace with actual domain
    siteName: 'Bistro Timorossi',
     images: [
      {
        url: '/og-image.jpg', // Replace with a real image path
        width: 1200,
        height: 630,
        alt: 'Atmosphäre im Bistro Timorossi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: title,
    description: description,
    // 'images': ['/twitter-image.jpg'], // Replace with a real image path
  },
  alternates: {
    canonical: '/', // Replace with actual domain
  },
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: CONTACT_INFO.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hammergasse 6',
      addressLocality: 'Ingelheim am Rhein',
      postalCode: '55218',
      addressCountry: 'DE',
    },
    telephone: CONTACT_INFO.phone1,
    email: CONTACT_INFO.email,
    url: 'https://bistro-timorossi.de', // Replace with actual domain
    servesCuisine: 'Mediterranean',
    priceRange: '€€',
    openingHoursSpecification: [
        {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        opens: '16:30',
        closes: '17:30',
        description: 'Bestell- & Abholzeiten für Tapasfreuden'
      }
    ]
  };
  
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ReservationProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <MobileCtaBar />
          <ReservationModal />
          <Toaster />
        </ReservationProvider>
      </body>
    </html>
  );
}
