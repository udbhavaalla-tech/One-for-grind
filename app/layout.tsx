import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteMotion from "@/components/RouteMotion";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "One for Grind | Learn. Build. Get ahead.", template: "%s | One for Grind" },
  description: "A student field guide to learning resources, practical projects, useful tools, and opportunities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geistSans.variable + " " + geistMono.variable}>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
        <Navbar />
        <main id="main-content" className="flex-1"><RouteMotion>{children}</RouteMotion></main>
        <Footer />
      </body>
    </html>
  );
}


