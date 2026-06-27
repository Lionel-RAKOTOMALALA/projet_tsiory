"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const stats = [
  { end: 50, suffix: "+", label: "Projets livrés" },
  { end: 5, suffix: " ans", label: "Développement web" },
  { end: 2, suffix: "", pad: 2, label: "Pays servis" },
];

function CountUp({ end, suffix = "", pad = 0 }: { end: number; suffix?: string; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: 2,
      delay: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        const n = Math.round(obj.val);
        el.textContent = (pad > 0 ? String(n).padStart(pad, "0") : String(n)) + suffix;
      },
    });
  }, [end, suffix, pad]);

  return <span ref={ref}>{(pad > 0 ? "0".repeat(pad) : "0") + suffix}</span>;
}

export default function HeroSection() {
  return (
    <div className="relative min-h-[calc(100svh-4rem)] lg:h-[calc(100vh-4rem)] flex overflow-hidden">

      {/* Mobile / tablet background image */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src="/assets/heroBgright.png"
          alt=""
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-[#0d0d0d]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 h-full flex flex-col lg:flex-row gap-8 lg:gap-12">

        {/* Left column */}
        <div className="flex-[1.3] relative flex flex-col justify-center pb-10 pt-[clamp(3rem,18vh,10rem)] sm:pt-[clamp(4rem,22vh,12rem)] lg:pt-0 lg:pb-0">
          {/* grid lines */}
          <div
            className="absolute top-0 bottom-0 -z-10 pointer-events-none hidden lg:block"
            style={{
              left: "-100vw",
              right: "-3rem",
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />

          {/* ghost image desktop only */}
          <div
            className="absolute inset-0 -z-10 overflow-hidden hidden lg:block"
            style={{
              maskImage: "linear-gradient(to bottom, black 30%, transparent 52%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 52%)",
            }}
          >
            <Image
              src="/assets/bgleftPhotoroom.png"
              alt=""
              fill
              className="object-cover object-center opacity-20"
              priority
            />
          </div>


          <h1 data-animate="hero-title" className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[44px] font-bold leading-[1.1] text-white/80 lg:text-white mb-4 lg:mb-5">
            Concevoir des <span className="text-yellow-400/80 lg:text-yellow-400">produits digitaux</span>
            <br className="hidden sm:block" />{" "}
            qui semblent naturels et
            <br className="hidden sm:block" />{" "}
            sans effort.
          </h1>

          <p data-animate="hero-text" className="text-zinc-300 lg:text-zinc-400 text-[13px] sm:text-sm sm:text-[15px] leading-relaxed mb-5 sm:mb-7 max-w-[320px] sm:max-w-[360px] md:max-w-[460px]">
            Je suis{" "}
            <span className="text-white font-semibold">Lionel Rakotomalala</span>
            , développeur full stack basé à Antananarivo.
            <span className="hidden sm:inline">
              {" "}Je collabore avec des fondateurs et des équipes design pour
              concevoir des produits web performants, de l&apos;idée au déploiement.
            </span>
          </p>

          <div data-animate="hero-buttons" className="flex items-center gap-3 sm:gap-5 mb-6 sm:mb-8 lg:mb-10 flex-wrap">
            <Link
              href="#projects"
              className="bg-yellow-400 text-black text-sm font-semibold px-5 sm:px-6 py-3 rounded-full hover:bg-yellow-300 transition-colors"
            >
              Voir mes projets
            </Link>
            <a
              href="/assets/cv/CV_Tolotriniaina_Lionel_RAKOTOMALALA_Developpeur_Fullstack.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-700 text-white text-sm font-semibold px-5 sm:px-6 py-3 rounded-full hover:border-yellow-400 hover:text-yellow-400 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Mon CV
            </a>
          </div>

          <div data-animate="hero-stats" className="flex items-start gap-6 sm:gap-10 opacity-0">
            {stats.map(({ end, suffix, pad, label }) => (
              <div key={label}>
                <p className="text-white text-xl sm:text-2xl font-bold">
                  <CountUp end={end} suffix={suffix} pad={pad} />
                </p>
                <p className="text-zinc-400 lg:text-zinc-500 text-[11px] sm:text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* Mobile / tablet bottom bar */}
          <div className="lg:hidden flex items-center justify-between mt-8 pt-6 border-t border-zinc-800">
            <div>
              <p className="text-yellow-400 text-[8px] uppercase tracking-[0.18em] font-semibold mb-0.5">
                Actuellement
              </p>
              <p className="text-white text-sm font-medium">
                Senior Full Stack · Freelance
              </p>
            </div>
            <div className="flex items-center gap-1 text-zinc-300 text-xs">
              <LocationPin />
              <span>Madagascar</span>
            </div>
          </div>
        </div>

        {/* Right column — desktop only */}
        <div data-animate="hero-image" className="hidden lg:flex flex-[0.9] flex-col">
          <div className="flex-1 relative min-h-0">
            <div data-animate="hero-badge" className="absolute top-14 -left-6 z-10 bg-[#1c1c1c]/90 backdrop-blur-sm border border-zinc-800 rounded-xl px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2 mb-1.5">
                <MedalIcon />
                <span className="text-white text-xs font-semibold">Top noté</span>
              </div>
              <p className="text-zinc-400 text-xs leading-snug">
                98% de satisfaction client
                <br />
                sur plus de 50 missions
              </p>
            </div>

            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))" }}>
              <Image
                src="/assets/heroBgright.png"
                alt="Lionel Rakotomalala"
                fill
                className="object-cover object-left-top"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-yellow-400 text-[9px] uppercase tracking-[0.18em] font-semibold mb-0.5">
                    Actuellement
                  </p>
                  <p className="text-white text-sm font-medium">
                    Senior Full Stack · Freelance
                  </p>
                </div>
                <div className="flex items-center gap-1 text-zinc-300 text-xs">
                  <LocationPin />
                  <span>Madagascar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function MedalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="6" stroke="#EAB308" strokeWidth="1.5" />
      <path d="M7 4.5L7.93 6.38L10 6.69L8.5 8.15L8.86 10.22L7 9.24L5.14 10.22L5.5 8.15L4 6.69L6.07 6.38L7 4.5Z"
        fill="#EAB308" />
    </svg>
  );
}

function LocationPin() {
  return (
    <svg width="10" height="13" viewBox="0 0 10 13" fill="currentColor" aria-hidden="true">
      <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 8 5 8s5-4.25 5-8c0-2.76-2.24-5-5-5zm0 6.75A1.75 1.75 0 113.25 5 1.75 1.75 0 015 6.75z" />
    </svg>
  );
}
