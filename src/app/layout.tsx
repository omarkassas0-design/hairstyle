import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rawan HairStyle | اللاذقية',
  description: 'تجربة عناية بالشعر والجمال في Rawan HairStyle – اللاذقية، سوريا.',
  applicationName: 'Rawan HairStyle',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
