import type { Metadata } from "next";
import WorkContent from "@/components/sections/WorkContent";

export const metadata: Metadata = {
  title: "Portfolio & Selected Projects | Web Developer & IT / Technical support specialist",
  description:
    "Explore web applications, e-commerce platforms, custom agency CRMs, ERP solutions, and IT systems engineered by Chukwuraphael.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Portfolio & Selected Projects | Chukwuraphael — Web Developer & IT / Technical support specialist",
    description:
      "Explore web applications, e-commerce platforms, custom agency CRMs, ERP solutions, and headless CMS integrations.",
    url: "/work",
    images: [
      {
        url: "/portfolio/ecom1.png",
        width: 1200,
        height: 630,
        alt: "Chukwuraphael Project Showcase — Clautechzs E-commerce Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Selected Projects | Chukwuraphael — Web Developer & IT / Technical support specialist",
    description:
      "Web applications, custom CRMs, e-commerce platforms, and ERP business systems.",
    images: ["/portfolio/ecom1.png"],
  },
};

export default function WorkPage() {
  return <WorkContent />;
}
