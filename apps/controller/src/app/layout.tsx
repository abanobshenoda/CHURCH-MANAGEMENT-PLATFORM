import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Amiri, Inter } from 'next/font/google';
import './globals.css';
import { DirectionProvider } from '@church/ui-components/src/index';

const amiri = Amiri({ subsets: ['arabic'], weight: '400' });
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'لوحة تحكم الكنيسة',
  description: 'منصة إدارة الكنيسة',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${amiri.className} ${inter.className} font-sans antialiased`}>
        <DirectionProvider>{children}</DirectionProvider>
      </body>
    </html>
  );
}
