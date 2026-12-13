import "./globals.css";
import { site } from '@/lib/site';
import PageMotion from '@/components/PageMotion';
import ClickParticles from '@/components/ClickParticles';
import LiquidControls from '@/components/LiquidControls';
import EnquiryDialog from '@/components/enquiry/EnquiryDialog';

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col"><ClickParticles /><PageMotion /><LiquidControls /><EnquiryDialog />{children}</body>
    </html>
  );
}
