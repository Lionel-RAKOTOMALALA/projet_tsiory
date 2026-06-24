"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function animateHero() {
  const tl = gsap.timeline({ delay: 0.2 });
  tl.fromTo("[data-animate='hero-title']", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
    .fromTo("[data-animate='hero-text']", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.6")
    .fromTo("[data-animate='hero-buttons']", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
    .fromTo("[data-animate='hero-stats']", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
    .fromTo("[data-animate='hero-image']", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 0.3)
    .fromTo("[data-animate='hero-badge']", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.4");
}

function scrollReveal(selector: string, from: gsap.TweenVars, to: gsap.TweenVars) {
  gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
    gsap.fromTo(el, from, {
      ...to,
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  });
}

export default function AnimationProvider() {
  useEffect(() => {
    animateHero();

    scrollReveal(
      "[data-animate='section-header']",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    // Skill cards (compétences) — play/reverse au scroll
    gsap.utils.toArray<HTMLElement>("[data-animate='skill-card']").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.5, ease: "power3.out",
          delay: (i % 3) * 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 20%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });

    // Project cards — play once
    gsap.utils.toArray<HTMLElement>("[data-animate='card']").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.5, ease: "power3.out",
          delay: (i % 2) * 0.1,
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" },
        }
      );
    });

    // Timeline (expérience) — play/reverse au scroll
    gsap.utils.toArray<HTMLElement>("[data-animate='timeline']").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.5, ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 20%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });

    scrollReveal(
      "[data-animate='quote']",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    gsap.utils.toArray<HTMLElement>("[data-animate='contact-item']").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, duration: 0.4, ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 95%", toggleActions: "play none none none" },
        }
      );
    });

    scrollReveal(
      "[data-animate='form']",
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    );

    scrollReveal(
      "[data-animate='stats-grid']",
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    );

    gsap.utils.toArray<HTMLElement>("[data-animate='social']").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)",
          delay: i * 0.06,
          scrollTrigger: { trigger: el, start: "top 95%", toggleActions: "play none none none" },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
