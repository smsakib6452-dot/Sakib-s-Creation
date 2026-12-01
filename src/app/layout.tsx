import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Sakib's Creation — Graphic Designer & Web Developer in Chattogram",
  description:
    'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media design and fast, mobile-friendly websites for growing businesses.',
  keywords: [
    "Sakib's Creation",
    'Graphic Designer',
    'Social Media Designer',
    'Web Developer',
    'Web Developer Chattogram',
    'Brand Identity Design',
    'Next.js Web Developer',
    'Frontend Developer',
    'Interactive Portfolio',
  ],
  authors: [{ name: "Sakib's Creation" }],
  creator: "Sakib's Creation",
  publisher: "Sakib's Creation",
  metadataBase: new URL('https://sakibscreation.vercel.app'),
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Sakib's Creation — Graphic Designer & Web Developer in Chattogram",
    description:
      'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media design and fast, mobile-friendly websites for growing businesses.',
    url: 'https://sakibscreation.vercel.app',
    siteName: "Sakib's Creation",
    images: [
      {
        url: '/brand/sakib-logo-full-dark.png',
        width: 1024,
        height: 1024,
        alt: "Sakib's Creation — Graphic Designer & Web Developer in Chattogram",
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: "Sakib's Creation — Graphic Designer & Web Developer in Chattogram",
    description:
      'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media design and fast, mobile-friendly websites for growing businesses.',
    images: ['/brand/sakib-logo-full-dark.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'xjdO-uynnGKNemWJupVqWWNGThWWChYrnLkdvG8PXAI',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://sakibscreation.vercel.app/#person',
      name: "Sakib's Creation",
      jobTitle: 'Graphic Designer & Web Developer',
      url: 'https://sakibscreation.vercel.app',
      image: 'https://sakibscreation.vercel.app/images/sakib-portrait.webp',
      sameAs: [
        'https://github.com/smsakib6452-dot',
        'https://www.facebook.com/createsbysakib',
        'https://www.behance.net/sakibs_creation',
        'https://www.instagram.com/sakibs_creation360/',
      ],
      knowsAbout: [
        'Graphic Design',
        'Brand Identity',
        'Social Media Design',
        'Website Design',
        'Web Development',
        'Next.js',
        'React',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sakibscreation.vercel.app/#website',
      url: 'https://sakibscreation.vercel.app',
      name: "Sakib's Creation",
      slogan: 'From sketch to launch',
      description:
        'Graphic Designer & Web Developer in Chattogram, Bangladesh. Brand design, social media design and fast websites.',
      publisher: {
        '@id': 'https://sakibscreation.vercel.app/#person',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-paper text-ink antialiased selection:bg-orange selection:text-on-orange min-h-screen"
      >
        {/* Deterministic Structured Data for Search Engines (Person + WebSite) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {children}
      </body>
    </html>
  );
}
