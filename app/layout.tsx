import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LibraDigit AI - AI-Powered Digital Archive Solutions",
  description: "Transform your document digitization with AI-powered OCR, intelligent metadata extraction, and enterprise-grade archival solutions. Built for libraries, institutions, and businesses.",
  keywords: ["digital archive", "OCR", "AI", "document digitization", "library software", "archival solutions"],
  authors: [{ name: "LibraDigit AI" }],
  openGraph: {
    title: "LibraDigit AI - AI-Powered Digital Archive Solutions",
    description: "Transform your document digitization with AI-powered OCR and enterprise-grade archival solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
