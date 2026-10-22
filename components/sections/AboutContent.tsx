"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Code, FileText, Briefcase, MapPin, Calendar, Quote, Globe, Zap, Settings, GitBranch, Monitor, Check, Layout, Search, Database, Gauge, CreditCard, Cloud, ShieldCheck, Cpu, Mail, Sparkles, Plus, Minus, ArrowUpRight } from "lucide-react";
import { FaReact, FaLaravel } from "react-icons/fa6";
import { SiTailwindcss, SiSanity, SiTypescript } from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import Footer from "@/components/shared/Footer";
import Marquee from "react-fast-marquee";
import "swiper/css";
import "swiper/css/pagination";

const CLIENT_LOGOS = [
  { id: 1, name: "Clautechzs", image: "/brands/clautechzs.png" },
  { id: 2, name: "Noplin", image: "/brands/noplin.png" },
  { id: 3, name: "School Pilot", image: "/brands/schoolpilot.png" },
  { id: 4, name: "Nomadlt", image: "/brands/nomadlt.png" },
  { id: 5, name: "Thrive", image: "/brands/thrive.png" },
  { id: 6, name: "Bluesky", image: "/brands/bluesky_logo2.png" },
];


export default function AboutContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const testimonialSwiperRef = useRef<SwiperClass | null>(null);
  return (
    <main className="min-h-screen flex flex-col justify-between text-white relative pb-0">
      {/* Background shapes (subtle ambient look) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full border border-(--gold) opacity-30 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full border border-(--gold) opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 md:px-8 pt-8 md:pt-14 mb-12">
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
                alt="Chukwuraphael - Web Developer & IT / Technical support specialist Portrait"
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

        {/* ── Client & Company Logos Marquee (Continuous Looping with react-fast-marquee) ── */}
        <div className="mt-8 mb-4 py-6 px-4 sm:px-8 md:px-14 lg:px-20 border-y border-white/5">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 text-center mb-5 font-semibold">
            Trusted by Brands, Companies &amp; Institutions
          </p>
          <div className="relative overflow-hidden">
            <Marquee
              gradient={true}
              gradientColor="#080808"
              gradientWidth={80}
              speed={42}
              pauseOnHover={true}
              autoFill={true}
            >
              <div className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 py-2">
                {CLIENT_LOGOS.map((logo) => (
                  <div
                    key={logo.id}
                    className="relative h-9 w-24 sm:h-11 sm:w-28 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer shrink-0"
                  >
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </Marquee>
          </div>
        </div>

        {/* Capabilities Section */}
        <div id="what-i-do" className="mt-12 pt-12 scroll-mt-24">
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-6 h-px bg-(--gold)" />
              <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">OUR SERVICES</span>
              <span className="block w-6 h-px bg-(--gold)" />
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight text-white leading-snug mb-2 uppercase">
              WHAT WE DO
            </h2>
            <p className="text-white/50 text-xs sm:text-sm font-light max-w-md mx-auto">
              Scalable, high-impact digital solutions built for modern businesses.
            </p>
          </div>

          {/* 3 Featured Image Cards with Floating Text */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: "WEBSITE DEVELOPMENT",
                title: "High-Converting Web Applications",
                desc: "Fast, responsive web platforms engineered for speed and customer conversion.",
                image: "/portfolio/ecom1.png",
              },
              {
                tag: "CUSTOM ERP AND CRM",
                title: "Enterprise Portals & Operations",
                desc: "Custom business dashboards, operations management, and automated workflows.",
                image: "/portfolio/dashboard.png",
              },
              {
                tag: "IT / TECHNICAL SUPPORT",
                title: "Operations & Technical Support",
                desc: "Reliable remote IT operations, system troubleshooting, workflow automation, and infrastructure maintenance.",
                image: "/portfolio/techsupport.png",
              },
            ].map((card) => (
              <div
                key={card.tag}
                className="group relative h-[340px] sm:h-[380px] rounded-lg overflow-hidden border border-white/10 hover:border-(--gold)/50 transition-all duration-500 shadow-2xl flex flex-col justify-end p-6 sm:p-7 bg-neutral-950"
              >
                {/* Background Screenshot Image */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover object-center opacity-45 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Dark Gradient Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 group-hover:via-black/65 transition-colors duration-500" />

                {/* Floating Text Stack */}
                <div className="relative z-10">
                  <span className="block text-[11px] sm:text-xs font-mono font-bold tracking-widest text-(--gold) uppercase mb-1.5 drop-shadow">
                    {card.tag}
                  </span>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-white group-hover:text-(--gold) transition-colors duration-300 leading-snug mb-2 drop-shadow-md">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed drop-shadow">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Screenshot-Matched Split Layout: Everything Your Business Needs + Skills List */}
          <div className="mt-16 pt-16 border-t border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Heading + Tech Stack (Desktop) */}
            <div className="lg:col-span-6 flex flex-col justify-center order-1">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6 lg:mb-8">
                <span className="text-white/40 block">Everything Your</span>
                <span className="text-white/40 block">Business</span>
                <span className="text-white block">Needs Growing</span>
              </h3>

              {/* My Tech Stack Row (Desktop view: sits on the left under heading) */}
              <div className="hidden lg:block">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/80 mb-4 font-mono">
                  My tech stack
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { name: "React & Next.js", icon: FaReact, color: "text-[#61DAFB]" },
                    { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
                    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#38BDF8]" },
                    { name: "Laravel / PHP", icon: FaLaravel, color: "text-[#FF2D20]" },
                    { name: "Sanity CMS", icon: SiSanity, color: "text-[#F03E2F]" },
                    { name: "Database & SQL", icon: Database, color: "text-(--gold)" },
                  ].map((tech) => {
                    const TechIcon = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        title={tech.name}
                        className="w-12 h-12 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-(--gold)/50 shadow-[0_4px_16px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-300 hover:scale-110 group cursor-pointer"
                      >
                        <TechIcon className={`text-xl ${tech.color} group-hover:brightness-125 transition-all`} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Vertical List with 3D Embossed Dark Circular Icon Bubbles */}
            <div className="lg:col-span-6 flex flex-col gap-4.5 sm:gap-5 order-2">
              {[
                { title: "Website & Sales Funnels", icon: Globe },
                { title: "Search Engine Optimization (SEO)", icon: Search },
                { title: "Google Business Profile (Google My Business)", icon: MapPin },
                { title: "AI & Intelligent Web Apps", icon: Cpu },
                { title: "Payment & API Integrations", icon: CreditCard },
                { title: "Business Workflow & Process Automation", icon: Zap },
                { title: "Technical Operations & Maintenance", icon: Settings },
                { title: "Professional Email & Domains", icon: Mail },
              ].map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 group cursor-pointer transition-transform duration-300 hover:translate-x-2"
                  >
                    {/* 3D Embossed Glossy Circular Bubble Icon */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-[#2e2e2e] via-[#1a1a1a] to-[#080808] border border-white/20 shadow-[0_6px_16px_rgba(0,0,0,0.9),inset_0_1px_1.5px_rgba(255,255,255,0.4),inset_0_-2px_4px_rgba(0,0,0,0.8)] flex items-center justify-center text-white/90 group-hover:text-(--gold) group-hover:border-(--gold)/50 group-hover:scale-105 transition-all duration-300 shrink-0">
                      <ItemIcon size={19} />
                    </div>
                    <span className="font-display font-bold text-base sm:text-lg md:text-xl text-white/90 group-hover:text-white transition-colors duration-300 tracking-tight">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* My Tech Stack Row (Mobile view: sits beneath the list) */}
            <div className="block lg:hidden order-3 mt-4 pt-8 border-t border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/80 mb-4 font-mono">
                My tech stack
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { name: "React & Next.js", icon: FaReact, color: "text-[#61DAFB]" },
                  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
                  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#38BDF8]" },
                  { name: "Laravel / PHP", icon: FaLaravel, color: "text-[#FF2D20]" },
                  { name: "Sanity CMS", icon: SiSanity, color: "text-[#F03E2F]" },
                  { name: "Database & SQL", icon: Database, color: "text-(--gold)" },
                ].map((tech) => {
                  const TechIcon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="w-12 h-12 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-(--gold)/50 shadow-[0_4px_16px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-300 hover:scale-110 group cursor-pointer"
                    >
                      <TechIcon className={`text-xl ${tech.color} group-hover:brightness-125 transition-all`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ & Discovery Call Section */}
        <div id="faq" className="mt-16 pt-16 border-t border-white/5 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Title + Discovery Call Booking Card */}
            <div className="lg:col-span-5 flex flex-col">
              {/* Title positioned above the booking card so it aligns with FAQ */}
              <div className="mb-6">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.15]">
                  <span className="text-white block">Your questions</span>
                  <span className="text-white/40 block">answered.</span>
                </h2>
              </div>

              {/* Discovery Booking Card */}
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-md relative overflow-hidden shadow-2xl flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-36 h-36 bg-(--gold)/5 rounded-full blur-3xl pointer-events-none" />

                {/* Avatar with live status */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-(--gold) p-0.5 bg-neutral-900 shrink-0">
                    <Image
                      src="/dp2.png"
                      alt="Chukwuraphael"
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-sm text-white">Chukwu Raphael</span>
                    <span className="text-[11px] font-mono text-(--gold) uppercase tracking-wider">Available for new projects</span>
                  </div>
                </div>

                {/* Card Headline */}
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2.5 leading-snug">
                  Book a free discovery call.
                </h3>

                {/* Card Description */}
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed mb-6">
                  Learn more about how I work and how custom digital systems can help your business take the next step.
                </p>

                {/* CTA Button */}
                <div className="flex items-center gap-3">
                  <Link
                    href="/contact"
                    className="btn-gold flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 w-full sm:w-auto cursor-pointer"
                  >
                    <Calendar size={15} />
                    <span>Schedule Now</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: FAQ Accordion List */}
            <div className="lg:col-span-7 flex flex-col gap-3.5">
              {[
                {
                  id: "01",
                  question: "Can you work with my existing brand and designs?",
                  answer: "Yes, absolutely. Whether you already have Figma prototypes, an existing brand identity, or an active codebase that needs modernization, I seamlessly integrate and build upon your existing assets.",
                },
                {
                  id: "02",
                  question: "How do your pricing and payment milestones work?",
                  answer: "Projects are priced transparently based on defined deliverables with no hidden charges. Payments are usually split into structured milestones (deposit to commence work and upon final delivery, testing, and deployment).",
                },
                {
                  id: "03",
                  question: "Can non-technical team members easily manage content and updates?",
                  answer: "Yes. Every website or portal includes an intuitive, user-friendly CMS dashboard (like Sanity or a custom admin portal) allowing anyone on your team to create, edit, or delete content, products, and media without touching code.",
                },
                {
                  id: "04",
                  question: "Do you help with Google Business Profile (GMB) and SEO ranking?",
                  answer: "Yes. I handle complete Google Business Profile setup, verification assistance, category targeting, local map pack optimization, and on-page technical SEO so local and international customers easily discover your business.",
                },
                {
                  id: "05",
                  question: "What makes your development process unique?",
                  answer: "Instead of just delivering surface-level templates, I engineer comprehensive digital systems. Combining high-converting design with automated backend pipelines, fast load speeds, secure checkouts, and reliable business logic ensures your platform drives measurable revenue.",
                },
                {
                  id: "06",
                  question: "Do you offer ongoing IT support and maintenance after launch?",
                  answer: "Yes. I offer ongoing technical support, system health monitoring, regular security updates, automated backups, and on-demand feature expansion packages to ensure your platform runs uninterrupted 24/7.",
                },
                {
                  id: "07",
                  question: "How do you handle confidentiality and intellectual property rights?",
                  answer: "You retain 100% full ownership of all custom code, assets, and intellectual property upon project completion. I am also glad to sign standard Non-Disclosure Agreements (NDAs) prior to scoping.",
                },
              ].map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.id}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className={`rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                      isOpen
                        ? "bg-white/[0.05] border-(--gold)/40 shadow-lg"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* FAQ Header Row */}
                    <div className="flex items-center justify-between p-4 sm:p-5 gap-4">
                      <div className="flex items-center gap-3.5 sm:gap-4.5">
                        <span className="font-mono text-xs sm:text-sm font-semibold text-(--gold)/70 shrink-0">
                          {faq.id}
                        </span>
                        <h4 className="font-display font-bold text-sm sm:text-base text-white/95 leading-snug">
                          {faq.question}
                        </h4>
                      </div>

                      {/* Plus / Minus Icon */}
                      <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 shrink-0 transition-transform duration-300">
                        {isOpen ? <Minus size={14} className="text-(--gold)" /> : <Plus size={14} />}
                      </div>
                    </div>

                    {/* Collapsible Answer */}
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-5 pt-0 pl-11 sm:pl-12 border-t border-white/5 mt-1">
                        <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed pt-3">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
          <div
            className="max-w-2xl mx-auto w-full"
            onMouseEnter={() => {
              testimonialSwiperRef.current?.autoplay?.stop();
            }}
            onMouseLeave={() => {
              testimonialSwiperRef.current?.autoplay?.start();
            }}
          >
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 9000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              onSwiper={(swiper) => {
                testimonialSwiperRef.current = swiper;
              }}
              className="w-full testimonials-swiper"
            >
              {[
                {
                  quote:
                    "He handles both our technical support and frontend development here at Noplin, managing our daily operations and delivering multiple web projects for us. We literally call him Merlin because of his speed and how he consistently pulls off quality results right on schedule. I highly recommend him to anyone looking for someone reliable.",
                  author: "Mr. Godwin Chibuike",
                  role: "CEO",
                  company: "Noplin Ltd",
                },
                {
                  quote:
                    "When we launched our e-commerce store last year, he built the entire platform from scratch, and we have successfully processed over 270 orders so far. What I love most is how seamless order and inventory management became for us. Whether sales happen online or in our shop, everything stays recorded and updates automatically. He still handles our site updates and maintenance till date.",
                  author: "Mr. Claudio Anagbogu",
                  role: "Director",
                  company: "Clautechzs",
                },
                {
                  quote:
                    "He rebuilt our company website from the ground up and did an exceptional job. The site is now clean, super fast on mobile, and well-optimized for Google search, which has brought in steady client inquiries for our consulting services. Working with him was smooth from start to finish.",
                  author: "Lead Consultant",
                  role: "CEO",
                  company: "Thrive Consult",
                },
                {
                  quote:
                    "Getting our online store built for Cadetmart made selling products so much easier for us. Customers place orders and pay without issues, and our team tracks inventory without any manual headaches. He really understood what our retail business needed and delivered a dependable system.",
                  author: "Harmony Oluchi",
                  role: "Business Owner",
                  company: "Cadetmart",
                },
                {
                  quote:
                    "He helped our team set up our entire digital foundation, from our official company domain emails to Google business profiles and digital signature workflows. Beyond the initial setup, he is always available whenever we need technical support. If you need someone dependable for your business operations, you are in great hands.",
                  author: "Mr. Confidence Aamchree",
                  role: "Co-Founder",
                  company: "Nomad International",
                },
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
                        {t.role}, {t.company}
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
