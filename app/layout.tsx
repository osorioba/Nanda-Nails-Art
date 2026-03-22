import type {Metadata} from 'next';
import { Noto_Serif, Manrope } from 'next/font/google';
import './globals.css';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Ateliê Digital | Experiência de Manicure de Luxo',
  description: 'Arte na ponta dos seus dedos. Experimente a precisão de mestres técnicos.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt" className={`${notoSerif.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning className="font-body bg-[#faf9f8] text-[#1a1c1c]">
        {children}
      </body>
    </html>
  );
}
