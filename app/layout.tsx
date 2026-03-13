import type { Metadata } from "next";
import { Geist, Geist_Mono, Fugaz_One } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fugazOne = Fugaz_One({
  weight: "400",
  variable: "--font-fugaz-one",
  subsets: ["latin"],
});

const futuraRound = localFont({
  src: "../public/fonts/futura-round-medium.ttf",
  variable: "--font-futura-round",
});

const Kabel = localFont({
  src: "../public/fonts/kabel.ttf",
  variable: "--font-kabel",
});


export const metadata: Metadata = {
  title: "Diem GM Coconut Mining",
  description: "a diem GM coconut mining company web app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${futuraRound.variable} ${fugazOne.variable} ${Kabel.variable} min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
