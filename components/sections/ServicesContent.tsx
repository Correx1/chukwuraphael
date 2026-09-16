"use client";

import { Monitor, CheckSquare, Check } from "lucide-react";
import Footer from "@/components/shared/Footer";

export default function ServicesContent() {
  const services = [
    {
      icon: Monitor,
      title: "Website & Web App Development",
      description:
        "I build fast, secure, and modern websites and applications that turn visitors into customers. I focus on creating digital experiences that load instantly, work perfectly on all devices, and rank well on search engines. I handle the technical details—from custom business systems to checkouts and admin portals—so you can focus on running your business.",
      features: [
        "Full-stack web application development (Next.js, Laravel, React)",
        "Responsive UI design engineered for speed across all devices",
        "SEO optimization (on-page metadata, performance, and Core Web Vitals)",
        "Headless CMS integration (Sanity, Supabase) and custom admin dashboards",
        "Secure payment gateway integrations and custom checkout flows",
        "Reliable deployment, hosting configurations, and CI/CD pipelines",
        "Ongoing website maintenance, feature scaling, and platform health",
      ],
    },
    {
      icon: CheckSquare,
      title: "Operations & Technical Support",
      description:
        "I provide reliable remote technical support helping teams streamline operations, automate repetitive tasks, and keep daily digital workflows running efficiently behind the scenes.",
      features: [
        "CRM & ERP setup, data synchronization, and pipeline management",
        "Workflow automations (Zapier, custom webhooks, App Script)",
        "Technical documentation, reporting, and operational task execution",
        "Email handling, leads capture integration, and customer touchpoints",
        "Website platform updates, content management, and data maintenance",
        "Online research, tool evaluations, and digital asset coordination",
      ],
    },
  ];

  return (
    <main className="min-h-screen flex flex-col justify-between text-white relative pb-0">
      {/* Background ambient grids */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 md:px-8 pt-8 md:pt-14 mb-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-px bg-(--gold)" />
          <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Offerings</span>
        </div>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight text-white mb-16">
          MY <span className="text-(--gold)">SERVICES</span>
        </h1>

        {/* Services Layout */}
        <div className="space-y-12 md:space-y-16 mb-5">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="flex flex-col md:flex-row items-start gap-10 md:gap-16 lg:gap-20 py-4"
              >
                {/* Info Column */}
                <div className="w-full md:w-[45%] space-y-5">
                  <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-(--gold)/10 border border-(--gold)/25 text-(--gold) group-hover:scale-110 transition-transform duration-300">
                    <Icon size={26} />
                  </div>
                  <h2 className="font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                    {svc.title}
                  </h2>
                  <p className="text-white/60 text-sm md:text-base font-light leading-relaxed pr-0 md:pr-4">
                    {svc.description}
                  </p>
                </div>

                {/* Features Checklist Column */}
                <div className="w-full md:w-[50%]">
                  <ul className="grid grid-cols-1 gap-3">
                    {svc.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3.5 text-xs md:text-sm text-white/75 font-light bg-white/2 border border-white/5 rounded-lg p-4 hover:border-(--gold)/20 hover:bg-white/4 transition-all duration-300"
                      >
                        <div className="w-5 h-5 flex items-center justify-center rounded-full bg-(--gold)/10 border border-(--gold)/20 text-(--gold) mt-0.5 shrink-0">
                          <Check size={11} />
                        </div>
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
