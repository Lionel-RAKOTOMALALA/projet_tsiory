"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// ─── Tuning knobs ────────────────────────────────────────────
const SPARKLE_DISTANCE = 18;       // px between two sparkle spawns (lower = more dense)
const SPARKLE_SCROLL_INTERVAL = 50; // ms throttle between scroll sparkles
const SPARKLE_POOL_SIZE = 45;      // max simultaneous particles
const SPARKLE_LIFETIME_MIN = 0.6;  // seconds
const SPARKLE_LIFETIME_MAX = 1.2;
const SPARKLE_SIZE_MIN = 10;       // px
const SPARKLE_SIZE_MAX = 28;
const SPARKLE_DRIFT = 50;          // max px drift on each axis
const SPARKLE_GRAVITY = 25;        // px downward pull
const SPARKLE_GLOW = "drop-shadow(0 0 6px currentColor) drop-shadow(0 0 14px currentColor)";
const SPARKLE_COLORS = [
  "#facc15", // yellow-400
  "#fde68a", // amber-200
  "#fef9c3", // yellow-100
  "#ffffff",
  "#f59e0b", // amber-500
  "#facc15",
  "#fde68a",
];

const DOT_GLOW = "0 0 8px 2px rgba(250,204,21,0.6), 0 0 20px 4px rgba(250,204,21,0.25)";

const INTERACTIVE =
  'a, button, [data-cursor="hover"], input[type="submit"], [role="button"]';

