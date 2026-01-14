import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { A11ySkipLink } from "@/components/ui/A11ySkipLink";
import { Container } from "@/components/ui/Container";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TV Explorer",
  description: "Find your next show with live TVMaze data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black bg-fixed bg-no-repeat text-slate-100 antialiased`}
      >
        <A11ySkipLink />
        <main id="main-content" className="min-h-screen py-12 sm:py-16">
          <Container className="min-h-[65vh]">{children}</Container>
        </main>
      </body>
    </html>
  );
}
