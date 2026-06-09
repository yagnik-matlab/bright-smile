import './sample.global.css';
import Script from 'next/script';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { SonnerToaster, Toaster } from '@/components';
import { Routes } from '@/constants/routes';

const appineventoFeUrl =
  process.env.NEXT_PUBLIC_APPINEVENTO_FE_URL ?? 'https://appinvento.io/';
const appineventoBadgeScriptUrl = `${appineventoFeUrl}appinevento-badge.js`;
const previewScriptUrl = `${appineventoFeUrl}appinevento-preview-bridge.js`;

export const metadata = {
  title: {
    default: 'BrightSmile Dental — Your Smile, Our Passion',
    template: '%s | BrightSmile Dental',
  },
  description:
    'Experience world-class dental care in a warm, modern environment. Board-certified dentists offering general dentistry, orthodontics, pediatric dentistry, oral surgery, and more. Book your appointment online today.',
  keywords: [
    'dentist',
    'dental clinic',
    'dental care',
    'orthodontics',
    'Invisalign',
    'pediatric dentistry',
    'oral surgery',
    'periodontics',
    'endodontics',
    'root canal',
    'dental implants',
    'teeth cleaning',
    'San Francisco dentist',
    'BrightSmile Dental',
  ],
  authors: [{ name: 'BrightSmile Dental' }],
  creator: 'BrightSmile Dental',
  metadataBase: new URL('https://brightsmile.dental'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'BrightSmile Dental — Your Smile, Our Passion',
    description:
      'Experience world-class dental care in a warm, modern environment. Board-certified dentists offering comprehensive dental services. Book online today.',
    url: '/',
    siteName: 'BrightSmile Dental',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrightSmile Dental — Your Smile, Our Passion',
    description:
      'Experience world-class dental care in a warm, modern environment. Book your appointment online today.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script id="appinevento-badge-config" strategy="beforeInteractive">
          {`window.__APPINEVENTO_BADGE_CONFIG__=${JSON.stringify({
            feUrl: appineventoFeUrl,
          })};`}
        </Script>
        <Script src={appineventoBadgeScriptUrl} strategy="afterInteractive" />
        <Script
          id="appinevento-preview-bridge-config"
          strategy="beforeInteractive"
        >
          {`window.__APPINEVENTO_PREVIEW_BRIDGE_CONFIG__=${JSON.stringify({
            routes: Object.values(Routes),
          })};`}
        </Script>
        <Script src={previewScriptUrl} strategy="beforeInteractive" />
        <QueryProvider>
          <LanguageProvider>
            {children}
            <SonnerToaster />
            <Toaster />
          </LanguageProvider>
        </QueryProvider>
      </body>
    </html>
  );
}