import type { Metadata } from 'next';
import { Russo_One } from 'next/font/google';
import '../styles/globals.css';
import NavbarWithSidebar from '@/components/NavbarWithSidebar'; // 💡 nuevo componente

const russoOne = Russo_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-russo-one',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Chiquito’s URLs',
  description: 'Acorta URLs como un fiera',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={russoOne.variable}>
        <NavbarWithSidebar>{children}</NavbarWithSidebar>
      </body>
    </html>
  );
}
