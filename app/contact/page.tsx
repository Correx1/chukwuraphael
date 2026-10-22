import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contact | Get in Touch for Projects & Technical Support",
  description:
    "Reach out to Chukwuraphael to discuss web development, IT operations, e-commerce stores, CRM/ERP systems, workflow automations, or technical consulting.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Chukwuraphael | Web Developer & IT / Technical support specialist",
    description:
      "Get in touch with Chukwuraphael for web development, IT operations, e-commerce, CRM/ERP systems, and technical consulting.",
    url: "/contact",
    images: [
      {
        url: "/dp2.png",
        width: 1200,
        height: 630,
        alt: "Contact Chukwuraphael — Web Developer & IT / Technical support specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Chukwuraphael | Web Developer & IT / Technical support specialist",
    description:
      "Discuss web applications, e-commerce systems, IT operations, CRM/ERP tooling, or workflow automations.",
    images: ["/dp2.png"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
