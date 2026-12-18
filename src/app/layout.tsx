import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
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
  metadataBase: new URL("https://jakartaspots.vercel.app"),
  title: {
    default: "JKT.SPOT — Kurasi Jujur Tempat di Jakarta",
    template: "%s | JKT.SPOT",
  },
  description:
    "Direktori kurasi jujur kafe, ruang kerja (WFC), dan tempat nongkrong di Jakarta lengkap dengan info fasilitas dan lokasi.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "JKT.SPOT — Kurasi Jujur Tempat di Jakarta",
    description:
      "Direktori kurasi jujur kafe, ruang kerja (WFC), dan tempat nongkrong di Jakarta.",
    url: "/",
    siteName: "JKT.SPOT",
    locale: "id_ID",
    type: "website",
  },
  verification: {
    google: "x492QWHH3i4aLeDutHLMeAceVTQ7frw8PYtM0NfcxBg",
  },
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
        <Analytics />
      </body>
    </html>
  );
}