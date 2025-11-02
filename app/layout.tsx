import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '4tune Ball - Your Crypto Fortune Awaits',
  description: 'Shake the 4tune Ball for witty, crypto-native fortunes. Share your fate on X.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://4tunecookie.com'),
  openGraph: {
    title: '4tune Ball',
    description: 'Shake for your crypto fortune',
    images: ['/og-default.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '4tune Ball',
    description: 'Shake for your crypto fortune',
    images: ['/og-default.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
