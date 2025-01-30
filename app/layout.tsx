import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/providers";
import FooterPlayer from "@/ui/FooterPlayer";
import { BG15, BG35, BG79, greatVibes } from "@/styles/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Audioguías: Poder Del Veneno",
  description: "Audioguías: Poder Del Veneno",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${BG35.className} antialiased bg-black`}
      >
        <Providers>
        {children}
        <FooterPlayer/>
        </Providers>

      </body>
    </html>
  );
}
