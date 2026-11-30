import type { Metadata } from 'next';
import { Syne, Playfair_Display, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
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
    'Where Creativity Meets Precision',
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
      description:
        "Where Creativity Meets Precision. Graphic Designer & Web Developer in Chattogram.",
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
      className={`${syne.variable} ${playfair.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#08080a] text-[#f4f4f7] antialiased selection:bg-[#f26522] selection:text-white min-h-screen"
      >
        {/* Deterministic Structured Data for Search Engines (Person + WebSite) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Subtle Film Grain Noise Texture */}
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
