"use client";

import Link from "next/link";
import Image from "next/image";
import { Code, FileText, Briefcase, MapPin, Calendar, Quote, Globe, Zap, Settings, GitBranch, Monitor, Check, Layout, Search, Database, Gauge, CreditCard, Cloud, ShieldCheck, Cpu } from "lucide-react";
import { FaReact, FaLaravel } from "react-icons/fa6";
import { SiTailwindcss, SiSanity, SiTypescript } from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Footer from "@/components/shared/Footer";
import "swiper/css";
import "swiper/css/pagination";

export default function AboutContent() {
  return (
    <main className="min-h-screen flex flex-col justify-between px-6 py-10 md:px-8 md:py-16 text-white relative">
      {/* Background shapes (subtle ambient look) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full border border-(--gold) opacity-30 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full border border-(--gold) opacity-20" />
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10 mt-6 mb-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-px bg-(--gold)" />
          <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Overview</span>
        </div>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight text-white mb-8">
          ABOUT <span className="text-(--gold)">ME</span>
        </h1>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center mb-12">
          {/* Column 1: Square Double-Layer Image Frame (5 cols) */}
          <div className="md:col-span-5 relative w-full aspect-square max-w-[360px] mx-auto md:mx-0">
            {/* Outer/Back Offset Frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-(--gold)/30 rounded-none -z-10" />
            {/* Inner Image Container */}
            <div className="relative w-full h-full overflow-hidden border border-white/10 bg-white/5 aspect-square">
              <Image
                src="/dp2.png"
                alt="Chukwuraphael - Full-Stack Developer & Business Systems Engineer Portrait"
                width={600}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            {/* Floating Name Overlay */}
            <div className="absolute bottom-4 left-4 z-20 bg-black/85 backdrop-blur-md border border-(--gold)/40 px-3 py-1.5 text-(--gold) font-display text-[10px] font-bold tracking-[0.25em] uppercase">
              Chukwu Raphael
            </div>
          </div>

          {/* Column 2: Main Info Summary (7 cols) */}
          <div className="md:col-span-7 space-y-6 text-white/70 leading-relaxed font-light">
            <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
              <span className="text-4xl md:text-5xl font-bold font-display text-(--gold) float-left mr-2.5 mt-1 leading-none">M</span>y work spans a wide range of solutions,
              including corporate websites, e-commerce platforms,
              content management systems, customer portals,
              administration dashboards, booking systems,
              and custom business applications.  

              <br/>

              Beyond development, I help businesses simplify
              complex workflows by connecting systems,
              automating repetitive tasks, improving data management,
              and creating digital processes that save time and increase
              productivity. 

              <br/>
              My goal is simple: to help businesses, organizations,
              and growing brands strengthen their digital
              infrastructure, improve efficiency, enhance
              user experiences, and build technology that
              remains reliable as their needs evolve.
            </p>

            <div className="pt-2">
              <Link
                href="/work"
                className="btn-gold flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 w-fit cursor-pointer"
              >
                <span>View My Projects</span>
                <FileText size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Capabilities Section */}
        <div id="what-i-do" className="mt-16 pt-16 border-t border-white/5 scroll-mt-24">
          <div className="flex flex-col items-center justify-center text-center mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-px bg-(--gold)" />
              <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Core Specialization</span>
              <span className="block w-6 h-px bg-(--gold)" />
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white uppercase text-center">
              CAPABILITIES
            </h2>
          </div>

          {/* Prose Lead-In */}
          <p className="text-white/70 text-sm md:text-base font-light leading-relaxed max-w-3xl mx-auto text-center mb-10">
            I engineer fast, secure, and modern digital applications that turn visitors into customers. Instead of just writing code, I focus on creating scalable software architectures, fluid user experiences, and automated workflows that help businesses operate efficiently and grow without friction.
          </p>

          {/* 8-Card Responsive Grid (4 cols desktop, 2 cols tablet, 1 col mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {[
              {
                title: "Responsive UI Design",
                desc: "Interfaces built to look sharp and function flawlessly across mobile, tablet, and desktop, no compromises on any screen size.",
                icon: Layout,
              },
              {
                title: "SEO Optimization",
                desc: "On-page SEO structure and technical performance tuning that helps your site get found and rank higher on search engines.",
                icon: Search,
              },
              {
                title: "CMS Integration",
                desc: "Headless CMS setups with clean, intuitive admin dashboards so you can update content without touching code.",
                icon: Database,
              },
              {
                title: "Core Web Vitals & Speed",
                desc: "Sites engineered for fast load times and smooth interactions, keeping visitors engaged instead of bouncing.",
                icon: Gauge,
              },
              {
                title: "Payment Integrations",
                desc: "Secure, reliable payment gateway setups so customers can check out with confidence, every time.",
                icon: CreditCard,
              },
              {
                title: "Deployment & Hosting",
                desc: "Production-ready deployment configurations built for reliability, uptime, and easy scaling as traffic grows.",
                icon: Cloud,
              },
              {
                title: "Ongoing Maintenance & Scaling",
                desc: "Continued support, updates, and performance monitoring as your platform evolves and your needs change.",
                icon: ShieldCheck,
              },
              {
                title: "Workflow & Ops Automation",
                desc: "Automating repetitive processes and managing CRM/ERP systems using Zapier, APIs, and custom webhooks.",
                icon: Cpu,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white/2 border border-white/5 rounded-xl p-5 hover:border-(--gold)/30 hover:bg-white/4 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-(--gold)/10 border border-(--gold)/20 text-(--gold) mb-4 group-hover:scale-105 transition-transform duration-300">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-white/95 mb-2 leading-snug group-hover:text-(--gold) transition-colors duration-300">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills Section — Single Unified Section */}
        <div className="mt-16 pt-16 border-t border-white/5">
          <div className="flex flex-col items-center justify-center text-center mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-px bg-(--gold)" />
              <Code className="text-(--gold)" size={16} />
              <span className="block w-6 h-px bg-(--gold)" />
            </div>
            <h2 className="font-display font-bold text-2xl tracking-tight text-white uppercase">
              Skills &amp; Expertise
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {[
              {
                name: "Web Application Development",
                icon: Globe,
              },
              {
                name: "React & Next.js",
                icon: FaReact,
              },
              {
                name: "TypeScript",
                icon: SiTypescript,
              },
              {
                name: "Tailwind CSS",
                icon: SiTailwindcss,
              },
              {
                name: "Laravel & PHP",
                icon: FaLaravel,
              },
              {
                name: "Headless CMS (Sanity)",
                icon: SiSanity,
              },
              {
                name: "Git & Version Control",
                icon: GitBranch,
              },
              {
                name: "Technical Operations & Systems Maintenance",
                icon: Settings,
              },
            ].map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/2 border border-white/5 hover:border-(--gold)/30 hover:bg-white/4 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white/80 group-hover:text-(--gold) group-hover:border-(--gold)/30 group-hover:scale-105 transition-all duration-300 shrink-0">
                    <Icon size={20} />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-white/90 leading-tight">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Section */}
        <div className="mt-16 pt-16 border-t border-white/5">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="block w-12 h-px bg-(--gold)" />
            <h2 className="font-display font-bold text-2xl text-white uppercase text-center">Experience</h2>
            <span className="block w-12 h-px bg-(--gold)" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              {
                role: "Frontend Developer",
                company: "Noplin Digital LLC",
                date: "Dec 2024 – present",
                projectLink: null,
                accomplishments: [
                  "Delivered custom Next.js websites, client portals, and CRM dashboards that enabled agency clients to track deliverables and manage client communication in real time.",
                  "Engineered frontend interfaces for a web-based school management platform, improving record accessibility and grade reporting.",
                  "Managed project delivery milestones and coordinated task handoffs to maintain reliable release cycles across concurrent client work.",
                  "Integrated automated lead-routing pipelines connecting customer inquiries directly into CRM sales funnels to eliminate manual entry."
                ]
              },
              {
                role: "Technical Lead",
                company: "Clautechzs Services Ltd",
                date: "Nov 2023 – present",
                projectLink: {
                  text: "Built the Clautechzs e-commerce platform featured in my portfolio",
                  href: "/work#clautechzs"
                },
                accomplishments: [
                  "Architected and deployed a mobile-responsive e-commerce and equipment rental platform with secure payment integrations and automated order confirmations.",
                  "Engineered a custom Headless CMS and AI-assisted admin dashboard for live inventory management, product catalogs, and sales analytics.",
                  "Built an offline POS system with automatic cloud synchronization upon reconnection to safeguard in-person transactions.",
                  "Manage ongoing platform infrastructure, deployment pipelines, database integrity, and security updates."
                ]
              }
            ].map((item, index) => (
              <div key={index} className="border-b border-white/5 md:border-b-0 pb-6 md:pb-0 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-white/95 text-lg sm:text-xl mb-1">{item.role}</h3>
                  
                  {/* Company & Date Meta */}
                  <div className="flex flex-row items-center justify-between gap-2 text-xs text-white/50 font-light mb-4">
                    <span className="flex items-center gap-1.5 font-medium text-white/80">
                      <Briefcase size={13} className="text-(--gold)/70" />
                      {item.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-(--gold)/70" />
                      {item.date}
                    </span>
                  </div>

                  {/* Bullet Accomplishments */}
                  <ul className="space-y-2.5 list-disc pl-4 text-sm text-white/70 font-light leading-relaxed mb-4">
                    {item.accomplishments.map((acc, aIdx) => (
                      <li key={aIdx}>{acc}</li>
                    ))}
                  </ul>
                </div>

                {/* Portfolio Project Cross-Link */}
                {item.projectLink && (
                  <div className="pt-2 border-t border-white/5 mt-2">
                    <Link
                      href={item.projectLink.href}
                      className="inline-flex items-center gap-1.5 text-xs text-(--gold) hover:text-(--gold-light) font-semibold transition-colors duration-300 group"
                    >
                      <span>{item.projectLink.text}</span>
                      <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-16 pt-16 border-t border-white/5">
          {/* Header Block */}
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-px bg-(--gold)" />
              <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Feedback</span>
              <span className="block w-6 h-px bg-(--gold)" />
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white uppercase text-center">
              Real feedback from <span className="text-(--gold)">satisfied clients</span>
            </h2>
          </div>

          {/* Swiper Slider Block */}
          <div className="max-w-2xl mx-auto w-full">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              className="w-full testimonials-swiper"
            >
              {[
                {
                  quote: "Raphael is an absolute lifesaver. Not only did he streamline our client onboarding workflows using Zapier, but he also rebuilt our portal dashboard in React. His versatility is unmatched.",
                  author: "Sarah Jenkins",
                  role: "Founder",
                  company: "Nexus Growth Partners"
                },
                {
                  quote: "A brilliant developer with an eye for detail. Raphael took our complex Figma layouts and translated them into clean, high-performance Tailwind code with smooth GSAP animations.",
                  author: "Marcus Chen",
                  role: "CTO",
                  company: "Aether Interactive"
                },
                {
                  quote: "We hired Raphael to manage our calendars and coordinate project deliverables. He went above and beyond, automating our data reporting systems and saving our team over 10 hours a week.",
                  author: "Elena Rostova",
                  role: "Operations Director",
                  company: "Zenith Solutions"
                }
              ].map((t, i) => (
                <SwiperSlide key={i} className="pb-10">
                  <div className="bg-white/2 border border-white/5 rounded-lg p-8 backdrop-blur-sm relative min-h-[220px] flex flex-col justify-between hover:border-(--gold)/20 transition-all duration-300">
                    <Quote className="text-(--gold)/10 absolute top-6 right-6" size={48} />
                    <p className="text-sm md:text-base text-white/80 italic font-light leading-relaxed mb-8 pr-12 relative z-10">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="border-t border-white/5 pt-4">
                      <span className="block font-semibold text-white text-xs uppercase tracking-wider">
                        {t.author}
                      </span>
                      <span className="block text-[10px] text-(--gold)/70 uppercase tracking-widest mt-0.5 font-light">
                        {t.role} — {t.company}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
