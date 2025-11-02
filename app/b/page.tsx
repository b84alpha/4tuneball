import { Metadata } from 'next';
import Link from 'next/link';
import { getFortuneByIndex } from '@/lib/fortunes';
import { getFortuneById } from '@/lib/ai';

const FORTUNE_MODE = process.env.FORTUNE_MODE || 'file';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://4tunecookie.com';

interface PageProps {
  searchParams: { i?: string };
}

function getFortune(id: number): string {
  if (FORTUNE_MODE === 'ai') {
    const cached = getFortuneById(id);
    return cached || 'This fortune has expired—shake again.';
  } else {
    return getFortuneByIndex(id);
  }
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const idParam = searchParams.i;
  const id = idParam ? parseInt(idParam, 10) : 0;

  let fortuneText = 'Shake for your fortune';

  if (!isNaN(id)) {
    fortuneText = getFortune(id);
  }

  const ogImageUrl = `${SITE_URL}/api/og?i=${id}`;

  return {
    title: `4tune Ball - ${fortuneText}`,
    description: fortuneText,
    openGraph: {
      title: '4tune Ball',
      description: fortuneText,
      images: [ogImageUrl],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: '4tune Ball',
      description: fortuneText,
      images: [ogImageUrl],
    },
  };
}

export default function PermalinkPage({ searchParams }: PageProps) {
  const idParam = searchParams.i;
  const id = idParam ? parseInt(idParam, 10) : 0;

  let fortuneText = 'Shake for your fortune';

  if (!isNaN(id)) {
    fortuneText = getFortune(id);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full mx-auto text-center">
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6 animate-fortune-fade-in">
          4tune Ball
        </h1>

        {/* Fortune display */}
        <div className="relative bg-white/80 backdrop-blur-sm border-4 border-gray-800/80 rounded-3xl p-8 sm:p-12 my-8 shadow-2xl animate-fortune-fade-in"
          style={{ animationDelay: '0.15s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-rose-50/50 rounded-3xl -z-10" />
          <p className="text-2xl sm:text-4xl font-medium text-gray-800 leading-relaxed">
            {fortuneText}
          </p>
        </div>

        {/* Back link */}
        <Link
          href="/"
          className="inline-block px-8 py-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold rounded-xl hover:from-gray-900 hover:to-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600/50 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 animate-fortune-fade-in"
          style={{ animationDelay: '0.3s' }}
        >
          Shake for Your Own Fortune
        </Link>

        {/* Footer */}
        <footer className="mt-12 text-xs text-gray-400/80 select-none">
          <span className="inline-block animate-footer-wiggle transition-colors hover:text-rose-400 cursor-default">
            powered by bad luck™ | 4tune
          </span>
        </footer>
      </div>
    </div>
  );
}
