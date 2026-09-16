"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { gsap } from "gsap";
import Link from "next/link";
import { User, Briefcase, Layers } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa6";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });
      const heading = headlineRef.current?.querySelector("h1");
      if (heading) {
        tl.fromTo(
          heading,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );
      }
      tl.fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3");
      tl.fromTo(buttonsRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3");
      tl.fromTo(statsRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3");
    }, containerRef);
    return () => ctx.revert();
  }, [mounted]);

  return (
    <div ref={containerRef} className="hero-h w-full relative overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="/dp2.png"
            alt="Chukwuraphael — Full-Stack Developer and Business Systems Engineer background"
            fill
            priority
            className="object-cover object-center slide-bg"
            sizes="100vw"
          />
        </div>
      </div>

      {/* Overlays */}
      <div className="hero-overlay absolute inset-0 z-1" />
      <div className="hero-vignette absolute inset-0 z-1" />
      <div className="absolute inset-0 bg-black/60 z-1" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 py-6 sm:px-8 sm:py-16 md:px-12 -translate-y-6 sm:-translate-y-4 md:translate-y-2">
        {/* Category Line */}
        <div className="flex flex-col items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          <p className="text-white/60 font-bold tracking-widest uppercase" style={{ fontSize: "clamp(0.85rem, 2vw, 1.3rem)" }}>
            We Build
          </p>
          <span className="block w-6 h-[2px] bg-(--gold)" />
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-3 sm:mb-5 max-w-3xl mx-auto">
          <h1 className="font-display font-extrabold tracking-tight text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] leading-[1.2] text-center select-none">
            <span className="text-white block sm:inline">Digital Systems That Help Businesses</span>{" "}
            <span className="text-neutral-400 font-bold block sm:inline">operate better.</span>
          </h1>
        </div>

        {/* Typewriter */}
        <div ref={subtitleRef} className="mb-6 sm:mb-12 md:mb-16 min-h-[1.6rem] sm:min-h-[1.8rem]">
          {mounted && (
            <TypeAnimation
              sequence={[ 
                "Custom Web Applications",
                2500,
                "E-Commerce & Online Stores",
                2500,
                "Client Portals & CRM Systems",
                2500,
                "Business Workflow Automations",
                2500,
              ]}
              wrapper="p"
              className="typewriter font-bold"
              speed={40}
              deletionSpeed={65}
              repeat={Infinity}
            />
          )}
        </div>

        {/* CTAs: 1 Primary Gold + 1 Secondary Outline */}
        <div ref={buttonsRef} className="flex flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/work"
            className="btn-gold flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-300 cursor-pointer"
          >
            <Briefcase size={14} className="sm:w-4 sm:h-4" />
            <span>Portfolio</span>
          </Link>
          <Link
            href="/about"
            className="btn-outline flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-medium transition-colors duration-300 cursor-pointer"
          >
            <User size={14} className="sm:w-3.5 sm:h-3.5 text-(--gold)" />
            <span>About Me</span>
          </Link>
        </div>

        {/* Stats Strip */}
        <div
          ref={statsRef}
          className="grid grid-cols-3 gap-3 sm:gap-8 max-w-xs sm:max-w-md mx-auto mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10"
        >
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-lg sm:text-2xl text-(--gold) tracking-tight">
              99%
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-white/60 font-medium mt-0.5 whitespace-nowrap">
              Performance
            </span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-2 sm:px-4">
            <span className="font-display font-black text-lg sm:text-2xl text-(--gold) tracking-tight">
              20+
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-white/60 font-medium whitespace-nowrap mt-0.5">
              Projects Built
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-lg sm:text-2xl text-(--gold) tracking-tight">
              3+
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-white/60 font-medium whitespace-nowrap mt-0.5">
              Years Active
            </span>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="flex gap-6 mt-5 sm:mt-7 items-center justify-center">
          <Link
            href="https://www.linkedin.com/in/chukwu-raphael-8893a6249"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-white/40 hover:text-(--gold) transition-colors duration-300 cursor-pointer"
          >
            <FaLinkedin size={20} />
          </Link>
          <Link
            href="https://github.com/Correx1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-white/40 hover:text-(--gold) transition-colors duration-300 cursor-pointer"
          >
            <FaGithub size={20} />
          </Link>
          <Link
            href="https://wa.link/n7yp6l"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-white/40 hover:text-(--gold) transition-colors duration-300 cursor-pointer"
          >
            <FaWhatsapp size={20} />
          </Link>
          <Link
            href="/contact"
            aria-label="Contact Page"
            className="text-white/40 hover:text-(--gold) transition-colors duration-300 cursor-pointer"
          >
            <FaEnvelope size={20} />
          </Link>
        </div>
      </div>

    </div>
  );
}
