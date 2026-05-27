import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jamolbek Baltabayev | Portfolio",
  description:
    "Portfolio of Jamolbek Baltabayev — student, web developer, and Al-Xorazmiy vorislari participant. SAT 1280, IELTS 5.5.",
  keywords: [
    "Jamolbek Baltabayev",
    "portfolio",
    "React",
    "Next.js",
    "SAT",
    "IELTS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
