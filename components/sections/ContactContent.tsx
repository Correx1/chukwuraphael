"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

export default function ContactContent() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await res.json();
        setStatus("error");
        setErrorMessage(data.error || "Failed to send message.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or use WhatsApp.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-between px-4 py-6 sm:px-6 sm:py-10 md:px-8 md:py-14 text-white relative">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[10%] left-[80%] w-[350px] h-[350px] rounded-full bg-(--gold)/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[75%] w-[450px] h-[450px] rounded-full bg-(--gold)/3 blur-[150px]" />
      </div>

      {/* Grid background overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 md:px-8 mt-2 sm:mt-6 mb-8 sm:mb-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-6 h-px bg-(--gold)" />
          <span className="text-(--gold) text-xs font-semibold tracking-widest uppercase">Connection</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-6xl tracking-tight text-white mb-4 sm:mb-6">
          GET IN <span className="text-(--gold)">TOUCH</span>
        </h1>
        <p className="text-white/60 font-light max-w-xl mb-8 sm:mb-12 text-sm sm:text-base leading-relaxed">
          Let&apos;s build something great together. Reach out via the form below or connect through social channels to discuss your project or technical needs.
        </p>

        {/* Form and Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
          {/* Form Box (7 cols on desktop, 1st on mobile) */}
          <div className="order-1 md:order-2 md:col-span-7 bg-white/5 border border-white/10 rounded-xl p-5 sm:p-7 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden group transition-all duration-300 hover:border-(--gold)/30">
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-(--gold) group-hover:w-full transition-all duration-500" />
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {status === "success" && (
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium">
                  Message sent successfully! Raphael will get back to you shortly.
                </div>
              )}
              {status === "error" && (
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm font-medium">
                  {errorMessage}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="name" className="block text-[0.7rem] sm:text-xs uppercase tracking-widest text-white/60 mb-2 font-bold">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white focus:border-(--gold) focus:bg-white/10 focus:outline-none transition-all duration-300 placeholder:text-white/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[0.7rem] sm:text-xs uppercase tracking-widest text-white/60 mb-2 font-bold">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white focus:border-(--gold) focus:bg-white/10 focus:outline-none transition-all duration-300 placeholder:text-white/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-[0.7rem] sm:text-xs uppercase tracking-widest text-white/60 mb-2 font-bold">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white focus:border-(--gold) focus:bg-white/10 focus:outline-none transition-all duration-300 resize-none placeholder:text-white/30"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-gold flex items-center justify-center gap-3 px-6 py-3 sm:px-8 sm:py-3.5 text-sm sm:text-base font-bold tracking-wider transition-colors duration-300 w-full cursor-pointer group disabled:opacity-50"
              >
                <span>{status === "loading" ? "Sending..." : "Send Message"}</span>
                <Send size={15} className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </form>
          </div>

          {/* Contact Details & Social Presence (5 cols on desktop, 2nd on mobile) */}
          <div className="order-2 md:order-1 md:col-span-5 space-y-4 sm:space-y-6">
            {/* Direct Contact Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 md:p-7 backdrop-blur-md relative overflow-hidden group shadow-2xl transition-all duration-300 hover:border-(--gold)/30">
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-(--gold) group-hover:w-full transition-all duration-500" />
              <h2 className="text-(--gold) text-xs font-bold uppercase tracking-[0.15em] mb-4">Direct Contact</h2>
              <a
                href="mailto:chukwuraphael795@gmail.com"
                className="flex items-center gap-4 text-white/80 hover:text-(--gold) transition-colors duration-300 group"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-(--gold)/10 border border-(--gold)/30 text-(--gold) group-hover:bg-(--gold) group-hover:text-black transition-all duration-500 shrink-0">
                  <Mail size={18} />
                </div>
                <span className="text-sm sm:text-base font-light tracking-wide break-all">chukwuraphael795@gmail.com</span>
              </a>
            </div>

            {/* Social Presence Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 md:p-7 backdrop-blur-md relative overflow-hidden group shadow-2xl transition-all duration-300 hover:border-(--gold)/30">
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-(--gold) group-hover:w-full transition-all duration-500" />
              <h2 className="text-(--gold) text-xs font-bold uppercase tracking-[0.15em] mb-4">Social &amp; Chat</h2>
              <div className="flex flex-col gap-4 sm:gap-5">
                <a
                  href="https://github.com/Correx1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/80 hover:text-(--gold) transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-(--gold)/10 border border-(--gold)/30 text-(--gold) group-hover:bg-(--gold) group-hover:text-black transition-all duration-500 shrink-0">
                    <FaGithub size={18} />
                  </div>
                  <span className="text-sm sm:text-base font-light tracking-wide">GitHub Profile</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/chukwu-raphael-8893a6249"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/80 hover:text-(--gold) transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-(--gold)/10 border border-(--gold)/30 text-(--gold) group-hover:bg-(--gold) group-hover:text-black transition-all duration-500 shrink-0">
                    <FaLinkedin size={18} />
                  </div>
                  <span className="text-sm sm:text-base font-light tracking-wide">LinkedIn Profile</span>
                </a>
                <a
                  href="https://wa.link/n7yp6l"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/80 hover:text-(--gold) transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-(--gold)/10 border border-(--gold)/30 text-(--gold) group-hover:bg-(--gold) group-hover:text-black transition-all duration-500 shrink-0">
                    <FaWhatsapp size={18} />
                  </div>
                  <span className="text-sm sm:text-base font-light tracking-wide">WhatsApp Direct</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="w-full text-center text-white/30 text-xs tracking-wider mt-10 sm:mt-16 py-4 border-t border-white/5">
        © {new Date().getFullYear()} Raphael — All rights reserved.
      </div>
    </main>
  );
}
