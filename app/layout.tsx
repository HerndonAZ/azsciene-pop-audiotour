import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/lib/providers";
import FooterPlayer from "@/ui/FooterPlayer";
import { BG35 } from "@/styles/fonts";
import Google from "@/lib/google-tag";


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
      <Google/>ß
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
