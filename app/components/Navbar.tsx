"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { useLenis } from "./SmoothScrollProvider";

const navLinks = [
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Expérience", href: "#experience" },
  { label: "À propos", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  const scrollTo = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(href, { offset: -64, duration: 1.2 });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/70 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); if (lenis) { lenis.scrollTo(0, { duration: 1.2 }); } else { window.scrollTo({ top: 0, behavior: "smooth" }); } }}
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer"
        >
          <Image src="/assets/logo.png" alt="Logo" width={26} height={26} className="sm:w-[30px] sm:h-[30px]" />
          <span className="text-white font-semibold text-sm tracking-wide">
            Lionel<span className="text-yellow-400">.dev</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="group relative px-4 py-2 text-sm text-zinc-400 transition-colors duration-300 hover:text-white cursor-pointer"
            >
              <span className="relative z-10">
                {link.label}
              </span>
              <span className="absolute inset-0 rounded-lg bg-white/0 transition-all duration-300 group-hover:bg-white/[0.04]" />
              <span className="absolute bottom-1 left-4 right-4 h-px bg-yellow-400 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => scrollTo(e, "#contact")}
          className="group hidden lg:flex items-center gap-2 bg-yellow-400 text-black font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:bg-yellow-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:scale-105 cursor-pointer"
        >
          Discutons
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>

        {/* Burger button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden relative z-[60] flex items-center justify-center w-10 h-10"
          aria-label="Menu"
        >
          <span className="relative w-5 h-5 flex items-center justify-center">
            <span
              className={`absolute block w-5 h-0.5 bg-white transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute block w-5 h-0.5 bg-white transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute block w-5 h-0.5 bg-white transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-14 sm:top-16 z-[55] transition-all duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col bg-[#0d0d0d] px-5 sm:px-8 pt-10 pb-8 shadow-2xl">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { scrollTo(e, link.href); setOpen(false); }}
              className={`group flex items-center gap-4 py-5 border-b border-zinc-800/60 transition-all duration-400 hover:pl-3 cursor-pointer ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
            >
              <span className="text-2xl sm:text-3xl font-bold text-white transition-colors duration-300 group-hover:text-yellow-400">
                {link.label}
              </span>
              <span className="ml-auto text-zinc-700 transition-all duration-300 group-hover:text-yellow-400 group-hover:translate-x-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { scrollTo(e, "#contact"); setOpen(false); }}
            className={`flex items-center justify-center gap-2 bg-yellow-400 text-black font-semibold text-base px-6 py-3.5 rounded-full transition-all duration-300 mt-8 hover:bg-yellow-300 hover:shadow-[0_0_24px_rgba(234,179,8,0.25)] hover:scale-[1.02] cursor-pointer ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${navLinks.length * 70}ms` : "0ms" }}
          >
            Discutons
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
