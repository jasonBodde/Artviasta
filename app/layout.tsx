import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ilse Hoekstra | Kunstenaar & Studio",
  description:
    "Portfolio van Ilse Hoekstra uit Maassluis. Kunstwerken, workshops en exposities.",
  keywords: "kunst, schilderij, workshops, portfolio, kunstenaar, Maassluis",
  openGraph: {
    title: "Ilse Hoekstra | Kunstenaar & Studio",
    description: "Portfolio van Ilse Hoekstra uit Maassluis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white text-primary-900 font-sans">
          <Navbar />
          <main className="flex-grow pt-20">{children}</main>
          <Footer />
      </body>
    </html>
  );
}
