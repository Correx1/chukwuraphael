import type { Metadata } from "next";
import AboutContent from "@/components/sections/AboutContent";

export const metadata: Metadata = {
  title: "About Me | Full-Stack Developer & Technical Lead",
  description:
    "Learn about Chukwuraphael's background, technical skills in Next.js, React, Laravel, and experience engineering robust business systems, e-commerce, CRM, and workflow automation.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Chukwuraphael | Full-Stack Developer & Technical Lead",
    description:
      "Explore Chukwuraphael's background, core competencies in web development, and track record delivering business systems.",
    url: "/about",
    images: [
      {
        url: "/dp2.png",
        width: 600,
        height: 600,
        alt: "Chukwuraphael - Full-Stack Developer Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Chukwuraphael | Full-Stack Developer",
    description:
      "Explore Chukwuraphael's experience building business applications, e-commerce platforms, CRM/ERP systems, and workflow automations.",
    images: ["/dp2.png"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
