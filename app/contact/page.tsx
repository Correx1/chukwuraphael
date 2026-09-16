import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contact | Get in Touch for Projects & Business Systems",
  description:
    "Reach out to Chukwuraphael to discuss custom web applications, e-commerce stores, CRM/ERP development, workflow automations, or technical consulting.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Chukwuraphael | Full-Stack Developer",
    description:
      "Get in touch with Chukwuraphael for web development, e-commerce, CRM/ERP systems, and technical consulting.",
    url: "/contact",
    images: [
      {
        url: "/dp2.png",
        width: 1200,
        height: 630,
        alt: "Contact Chukwuraphael",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Chukwuraphael | Full-Stack Developer",
    description:
      "Discuss web applications, e-commerce systems, CRM/ERP tooling, or workflow automations.",
    images: ["/dp2.png"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
