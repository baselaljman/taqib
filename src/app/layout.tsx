import type {Metadata} from 'next';
import './globals.css';
import { WhatsappStickyBar } from '@/components/whatsapp-sticky-bar';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'الشمري للخدمات الإدارية | مكتب استشارات مستقل لتيسير المسارات النظامية',
  description: 'مكتب الشمري لتقديم الخدمات الاستشارية الإدارية، دعم تنظيم الوثائق، وتنسيق المسارات الإجرائية من خلال حلول مهنية ومستقلة تماماً.',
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
        
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17965273297"
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-17965273297');
          `}
        </Script>
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen pb-24 md:pb-32">
        {children}
        <WhatsappStickyBar />
      </body>
    </html>
  );
}
