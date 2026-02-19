import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';

const pretendardFont = localFont({
  src: '../fonts/PretendardVariable.woff2',
  variable: '--font-pretendard',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NEEDLE',
  description: 'Drop the needle. Mark the place.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendardFont.className} bg-black antialiased`}>{children}</body>
    </html>
  );
}
