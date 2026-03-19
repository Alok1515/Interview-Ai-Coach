import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Interview Coach AI — Practice Real Technical Interviews",
  description:
    "AI-powered interview simulator that behaves like a real FAANG interviewer. Practice DSA, behavioral, and system design interviews with instant feedback.",
  keywords: [
    "interview prep",
    "FAANG interview",
    "coding interview",
    "AI interviewer",
    "mock interview",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
