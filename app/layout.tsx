import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://eliaszpiotr.github.io'),
  icons: { icon: '/favicon.svg' },
  title: 'Eliasz Piotr Portfolio',
  description: 'Software developer in Aarhus, Denmark. Python applications, data visualization and research on watermarking AI-generated text.',
  openGraph: {
    title: 'Eliasz Piotr Portfolio',
    description: 'Software developer in Aarhus, Denmark. Python applications, data visualization and research on watermarking AI-generated text.',
    url: 'https://eliaszpiotr.github.io',
    siteName: 'Eliasz Piotr',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Eliasz Piotr — Computer Science, Python and Data' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eliasz Piotr Portfolio',
    description: 'Software developer in Aarhus, Denmark. Python applications, data visualization and research on watermarking AI-generated text.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
