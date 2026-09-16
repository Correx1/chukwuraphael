import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import Navbar from "@/components/shared/Navbar";
import TawkChat from "@/components/shared/TawkChat";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://chukwuraphael.com"),
  title: {
    default: "Chukwuraphael — Full-Stack Developer | Business Systems",
    template: "%s | Chukwuraphael",
  },
  description:
    "Portfolio of Chukwuraphael — Full-Stack Developer building robust business systems: e-commerce platforms, CRM, ERP, custom web applications, and workflow automations.",
  keywords: [
    "full-stack developer",
    "business systems",
    "e-commerce",
    "CRM",
    "ERP",
    "CMS",
    "web developer",
    "workflow automation",
    "Nigeria",
  ],
  authors: [{ name: "Chukwuraphael", url: "https://github.com/Correx1" }],
  creator: "Chukwuraphael",
  openGraph: {
    title: "Chukwuraphael — Full-Stack Developer | Business Systems",
    description: "Building fast, reliable business systems: e-commerce, CRM, ERP, and custom web applications.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/dp2.png",
        width: 1200,
        height: 630,
        alt: "Chukwuraphael — Full-Stack Developer & Business Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chukwuraphael — Full-Stack Developer | Business Systems",
    description: "Building fast, reliable business systems: e-commerce, CRM, ERP, and custom web applications.",
    images: ["/dp2.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body>
        <LenisProvider>
          <div className="app-container">
            <Navbar />
            <TawkChat />
            {/* Film grain overlay */}
            <div className="noise-overlay" aria-hidden="true" />
            <div id="scroll-wrapper" className="scroll-wrapper">
              {children}
            </div>
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
