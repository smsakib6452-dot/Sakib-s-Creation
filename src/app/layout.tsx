import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { SERVICES, SITE_SETTINGS } from '@/data/content';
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
  title: "Graphic Designer & Web Developer in Chattogram | Sakib's Creation",
  description:
    'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media & print design, and fast websites for growing businesses.',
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
    title: "Graphic Designer & Web Developer in Chattogram | Sakib's Creation",
    description:
      'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media & print design, and fast websites for growing businesses.',
    url: 'https://sakibscreation.vercel.app',
    siteName: "Sakib's Creation",
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Graphic Designer & Web Developer in Chattogram | Sakib's Creation",
    description:
      'Sakib — graphic designer and web developer in Chattogram, Bangladesh. Brand design, social media & print design, and fast websites for growing businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'xjdO-uynnGKNemWJupVqWWNGThWWChYrnLkdvG8PXAI',
  },
};

const socialUrls = SITE_SETTINGS.socials
  .filter((s) => s.name !== 'Email')
  .map((s) => s.url);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://sakibscreation.vercel.app/#person',
      name: 'Md Shahidul Alam Sakib',
      alternateName: ['Sakib', 'SM Sakib', 'Shahidul Alam Sakib'],
      jobTitle: 'Graphic Designer & Web Developer',
      image: 'https://sakibscreation.vercel.app/images/sakib-portrait.webp',
      url: 'https://sakibscreation.vercel.app',
      sameAs: socialUrls,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chattogram',
        addressCountry: 'BD',
      },
      knowsAbout: [
        'Graphic Design',
        'Brand Identity',
        'Social Media Design',
        'Website Design',
        'Web Development',
        'Next.js',
        'React',
      ],
      worksFor: {
        '@id': 'https://sakibscreation.vercel.app/#business',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://sakibscreation.vercel.app/#business',
      name: "Sakib's Creation",
      slogan: 'From sketch to launch',
      url: 'https://sakibscreation.vercel.app',
      logo: 'https://sakibscreation.vercel.app/brand/sakib-logo-full-dark.png',
      image: 'https://sakibscreation.vercel.app/opengraph-image',
      email: SITE_SETTINGS.email,
      telephone: '+8801839008339',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chattogram',
        addressRegion: 'Chattogram Division',
        addressCountry: 'BD',
      },
      areaServed: ['Bangladesh', 'Worldwide'],
      founder: {
        '@id': 'https://sakibscreation.vercel.app/#person',
      },
      sameAs: socialUrls,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: SERVICES.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.tagline,
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sakibscreation.vercel.app/#website',
      name: "Sakib's Creation",
      url: 'https://sakibscreation.vercel.app',
      publisher: {
        '@id': 'https://sakibscreation.vercel.app/#business',
      },
      inLanguage: 'en',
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
