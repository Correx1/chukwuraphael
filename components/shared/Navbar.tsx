"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;
    if (!drawer || !overlay) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      // Set initial positions off-screen immediately on mount
      gsap.set(drawer, { x: "105%", visibility: "hidden" });
      gsap.set(overlay, { opacity: 0, pointerEvents: "none" });
      return;
    }

    if (open) {
      gsap.set(drawer, { visibility: "visible" });
      gsap.set(overlay, { pointerEvents: "auto" });
      gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(drawer, { x: "0%", duration: 0.45, ease: "power4.out" });
      gsap.fromTo(
        linksRef.current?.querySelectorAll("a") ?? [],
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, duration: 0.35, ease: "power3.out", delay: 0.15 }
      );
    } else {
      gsap.to(overlay, { opacity: 0, duration: 0.25, onComplete: () => gsap.set(overlay, { pointerEvents: "none" }) });
      gsap.to(drawer, {
        x: "105%",
        duration: 0.35,
        ease: "power3.in",
        onComplete: () => gsap.set(drawer, { visibility: "hidden" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Trigger — fixed to viewport/frame */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="navigation-drawer"
        className="fixed z-900 w-11 h-11 flex items-center justify-center rounded bg-black/80 border border-(--gold)/25 backdrop-blur-md hover:border-(--gold)/70 transition-colors duration-300 cursor-pointer group"
        style={{
          top: "calc(var(--frame, 0px) + 1.75rem)",
          right: "calc(var(--frame, 0px) + 1.5rem)",
        }}
      >
        <div className="flex flex-col gap-1.5 w-5 items-end">
          <span className="w-full h-[3px] bg-(--gold) rounded-full transition-all duration-300 group-hover:translate-x-[-2px]" />
          <span className="w-2/3 h-[3px] bg-(--gold) rounded-full transition-all duration-300 group-hover:w-full" />
        </div>
      </button>

      {/* Backdrop — always in DOM, GSAP controls opacity */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className="fixed z-950 bg-black/60 backdrop-blur-sm cursor-pointer opacity-0 pointer-events-none"
        style={{
          top: "var(--frame, 0px)",
          left: "var(--frame, 0px)",
          right: "var(--frame, 0px)",
          height: "calc(100vh - 2 * var(--frame, 0px))",
        }}
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        id="navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Main Navigation Drawer"
        className="fixed z-1000 w-[min(360px,92vw)] bg-[#0d0d0dfa] backdrop-blur-3xl border-l border-white/10 flex flex-col justify-between p-6 sm:p-8 translate-x-[105%] invisible overflow-y-auto custom-scrollbar"
        style={{
          top: "var(--frame, 0px)",
          right: "var(--frame, 0px)",
          height: "calc(100vh - 2 * var(--frame, 0px))",
        }}
      >
        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-(--gold) animate-pulse" />
            <span className="text-(--gold) text-[11px] font-mono tracking-[0.2em] uppercase font-bold">
              CHUKWU RAPHAEL
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="w-8 h-8 flex items-center justify-center border border-white/15 rounded-full text-white/60 hover:border-(--gold) hover:text-(--gold) transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Middle Navigation Links — Generously Spread Vertically */}
        <nav aria-label="Site Links" ref={linksRef} className="my-auto py-8 flex flex-col justify-around gap-4 sm:gap-6 shrink-0">
          {links.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between py-4 px-2 border-b border-white/5 hover:border-white/15 transition-all duration-300"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-xs font-mono text-(--gold)/70 group-hover:text-(--gold) font-bold">
                  0{idx + 1}
                </span>
                <span className="text-2xl sm:text-3xl font-bold font-display text-white group-hover:text-(--gold) group-hover:translate-x-2 transition-all duration-300 tracking-tight">
                  {link.label}
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="text-white/20 group-hover:text-(--gold) group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              />
            </Link>
          ))}
        </nav>

        {/* Bottom Section: Quick Connect + CTA */}
        <div className="pt-4 border-t border-white/10 flex flex-col gap-4 shrink-0">
          {/* Social Quick Links */}
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-white/40">Connect</span>
            <div className="flex items-center gap-3 text-white/60">
              <a
                href="https://wa.link/n7yp6l"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                className="hover:text-emerald-400 transition-colors p-1"
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href="https://github.com/Correx1"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="hover:text-white transition-colors p-1"
              >
                <FaGithub size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/chukwu-raphael-8893a6249"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="hover:text-sky-400 transition-colors p-1"
              >
                <FaLinkedin size={16} />
              </a>
            </div>
          </div>

          {/* Let's Talk Button */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-gold flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors duration-300 w-full cursor-pointer shadow-lg"
          >
            <span>Let&apos;s Talk</span>
          </Link>

          {/* Copyright text */}
          <p className="text-white/30 text-[10px] font-mono text-center">
            © {new Date().getFullYear()} Raphael — All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
