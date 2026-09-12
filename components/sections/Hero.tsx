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
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 py-6 sm:px-16 sm:py-24 md:px-24 -translate-y-6 sm:-translate-y-4 md:translate-y-2">
        {/* Category Line */}
        <div className="flex flex-col items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          <p className="text-white/60 font-bold tracking-widest uppercase" style={{ fontSize: "clamp(0.85rem, 2vw, 1.3rem)" }}>
            We Build
          </p>
          <span className="block w-6 h-[2px] bg-(--gold)" />
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-4 sm:mb-8 max-w-3xl mx-auto">
          <h1 className="text-white font-extrabold tracking-tight leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
           Digital Systems That Help Businesses Operate Better
          </h1>
        </div>

        {/* Typewriter */}
        <div ref={subtitleRef} className="mb-6 sm:mb-12 md:mb-16 min-h-[1.6rem] sm:min-h-[1.8rem]">
          {mounted && (
            <TypeAnimation
              sequence={[ 
                "E-Commerce Platforms",
                3000,
                "CRM & Client Portals",
                3000,
                "ERP & Management Systems",
                3000,
                "Headless CMS Websites",
                3000,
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
            href="/contact"
            className="btn-outline flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-medium transition-colors duration-300 cursor-pointer"
          >
            <FaEnvelope size={14} className="sm:w-3.5 sm:h-3.5 text-(--gold)" />
            <span>Get in Touch</span>
          </Link>
        </div>

        {/* Social Icons Row */}
        <div className="flex gap-6 mt-5 sm:mt-8 items-center justify-center">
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
