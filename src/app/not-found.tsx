import Link from 'next/link';
import BrandLogo from '@/components/common/BrandLogo';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper text-ink flex items-center justify-center px-5 py-20 select-none">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Link href="/" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text">
            <BrandLogo symbolSize={40} />
          </Link>
        </div>

        <div className="space-y-3">
          <span className="font-mono-meta text-xs text-orange-text uppercase tracking-widest font-semibold block">
            404 // NOT FOUND
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
            Page not found
          </h1>
          <p className="text-sm font-body text-ink-2 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper font-display text-xs uppercase tracking-wider font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          >
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="px-6 py-3 rounded-full bg-card hover:bg-paper-2 text-ink hover:text-orange-text border border-line hover:border-ink font-mono-meta text-xs uppercase tracking-wider font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          >
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
