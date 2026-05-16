import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AbsyCode — Engineering Scalable Web Solutions & Intelligent Systems",
  description:
    "AbsyCode is a high-end software agency specializing in Next.js web development, custom ERP systems, intelligent Telegram bots, and UI/UX design. We build scalable, beautiful digital products.",
  keywords: [
    "software agency",
    "web development",
    "Next.js",
    "ERP system",
    "Telegram bot",
    "UI/UX design",
    "AbsyCode",
  ],
  authors: [{ name: "AbsyCode" }],
  openGraph: {
    title: "AbsyCode — Engineering Scalable Web Solutions",
    description:
      "High-end software agency building web apps, ERP systems, and intelligent bots.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#080808] text-[#e8ecf4] antialiased">
        <SmoothScrollProvider>
          <div className="noise" />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

