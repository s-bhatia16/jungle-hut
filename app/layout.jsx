import '@fontsource/young-serif/400.css';
import '@fontsource/mukta/400.css';
import '@fontsource/mukta/500.css';
import '@fontsource/mukta/600.css';
import './globals.css';
import { site } from '@/content/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.draft ? { index: false, follow: false } : undefined,
};

export const viewport = { themeColor: '#064e40' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
