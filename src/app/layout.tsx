import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Rawan HairStyle | Latakia', description: 'A considered approach to beautiful hair. Discover Rawan HairStyle in Latakia and explore the salon experience.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
