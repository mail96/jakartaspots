import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'JKT.SPOT — Kurasi Jujur Tempat Nongkrong, WFC & Me-Time di Jakarta',
  description:
    'Direktori kurasi personal cafe, taman, dan ruang publik di Jakarta lengkap dengan skor kenyamanan, estetik, harga, suasana, dan Wi-Fi.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-[#FAF9F5] text-zinc-900 antialiased selection:bg-[#FDE047] selection:text-zinc-900">
        {children}
      </body>
    </html>
  );
}