"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper as SwiperClass } from "swiper";
import Footer from "@/components/shared/Footer";
import "swiper/css";
import "swiper/css/pagination";

interface MediaItem {
  type: string;
  url: string;
}

function ProjectMediaSlider({
  media,
  title,
  priority,
}: {
  media: MediaItem[];
  title: string;
  priority: boolean;
}) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  if (!media || media.length === 0) {
    return (
      <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center bg-white/[0.03] border border-white/10 rounded-lg p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-(--gold)/10 border border-(--gold)/20 flex items-center justify-center text-(--gold) mb-3">
          <span className="font-mono text-xs font-bold tracking-wider">ERP</span>
        </div>
        <p className="text-white/80 text-sm font-medium">{title}</p>
        <p className="text-white/40 text-xs mt-1">Enterprise Internal Dashboard</p>
      </div>
    );
  }

  const hasMultipleSlides = media.length > 1;

  const handleSlideChange = (swiper: SwiperClass) => {
    const activeIndex = swiper.realIndex;
    const currentMedia = media[activeIndex];

    // Reset all other videos
    videoRefs.current.forEach((video, vIdx) => {
      if (video && vIdx !== activeIndex) {
        video.pause();
        video.currentTime = 0;
      }
    });

    if (currentMedia.type === "video") {
      swiper.autoplay?.stop();
      const activeVideo = videoRefs.current[activeIndex];
      if (activeVideo) {
        activeVideo.currentTime = 0;
        activeVideo.play().catch((err) => {
          console.log("Video playback interrupted or blocked:", err);
          if (hasMultipleSlides) {
            setTimeout(() => {
              swiper.slideNext();
            }, 6000);
          }
        });
      }
    } else {
      swiper.autoplay?.start();
    }
  };

  const handleVideoEnded = () => {
    if (hasMultipleSlides && swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={hasMultipleSlides ? { delay: 6000, disableOnInteraction: false } : false}
      pagination={hasMultipleSlides ? { clickable: true } : false}
      loop={hasMultipleSlides}
      allowTouchMove={hasMultipleSlides}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        if (media[0].type === "video") {
          swiper.autoplay?.stop();
        }
      }}
      onSlideChange={handleSlideChange}
      className="w-full h-full testimonials-swiper"
    >
      {media.map((med, mIdx) => {
        const fileLabel = med.url.split("/").pop()?.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") || `screenshot ${mIdx + 1}`;
        const descriptiveAlt = `${title} web application — ${fileLabel} showcase preview`;

        return (
          <SwiperSlide key={mIdx} className="w-full h-full relative overflow-hidden bg-black/20">
            {med.type === "video" ? (
              <video
                ref={(el) => {
                  videoRefs.current[mIdx] = el;
                }}
                src={med.url}
                autoPlay
                muted
                playsInline
                preload="metadata"
                onEnded={handleVideoEnded}
                className="w-full h-full object-cover object-top rounded-lg"
              />
            ) : (
              <div className="relative w-full h-full">
                <Image
                  src={med.url}
                  alt={descriptiveAlt}
                  fill
                  className="object-cover object-top rounded-lg"
                  priority={priority && mIdx === 0}
                  loading={priority && mIdx === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>
            )}
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default function WorkContent() {
  const projects = [
    {
      category: "Real Estate Platform & Multi-Portal ERP",
      title: "BlueSky City Homes",
      summary:
        "A full-stack real estate management platform and multi-portal ERP unifying a public property showcase, Customer Portal, multi-tier Ambassador (Affiliate) Portal, and internal Admin ERP for inventory, installment sales, commissions, and KYC compliance.",
      outcome: "",
      bullets: [
        "Four dedicated interfaces: Public real estate website, self-service Customer Portal, Ambassador (Affiliate) Portal, and Admin ERP console with granular RBAC permissions.",
        "Concurrency-safe plot inventory and installment sales engine with payment proof verification, automatic balance tracking, and PDF-ready invoicing.",
        "Multi-tier ambassador referral and Gen 1 / Gen 2 commission system with rank badges, Strategic Partner rates, and transaction-locked payout workflows.",
        "Staged bulk Excel (.xlsx) imports/exports, KYC document verification viewer, and automated Resend email workflows with live template customization.",
      ],
      stack: ["Laravel 13", "MySQL", "Tailwind CSS", "Alpine.js"],
      link: "https://blueskyng.com",
      media: [
        { type: "image", url: "/portfolio/blueskyng.com.webp" },
      ],
    },
    {
      category: "E-commerce Web Application",
      title: "Clautechzs",
      summary:
        " A mobile-responsive e-commerce platform with payments, Headless CMS, real time AI powered admin dashboard, sales and inventory management, rental and sales features, Offline POS features, and automated email notifications.",
      // TODO: Add outcome metric for Clautechzs (e.g. "Reduced order processing time by X% / Processed over Y orders")
      outcome: "",
      bullets: [
        "Payment gateways integration.",
        "Real-time AI-powered admin dashboard for sales analytics and inventory tracking.",
        "Offline POS mode with automatic data sync on reconnection.",
        "Dual-mode rental & sales flow with Sanity CMS for dynamic product management.",
        "Automated transactional email notifications for orders",
      ],
      stack: ["Next.js", "App Script", "Sanity CMS", "Payment Integration"],
      link: "https://clautechzs.com",
      media: [
        { type: "image", url: "/portfolio/ecom1.png" },
        { type: "image", url: "/portfolio/ecom3.png" },
        { type: "image", url: "/portfolio/ecom4.png" },
      ],
    },
    {
      category: "Client Portal & Project Management Platform",
      title: "Custom Agency CRM",
      summary:
        "An all-in-one collaborative CRM that allows agencies to manage client projects, assign tasks to team, track team tasks, AI to auto-generate project task breakdowns, overview and summary send real-time notifications, and securely handle chat messaging and billing.",
      // TODO: Add outcome metric for Custom Agency CRM (e.g. "Saved X hours/week in project coordination across Y client accounts")
      outcome: "",
      bullets: [
        "Dedicated client dashboard that lets clients view project progress, messages, and invoices in one secure place.",
        "AI-powered assistant that auto-generates task breakdowns and structures deliverables",
        "Leads management to capture contact form inquiries, promote submissions to active leads, and track deals.",
      ],
      stack: ["Next.js", "Supabase", "AI SDK", "Tailwind CSS"],
     
      media: [
        { type: "image", url: "/portfolio/noplincrm.png" },
        { type: "video", url: "/portfolio/noplincmsvid2.mp4" },
     
        { type: "video", url: "/portfolio/noplincmsvid3.mp4" },
       
      ],
    },
    {
      category: "Agency Multi-Page Website & Ecosystem",
      title: "Noplin Website & CRM",
      summary:
        "A multi-page agency website built for Noplin Ltd. It showcases their services, displays past client projects, and connects directly to their internal CRM so new inquiries are received instantly.",
      outcome: "",
      bullets: [
        "Multi-page website with clean layouts for agency services, portfolio projects, and client reviews.",
        "Contact forms connect directly to their CRM so incoming client messages are never missed.",
        "Fast loading speed and mobile-friendly design across all phones, tablets, and computers.",
        "Clear layout and search engine optimization (SEO) to help the agency get discovered on Google.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://noplin.com",
      media: [
        { type: "image", url: "/portfolio/noplin.png" },
      ],
    },
    {
      category: "Enterprise Management System",
      title: "School Pilot ERP",
      summary:
        "An all-in-one institutional ERP platform engineered to manage student records, grading curves, administrative reporting, and tuition fee billing.",
      outcome: "",
      bullets: [
        "Centralized student database for academic records, enrollment, and attendance logs.",
        "Automated grading curves and report card generators with instant GPA calculations.",
        "Tuition billing and fee management with automatic PDF invoicing and receipt generation.",
        "Granular administrative controls with role-based staff and teacher permissions.",
      ],
      stack: ["React", "Tailwind CSS", "Laravel", "MySQL"],
      link: "https://schoolpilot.online",
      media: [
        { type: "image", url: "/portfolio/schoolpilot2.png" },
      ],
    },
    {
      category: "Certificate Generation & Bulk Issuance Tool",
      title: "Xertified",
      summary:
        "A simple and powerful web application that lets organizations design professional certificates, import lists of names from spreadsheets, and download them instantly in bulk as high-quality PDFs or images.",
      // TODO: Add outcome metric for Xertified (e.g. "Cut bulk issuance time from hours to minutes / Generated over X certificates")
      outcome: "",
      bullets: [
        "Includes 10 professional prebuilt certificate templates matching academic, corporate, and award themes.",
        "Allows bulk importing of recipient names and details from Excel or CSV files with smart header auto-matching.",
        "Easy-to-use customization studio to adjust colors, border styles, font families, and sizes on the fly.",
        "Enables simple uploads of logo images and signatory signatures with automatic background removal.",
      ],
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      link: "https://xertified.vercel.app",
      media: [
        { type: "image", url: "/portfolio/xertify.png" },
        { type: "image", url: "/portfolio/xertify3.png" },
        { type: "image", url: "/portfolio/xertify5.png" },
      ],
    },
    {
      category: "Business Website",
      title: "Corrconsult",
      summary: "A corporate website and headless CMS for a marine consultancy firm.",
      // TODO: Add outcome metric for Corrconsult (e.g. "Increased online client inquiries by X% / Scaled search visibility")
      outcome: "",
      bullets: [
        "Easy-to-use Content Management System (CMS) to upload, update, and manage completed projects and job portfolios.",
        "Search engine optimized (SEO) with metadata configurations to help the business rank higher on Google search.",
        "Modern styling, professional color accents, and clean typography.",
        "Fully responsive design that looks stunning and works perfectly on all mobile, tablet, and desktop screens.",
      ],
      stack: ["Next.js", "Sanity CMS", "Tailwind CSS", "Framer Motion"],
      link: "https://corrconsult.vercel.app",
      media: [
        { type: "image", url: "/portfolio/corrconsult.png" },
        { type: "image", url: "/portfolio/corrconsult2.png" },
        { type: "image", url: "/portfolio/corrconsult3.png" },
      ],
    },
  ];

  return (
    <main className="min-h-screen flex flex-col justify-between text-white relative pb-0">
      {/* Background ambient light flare */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-(--gold)/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-(--gold)/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 md:px-8 pt-8 md:pt-12 mb-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-6 h-px bg-(--gold)" />
          <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Portfolio</span>
        </div>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight text-white mb-6">
          SELECTED <span className="text-(--gold)">PROJECTS</span>
        </h1>
        <p className="text-white/60 font-light max-w-xl mb-12">
          A selection of recent development projects, business systems, and interactive applications combining user experience design with high-performance code.
        </p>

        {/* Alternating Project Sections */}
        <div className="space-y-12 md:space-y-16">
          {projects.map((proj, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={proj.title}
                id={proj.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className={`bg-white/2 border border-white/5 rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } gap-5 md:gap-8 items-center md:min-h-[460px] hover:border-(--gold)/20 transition-all duration-500 shadow-2xl scroll-mt-24`}
              >
                {/* Left/Right Column: Swiper Media (50% width inside card) */}
                <div className="w-full md:w-1/2 aspect-4/3 sm:aspect-16/10 relative z-10 rounded-xl overflow-hidden border border-white/10 bg-white/5 shadow-lg">
                  <ProjectMediaSlider
                    media={proj.media}
                    title={proj.title}
                    priority={idx === 0}
                  />
                </div>

                {/* Left/Right Column: Text Content (50% width inside card) */}
                <div className="w-full md:w-1/2 flex flex-col justify-between py-1">
                  <div className="space-y-3.5">
                    <div>
                      {/* Underlined Category */}
                      <span className="text-(--gold) text-xs font-bold uppercase tracking-[0.2em] block w-fit pb-1">
                        {proj.category}
                      </span>
                      <h2 className="font-display font-extrabold text-2xl md:text-3xl lg:text-[2rem] text-white tracking-tight leading-tight mt-1.5">
                        {proj.title}
                      </h2>
                    </div>

                    <p className="text-white/70 text-sm md:text-base font-light leading-relaxed">
                      {proj.summary}
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-white/50 font-light leading-relaxed">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>

                    {proj.outcome && (
                      <div className="flex items-center gap-2 text-xs md:text-sm text-(--gold) font-medium bg-(--gold)/10 border border-(--gold)/20 px-3.5 py-2.5 rounded-lg">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-(--gold-light) shrink-0">
                          Key Outcome:
                        </span>
                        <span>{proj.outcome}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 mt-auto space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[0.7rem] tracking-wider text-white/40 font-mono bg-white/5 px-2.5 py-0.5 rounded border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div>
                      {proj.link && proj.link !== "#" ? (
                        <Link
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-(--gold) hover:text-(--gold-light) font-semibold text-xs tracking-wider uppercase transition-colors duration-300 group cursor-pointer"
                        >
                          <span>View Project</span>
                          <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                            →
                          </span>
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-white/40 font-semibold text-xs tracking-wider uppercase cursor-not-allowed select-none bg-white/5 px-3 py-1.5 rounded border border-white/10">
                          <span>Private / Client Project</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
