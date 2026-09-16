import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: "Chukwuraphael — Full-Stack Developer | Business Systems",
  description:
    "Full-Stack Developer specializing in building high-performance business systems: e-commerce platforms, CRM & ERP software, custom dashboards, and workflow automations.",
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://chukwuraphael.com/#person",
      name: "Chukwuraphael",
      jobTitle: "Full-Stack Developer & Business Systems Engineer",
      url: "https://chukwuraphael.com",
      image: "https://chukwuraphael.com/dp2.png",
      sameAs: [
        "https://github.com/Correx1",
        "https://www.linkedin.com/in/chukwu-raphael-8893a6249",
        "https://wa.link/n7yp6l",
      ],
      knowsAbout: [
        "Full-Stack Web Development",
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
        "Full-Stack Developer building robust business systems, e-commerce, CRM, ERP, and custom digital applications.",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://chukwuraphael.com/#service",
      name: "Chukwuraphael — Business Systems & Web Engineering",
      url: "https://chukwuraphael.com",
      image: "https://chukwuraphael.com/dp2.png",
      description:
        "Engineering custom web applications, e-commerce platforms, CRM/ERP management tools, and workflow automation for growing businesses.",
      provider: {
        "@id": "https://chukwuraphael.com/#person",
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
