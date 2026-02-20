import type {Metadata} from 'next';
import './globals.css';
import { WhatsappStickyBar } from '@/components/whatsapp-sticky-bar';

export const metadata: Metadata = {
  title: 'الشمري | خدمات إدارية واستشارية مستقلة لتيسير المسارات النظامية',
  description: 'مكتب الشمري لتقديم الخدمات الاستشارية الإدارية، دعم المعاملات، وتنسيق المسارات النظامية باستخدام حلول مهنية ومستقلة تماماً.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen pb-24 md:pb-32">
        {children}
        <WhatsappStickyBar />
      </body>
    </html>
  );
}
