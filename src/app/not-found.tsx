import Link from 'next/link';
import BrandLogo from '@/components/common/BrandLogo';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#08080a] text-[#f4f4f7] flex items-center justify-center px-5 py-20 select-none">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Link href="/" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]">
            <BrandLogo symbolSize={40} />
          </Link>
        </div>

        <div className="space-y-3">
          <span className="font-mono-meta text-xs text-[#f26522] uppercase tracking-widest font-semibold block">
            404 // NOT FOUND
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
            Page not found
          </h1>
          <p className="text-sm font-body text-white/75 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-full bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-wider font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
          >
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="px-6 py-3 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white hover:text-[#f26522] border border-white/15 hover:border-[#f26522]/50 font-mono-meta text-xs uppercase tracking-wider font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
          >
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
