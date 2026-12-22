import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  Playfair_Display,
  Source_Serif_4,
  Libre_Franklin,
} from "next/font/google";
import Masthead from "@/components/Masthead";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// Chomsky: font blackletter gaya masthead The New York Times (SIL OFL 1.1).
// Lisensi: ./fonts/Chomsky-LICENSE.txt
const blackletter = localFont({
  src: "./fonts/Chomsky.otf",
  weight: "400",
  variable: "--font-blackletter",
});

const playfair = Playfair_Display({
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-headline",
});

const sourceSerif = Source_Serif_4({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

const libre = Libre_Franklin({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-label",
});

export const metadata: Metadata = {
  title: "Benedictech | Kabar Pilihan, Tanpa Kebisingan",
  description:
    "Benedictech adalah media berita bisnis dan teknologi berbahasa Indonesia yang terbit setiap pagi, merangkum dan membedah kabar terpenting dari dunia bisnis dan teknologi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${blackletter.variable} ${playfair.variable} ${sourceSerif.variable} ${libre.variable}`}
    >
      <body className="min-h-screen">
        <Masthead />
        <main className="mx-auto w-full max-w-[1240px] px-4 md:px-6">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
