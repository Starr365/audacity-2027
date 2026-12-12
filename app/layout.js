import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'The Audacity Conference 2027: Building Success Systems',
  description: 'Lagos, 23 January 2027 at Celebr8 Center HQ, Ikeja. Hosted by Olushola Olaleye. Get your ticket.',
  openGraph: { title: 'The Audacity Conference 2027', description: 'Don’t just desire success. Build the systems that make it possible.' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {process.env.NEXT_PUBLIC_GA_ID && (<><Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" /><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}</Script></>)}
        {children}
      </body>
    </html>
  );
}
