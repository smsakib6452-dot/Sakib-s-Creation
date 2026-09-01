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
  title: "Sakib's Creation — Graphic Designer, Web Developer & UI/UX Designer",
  description:
    "Official portfolio of Sakib's Creation. Where Creativity Meets Precision. I design brands, modern websites, and digital experiences across graphic design, front-end web development, and UI/UX.",
  keywords: [
    "Sakib's Creation",
    'Graphic Designer',
    'Web Developer',
    'UI/UX Designer',
    'Brand Identity Design',
    'Next.js Web Developer',
    'Frontend Developer',
    'Where Creativity Meets Precision',
    'Interactive Portfolio',
  ],
  authors: [{ name: "Sakib's Creation" }],
  creator: "Sakib's Creation",
  publisher: "Sakib's Creation",
  metadataBase: new URL('https://sakib-s-creation.vercel.app'),
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Sakib's Creation — Graphic Designer, Web Developer & UI/UX Designer",
    description:
      "I design brands, modern websites, and digital experiences. Discover selected works, core services, and creative case studies.",
    url: 'https://sakib-s-creation.vercel.app',
    siteName: "Sakib's Creation",
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
        width: 1600,
        height: 900,
        alt: "Sakib's Creation — Graphic Designer, Web Developer & UI/UX Designer",
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Sakib's Creation — Graphic Designer, Web Developer & UI/UX Designer",
    description:
      "I design brands, modern websites, and digital experiences. Graphic Design, Web Development & UI/UX.",
    images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://sakib-s-creation.vercel.app/#person',
      name: "Sakib's Creation",
      jobTitle: 'Graphic Designer & Web Developer',
      url: 'https://sakib-s-creation.vercel.app',
      image: 'https://sakib-s-creation.vercel.app/images/sakib-portrait.webp',
      sameAs: [
        'https://github.com/smsakib6452-dot',
        'https://behance.net',
        'https://instagram.com',
      ],
      knowsAbout: [
        'Graphic Design',
        'Brand Identity',
        'Website Design',
        'Web Development',
        'UI/UX Design',
        'Next.js',
        'React',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sakib-s-creation.vercel.app/#website',
      url: 'https://sakib-s-creation.vercel.app',
      name: "Sakib's Creation",
      description:
        "Where Creativity Meets Precision. Graphic Design, Web Development & UI/UX Portfolio.",
      publisher: {
        '@id': 'https://sakib-s-creation.vercel.app/#person',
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
