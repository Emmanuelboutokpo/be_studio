import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Be.Media HOUSE | L'Excellence Visuelle Africaine",
  description:
    "Be.Media HOUSE est une agence créative spécialisée dans la production visuelle haut de gamme, le branding et la stratégie digitale en Afrique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-background text-on-surface font-inter min-h-screen">
        {children}
      </body>
    </html>
  );
}
