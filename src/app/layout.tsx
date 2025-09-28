import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import FloatingWhatsApp from '@/components/layout/floating-whatsapp';
import Cursor from '@/components/layout/cursor';

export const metadata: Metadata = {
  title: 'Yasmim Tattu - Arte na Pele, História na Alma',
  description: 'Estúdio de tatuagem que transforma suas histórias em arte na pele. Agende sua sessão e eternize seus momentos.',
  keywords: ['tatuagem', 'tatuadora', 'estúdio de tatuagem', 'arte na pele', 'Yasmim Tattu', 'realismo', 'minimalista', 'old school'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@200..900&family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <Cursor />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <FloatingWhatsApp />
        <Toaster />
      </body>
    </html>
  );
}
