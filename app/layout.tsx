import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SR Tuition Academy | Premium Tutor Matching in Hyderabad",
    template: "%s | SR Tuition Academy",
  },
  description:
    "Verified tutors, personalized matching, and a transparent process. Premium tutor matching service for families in Hyderabad — not a tuition center.",
  keywords: [
    "tutor matching Hyderabad",
    "home tuition Hyderabad",
    "private tutor",
    "online tuition",
    "verified tutors",
    "SR Tuition Academy",
  ],
  openGraph: {
    title: "SR Tuition Academy | Premium Tutor Matching in Hyderabad",
    description:
      "Find the perfect tutor for your child. Verified educators, personalized matching, trusted by parents.",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
