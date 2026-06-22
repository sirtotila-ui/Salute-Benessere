import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Salute Benessere | Tutto ciò di cui hai bisogno per stare bene",
    template: "%s | Salute Benessere",
  },
  description:
    "Testata giornalistica sulla salute: articoli su alimentazione, sonno, mente e fitness. Informazione affidabile per il tuo benessere.",
  keywords: ["salute", "benessere", "alimentazione", "sonno", "fitness", "mente"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
