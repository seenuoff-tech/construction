import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import EntryPopup from '@/components/EntryPopup';
import AdminHider from '@/components/AdminHider';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Avishtra Realtors | Real Estate Consultants in Chennai',
  description:
    'Find luxury apartments, villas, and residential plots in Chennai from top builders including Brigade, TVS, DRA, Radiance, Puravankara, Sobha, Prestige, and more.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-white text-gray-900 antialiased`}>
        <AdminHider>
          <Navbar />
        </AdminHider>
        {children}
        <AdminHider>
          <FloatingContact />
          <Footer />
          <EntryPopup />
        </AdminHider>
      </body>
    </html>
  );
}
