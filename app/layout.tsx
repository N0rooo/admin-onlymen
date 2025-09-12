import { Toaster } from 'sonner';
import { Poppins } from 'next/font/google';
import Head from 'next/head';
import './globals.css';
import Script from 'next/script';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
});

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: 'OnlyMen',
  description: 'Description de OnlyMen',
  alternates: {
    canonical: 'https://www.onlymencreators.com/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={poppins.className}>
      <Head>
        <meta property="og:image" content="<generated>" />
        <meta property="og:image:type" content="<generated>" />
        <meta property="og:image:width" content="<generated>" />
        <meta property="og:image:height" content="<generated>" />
        <meta name="twitter:image" content="<generated>" />
        <meta name="twitter:image:type" content="<generated>" />
        <meta name="twitter:image:width" content="<generated>" />
        <meta name="twitter:image:height" content="<generated>" />
      </Head>
      <body>
        <Script id="anti-copy-script" strategy="afterInteractive">
          {`
    var noPrint = true;
    var noScreenshot = true;
    `}
        </Script>
        <Script
          src="https://pdfanticopy.com/noprint.js"
          type="text/javascript"
          strategy="afterInteractive"
        />{' '}
        <main
          className="flex min-h-screen flex-col items-center dark:text-dark"
          suppressHydrationWarning
        >
          {children}
          <Toaster position="top-center" richColors />
          
        </main>
      </body>
    </html>
  );
}