// ─── Sparkle SVG (4-point star) ──────────────────────────────
function createSparkleSVG(): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.style.cssText =
    `position:fixed;top:0;left:0;pointer-events:none;z-index:9997;will-change:transform,opacity;filter:${SPARKLE_GLOW};`;
  const path = document.createElementNS(ns, "path");
  path.setAttribute(
    "d",
    "M12 0 L13.5 9 L12 7.5 L10.5 9 L12 0 Z M24 12 L15 13.5 L16.5 12 L15 10.5 L24 12 Z M12 24 L10.5 15 L12 16.5 L13.5 15 L12 24 Z M0 12 L9 10.5 L7.5 12 L9 13.5 L0 12 Z"
  );
  svg.appendChild(path);
  return svg;
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const container = containerRef.current!;

    document.documentElement.classList.add("custom-cursor-active");

    // ── Cursor visibility ─────────────────────────────────
    let visible = false;
    let insidePage = false;
    let needsTeleport = true;

    // ── quickTo trackers (recreated on teleport) ─────────
    let dotX: gsap.QuickToFunc;
    let dotY: gsap.QuickToFunc;
    let ringX: gsap.QuickToFunc;
    let ringY: gsap.QuickToFunc;

    function createTrackers() {
      dotX = gsap.quickTo(dot, "x", { duration: reduced ? 0 : 0.06, ease: "none" });
      dotY = gsap.quickTo(dot, "y", { duration: reduced ? 0 : 0.06, ease: "none" });
      ringX = gsap.quickTo(ring, "x", { duration: reduced ? 0 : 0.5, ease: "power3.out" });
      ringY = gsap.quickTo(ring, "y", { duration: reduced ? 0 : 0.5, ease: "power3.out" });
    }
    createTrackers();

    function teleportTo(x: number, y: number) {
      gsap.killTweensOf(dot, "x,y");
      gsap.killTweensOf(ring, "x,y");
      gsap.set(dot, { x, y });
      gsap.set(ring, { x, y });
      createTrackers();
      lastSparkleX = x;
      lastSparkleY = y;
    }

    function showCursor() {
      if (visible || !insidePage) return;
      visible = true;
      gsap.killTweensOf(dot, "opacity,scale");
      gsap.killTweensOf(ring, "opacity,scale");
      gsap.set(dot, { opacity: 1, scale: 1 });
      gsap.set(ring, { opacity: 1, scale: 1 });
    }

    function hideCursor() {
      if (!visible) return;
      visible = false;
      needsTeleport = true;
      gsap.to(dot, { opacity: 0, scale: 0.4, duration: 0.25, ease: "power2.in", overwrite: true });
      gsap.to(ring, { opacity: 0, scale: 0.5, duration: 0.35, ease: "power2.in", overwrite: true });
    }

    // ── Dot pulse ─────────────────────────────────────────
    let pulseTween: gsap.core.Tween | null = null;
    if (!reduced) {
      const dotInner = dot.querySelector<HTMLElement>("[data-dot]")!;
      pulseTween = gsap.to(dotInner, {
        boxShadow: DOT_GLOW.replace(/0\.6/, "0.9").replace(/0\.25/, "0.45"),
        scale: 1.15,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // ── Sparkle pool ──────────────────────────────────────
    const pool: SVGSVGElement[] = [];
    let poolIdx = 0;

    if (!reduced) {
      for (let i = 0; i < SPARKLE_POOL_SIZE; i++) {
        const el = createSparkleSVG();
        gsap.set(el, { opacity: 0 });
        container.appendChild(el);
        pool.push(el);
      }
    }

    let lastSparkleX = 0;
    let lastSparkleY = 0;

    function emitSparkle(cx: number, cy: number) {
      if (reduced || !visible) return;
      const el = pool[poolIdx % SPARKLE_POOL_SIZE];
      poolIdx++;

      const size =
        SPARKLE_SIZE_MIN + Math.random() * (SPARKLE_SIZE_MAX - SPARKLE_SIZE_MIN);
      const color =
        SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      const life =
        SPARKLE_LIFETIME_MIN +
        Math.random() * (SPARKLE_LIFETIME_MAX - SPARKLE_LIFETIME_MIN);
      const driftX = (Math.random() - 0.5) * 2 * SPARKLE_DRIFT;
      const driftY =
        (Math.random() - 0.5) * 2 * SPARKLE_DRIFT + SPARKLE_GRAVITY;
      const rotation = Math.random() * 180 - 90;

      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.color = color;

      gsap.killTweensOf(el);
      gsap.set(el, {
        x: cx,
        y: cy,
        xPercent: -50,
        yPercent: -50,
        opacity: 0.85 + Math.random() * 0.15,
        scale: 0.7 + Math.random() * 0.6,
        rotation: Math.random() * 360,
      });
      gsap.to(el, {
        x: cx + driftX,
        y: cy + driftY,
        opacity: 0,
        scale: 0,
        rotation: `+=${rotation}`,
        duration: life,
        ease: "power1.out",
        overwrite: true,
      });
    }

    // ── Cursor position tracking ────────────────────────
    let cursorX = 0;
    let cursorY = 0;

    // ── Mouse events ──────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      insidePage = true;
      cursorX = e.clientX;
      cursorY = e.clientY;

      if (needsTeleport) {
        needsTeleport = false;
        teleportTo(e.clientX, e.clientY);
      }
      showCursor();

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const dx = e.clientX - lastSparkleX;
      const dy = e.clientY - lastSparkleY;
      if (dx * dx + dy * dy > SPARKLE_DISTANCE * SPARKLE_DISTANCE) {
        emitSparkle(e.clientX, e.clientY);
        lastSparkleX = e.clientX;
        lastSparkleY = e.clientY;
      }
    };

    // ── Scroll sparkles ───────────────────────────────────
    let lastScrollSparkle = 0;
    const onScroll = () => {
      if (!visible || reduced) return;
      const now = performance.now();
      if (now - lastScrollSparkle < SPARKLE_SCROLL_INTERVAL) return;
      lastScrollSparkle = now;
      emitSparkle(cursorX, cursorY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest?.(INTERACTIVE);
      if (!target) return;
      ring.classList.add("is-hover");
      dot.classList.add("is-hover");
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest?.(INTERACTIVE);
      if (!target) return;
      ring.classList.remove("is-hover");
      dot.classList.remove("is-hover");
    };

    const onMouseDown = () => ring.classList.add("is-press");
    const onMouseUp = () => ring.classList.remove("is-press");

    const onPageLeave = (e: MouseEvent) => {
      if (!e.relatedTarget && !(e.target as HTMLElement).closest?.("iframe")) {
        insidePage = false;
        hideCursor();
      }
    };

    const onWindowBlur = () => hideCursor();
    const onWindowFocus = () => {
      /* cursor reappears on next mousemove */
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onPageLeave);
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("focus", onWindowFocus);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onPageLeave);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);
      pulseTween?.kill();
      pool.forEach((el) => {
        gsap.killTweensOf(el);
        el.remove();
      });
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none opacity-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          data-dot
          className="w-3 h-3 rounded-full bg-yellow-400 transition-transform duration-200 ease-out [.is-hover_&]:scale-0"
          style={{ boxShadow: DOT_GLOW }}
        />
      </div>

      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none opacity-0 -translate-x-1/2 -translate-y-1/2 will-change-transform mix-blend-difference"
      >
        <div className="w-11 h-11 rounded-full border-2 border-yellow-400/70 transition-all duration-300 ease-out [.is-hover_&]:scale-[1.8] [.is-hover_&]:border-[3px] [.is-hover_&]:border-yellow-300 [.is-hover_&]:bg-yellow-400/10 [.is-press_&]:scale-[1.5] [.is-press_&]:border-yellow-500" />
      </div>

      {/* Sparkle container */}
      <div ref={containerRef} />
    </>
  );
}
