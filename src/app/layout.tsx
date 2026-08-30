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
  title: "SAKIB'S CREATION — Where Creativity Meets Precision",
  description:
    "Official portfolio of SAKIB'S CREATION. Where Creativity Meets Precision. Designing Ideas. Building Experiences. Creating What's Next. Specializing in Graphic Design, AI-Driven Website Building, App Building, UI/UX Design, and Interactive Digital Experiences.",
  keywords: [
    "Sakib's Creation",
    "SAKIB'S CREATION",
    'Where Creativity Meets Precision',
    'Design Build Experiment Create',
    'Graphic Designer',
    'AI Website Builder',
    'Web Designer',
    'App Builder',
    'UI/UX Designer',
    'Creative Digital Creator',
    'Interactive Portfolio',
    'Next.js Animated Portfolio',
    'GSAP Animation',
  ],
  authors: [{ name: "SAKIB'S CREATION" }],
  creator: "SAKIB'S CREATION",
  publisher: "SAKIB'S CREATION",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "SAKIB'S CREATION — Where Creativity Meets Precision",
    description:
      "I don't just design. I create digital experiences. Where Creativity Meets Precision. Discover selected works, creative playground, services, tools, and the continuous learning journey.",
    url: 'https://sakibscreation.com',
    siteName: "SAKIB'S CREATION",
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
        width: 1600,
        height: 900,
        alt: "SAKIB'S CREATION — Where Creativity Meets Precision",
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "SAKIB'S CREATION — Where Creativity Meets Precision",
    description:
      "I don't just design. I create digital experiences. Graphic Design, AI Website Building, App Prototyping & UI/UX.",
    images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85'],
  },
  robots: {
    index: true,
    follow: true,
  },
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
        {/* Subtle Film Grain Noise Texture */}
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
