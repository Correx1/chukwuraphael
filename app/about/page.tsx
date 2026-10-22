import type { Metadata } from "next";
import AboutContent from "@/components/sections/AboutContent";

export const metadata: Metadata = {
  title: "About Me | Web Developer & IT / Technical support specialist",
  description:
    "Learn about Chukwuraphael's background, technical skills in Next.js, React, Laravel, and experience engineering robust web applications, e-commerce, CRM, and IT / technical support operations.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Chukwuraphael | Web Developer & IT / Technical support specialist",
    description:
      "Explore Chukwuraphael's background, core competencies in web development, and track record delivering business systems and IT operations.",
    url: "/about",
    images: [
      {
        url: "/dp2.png",
        width: 600,
        height: 600,
        alt: "Chukwuraphael - Web Developer & IT / Technical support specialist Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Chukwuraphael | Web Developer & IT / Technical support specialist",
    description:
      "Explore Chukwuraphael's experience building web applications, e-commerce platforms, CRM/ERP systems, and IT technical support.",
    images: ["/dp2.png"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
