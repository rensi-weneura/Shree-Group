"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import leftImg from "@/images/hero-sec2.jpg";
import rightImg from "@/images/hero-sec2.png";

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const centerRef = useRef(null);
  const textRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let current = 0;
    let target = 0;

    const applyTransforms = (p) => {
      const eased = easeInOutCubic(p);
      const centerScale = 1 - eased * 0.52;
      const textOpacity = Math.max(0, 1 - p / 0.3);

      const sideRaw = Math.min(1, Math.max(0, (p - 0.12) / 0.8));
      const sideEased = easeInOutCubic(sideRaw);

      if (centerRef.current) {
        centerRef.current.style.transform = `scale(${centerScale})`;
      }

      if (textRef.current) {
        textRef.current.style.opacity = String(textOpacity);
        textRef.current.style.transform = `translate3d(0, ${p * 24}px, 0)`;
        textRef.current.style.pointerEvents =
          textOpacity < 0.05 ? "none" : "auto";
      }

      if (leftRef.current) {
        leftRef.current.style.opacity = String(sideEased);
        leftRef.current.style.transform = `translate3d(${(1 - sideEased) * -80}px, -50%, 0) scale(${0.88 + sideEased * 0.12})`;
      }

      if (rightRef.current) {
        rightRef.current.style.opacity = String(sideEased);
        rightRef.current.style.transform = `translate3d(${(1 - sideEased) * 80}px, -50%, 0) scale(${0.88 + sideEased * 0.12})`;
      }
    };

    const updateTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) {
        target = 0;
        return;
      }
      target = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) > 0.0004) {
        current += diff * 0.09;
        applyTransforms(current);
      } else if (current !== target) {
        current = target;
        applyTransforms(current);
      }
      rafId = requestAnimationFrame(tick);
    };

    updateTarget();
    current = target;
    applyTransforms(current);

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-white-to-skin relative h-[200vh] w-full">
      <div className="sticky top-0 flex h-screen w-full items-start justify-center overflow-hidden">
        <div className="relative flex h-full w-full items-start justify-center px-3 pt-0 pb-3 sm:px-4 md:px-6 md:pb-4">
          {/* Left Flanking Image */}
          <div
            ref={leftRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc((100vh-6rem)/2)] left-4 z-10 h-36 w-24 overflow-hidden rounded-xl shadow-sm will-change-transform sm:left-6 sm:h-48 sm:w-32 md:left-10 md:h-64 md:w-44 lg:left-12 lg:h-72 lg:w-52"
            style={{
              opacity: 0,
              transform: "translate3d(-80px, -50%, 0) scale(0.88)",
            }}
          >
            <Image
              src={leftImg}
              alt=""
              fill
              sizes="(max-width: 768px) 128px, 208px"
              className="object-cover"
            />
          </div>

          {/* Center Hero Image Card */}
          <div
            ref={centerRef}
            className="relative z-20 flex h-[calc(100vh-6rem)] w-full items-end overflow-hidden rounded-2xl bg-gradient-to-br from-[#2b2118] via-[#1a1410] to-[#090708] will-change-transform md:rounded-3xl"
          >
            {/* Background Image Layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
            />

            {/* Subtle Bottom-Only Gradient for Text Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
              style={{
                background:
                  "linear-gradient(to top, rgba(9, 7, 8, 0.85) 0%, rgba(9, 7, 8, 0.4) 50%, rgba(9, 7, 8, 0) 100%)",
              }}
            />

            {/* Hero Content */}
            <div
              ref={textRef}
              className="relative z-10 w-full px-6 pb-8 pt-28 md:px-10 md:pb-10"
            >
              <div className="flex flex-col gap-6 border-b border-white/40 pb-6 md:flex-row md:items-end md:justify-between md:pb-8">
                {/* Left Headline */}
                <h1 className="hero-title text-4xl font-normal sm:text-5xl lg:text-6xl">
                  Where Architecture
                  <br />
                  Meets Experience
                </h1>

                {/* Right Description & CTAs */}
                <div className="max-w-sm">
                  <p className="hero-subtitle text-xs leading-relaxed opacity-90 sm:text-sm">
                    Based in Dubai, we design residential and commercial spaces
                    that elevate how people live, work, and interact with their
                    environment
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href="/projects"
                      className="hero-btn-light inline-flex items-center justify-center rounded-full px-5 py-2.5 whitespace-nowrap"
                    >
                      VIEW PROJECTS
                    </Link>
                    <Link
                      href="/contact"
                      className="hero-btn-dark inline-flex items-center justify-center rounded-full px-5 py-2.5 whitespace-nowrap"
                    >
                      BOOK CONSULTATION
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Flanking Image */}
          <div
            ref={rightRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc((100vh-6rem)/2)] right-4 z-10 h-36 w-24 overflow-hidden rounded-xl shadow-sm will-change-transform sm:right-6 sm:h-48 sm:w-32 md:right-10 md:h-64 md:w-44 lg:right-12 lg:h-72 lg:w-52"
            style={{
              opacity: 0,
              transform: "translate3d(80px, -50%, 0) scale(0.88)",
            }}
          >
            <Image
              src={rightImg}
              alt=""
              fill
              sizes="(max-width: 768px) 128px, 208px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
