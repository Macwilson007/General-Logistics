import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "General Logistics | Global Transport & Logistics Solutions",
  description:
    "General Logistics is a leading company in transport and logistics with global coverage. We provide Air Freight, Ocean Freight, Inland Transport, Warehousing, and Supply Chain Solutions.",
  keywords: [
    "logistics",
    "freight",
    "shipping",
    "supply chain",
    "warehousing",
    "air freight",
    "ocean freight",
  ],
  openGraph: {
    title: "General Logistics | Global Transport & Logistics Solutions",
    description:
      "Leading company in transport and logistics with global coverage.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
