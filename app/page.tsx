import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Chukwuraphael — Web Developer & IT / Technical support specialist",
  description:
    "Web Developer & IT / Technical support specialist specializing in building high-performance web applications, e-commerce platforms, CRM & ERP software, custom dashboards, and workflow automations.",
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://chukwuraphael.vercel.app/#person",
      name: "Chukwuraphael",
      jobTitle: "Web Developer & IT / Technical support specialist",
      url: "https://chukwuraphael.vercel.app",
      image: "https://chukwuraphael.vercel.app/dp2.png",
      sameAs: [
        "https://github.com/Correx1",
        "https://www.linkedin.com/in/chukwu-raphael-8893a6249",
        "https://wa.link/n7yp6l",
      ],
      knowsAbout: [
        "Web Development",
        "IT Support",
        "Technical Support",
        "React",
        "Next.js",
        "Laravel",
        "PHP",
        "TypeScript",
        "Tailwind CSS",
        "Headless CMS",
        "E-Commerce Architecture",
        "CRM & ERP Systems",
        "Workflow Automation",
      ],
      description:
        "Web Developer & IT / Technical support specialist building robust business systems, e-commerce, CRM, ERP, and custom digital applications.",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://chukwuraphael.vercel.app/#service",
      name: "Chukwuraphael — Web Development & IT Support",
      url: "https://chukwuraphael.vercel.app",
      image: "https://chukwuraphael.vercel.app/dp2.png",
      description:
        "Engineering custom web applications, e-commerce platforms, CRM/ERP management tools, and workflow automation for growing businesses.",
      provider: {
        "@id": "https://chukwuraphael.vercel.app/#person",
      },
      areaServed: {
        "@type": "Country",
        name: "Worldwide",
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
    </main>
  );
}
