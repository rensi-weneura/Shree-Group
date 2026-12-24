"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import img1 from "@/images/hero-img1.webp";
import img2 from "@/images/hero-sec2.jpg";
import img3 from "@/images/hero-sec2.png";

const projects = [
  {
    id: "grandeure",
    bhk: "4 BHK",
    status: "Completed",
    title: "SHREE GRANDEURE",
    location: "Shela, Ahmedabad",
    image: img1,
    href: "/projects",
  },
  {
    id: "rosedale",
    bhk: "3 & 2 BHK",
    status: "Ongoing",
    title: "SHREE ROSEDALE",
    location: "Shela, Ahmedabad",
    image: img2,
    href: "/projects",
  },
  {
    id: "montrose",
    bhk: "4 BHK",
    status: "Ongoing",
    title: "SHREE MONTROSE",
    location: "Ambli, Ahmedabad",
    image: img3,
    href: "/projects",
  },
  {
    id: "glamour",
    bhk: "3 BHK",
    status: "Ongoing",
    title: "SHREE GLAMOUR",
    location: "Bopal, Ahmedabad",
    image: "/images/hero-bg.webp",
    href: "/projects",
  },
  {
    id: "skyline",
    bhk: "4 BHK",
    status: "Completed",
    title: "SHREE SKYLINE",
    location: "Sindhu Bhavan, Ahmedabad",
    image: img1,
    href: "/projects",
  },
  {
    id: "crest",
    bhk: "3 & 4 BHK",
    status: "Ongoing",
    title: "SHREE CREST",
    location: "Vaishnodevi, Ahmedabad",
    image: img2,
    href: "/projects",
  },
];

export default function ProjectsSlider() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let currentX = 0;
    let targetX = 0;
    let maxTranslate = 0;

    const updateMetrics = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth);
      const scrollDistance =
        maxTranslate > 0
          ? Math.max(maxTranslate * 2.6, window.innerHeight * 0.9)
          : 0;
      section.style.height = `${window.innerHeight + scrollDistance}px`;
    };

    const updateTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) {
        targetX = 0;
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetX = progress * maxTranslate;
    };

    const tick = () => {
      const diff = targetX - currentX;
      if (Math.abs(diff) > 0.15) {
        currentX += diff * 0.075;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${currentX}px, 0, 0)`;
        }
      } else if (currentX !== targetX) {
        currentX = targetX;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${currentX}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    updateMetrics();
    updateTarget();
    currentX = targetX;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${currentX}px, 0, 0)`;
    }

    const handleResize = () => {
      updateMetrics();
      updateTarget();
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-skin-to-white relative w-full min-h-screen"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-10">
        {/* Header Row */}
        <div className="container mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 px-4 md:px-6">
          <h2 className="text-xl font-normal tracking-wide text-[var(--color-dark)] uppercase sm:text-2xl">
            FIND A SPACE THAT FULFILLS YOUR NEEDS
          </h2>

          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-neutral)]/40 px-6 py-2 text-xs font-medium text-[var(--color-dark)] transition-colors hover:border-[var(--color-dark)] hover:bg-[var(--color-dark)] hover:text-[var(--color-ivory)]"
          >
            View All
          </Link>
        </div>

        {/* Scroll-Driven Horizontal Track */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-4 will-change-transform md:px-8"
          >
            {projects.map((project) => (
              <Link
                key={project.id}
                href={project.href}
                className="group block h-[460px] w-[78vw] shrink-0 sm:h-[500px] sm:w-[44vw] md:w-[29vw] lg:h-[540px] lg:w-[20.5vw]"
              >
                {/* Inner Card shrinks smoothly on hover */}
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[var(--color-dark)] p-5 transition-transform duration-500 ease-out group-hover:scale-[0.93]">
                  {/* Background Image */}
                  {typeof project.image === "string" ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${project.image}')` }}
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 28vw"
                      className="object-cover"
                    />
                  )}

                  {/* Subtle Bottom-Only Gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(9, 7, 8, 0.85) 0%, rgba(9, 7, 8, 0.4) 50%, rgba(9, 7, 8, 0) 100%)",
                    }}
                  />

                  {/* Top Row: BHK + Status Pill */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--color-ivory)] drop-shadow-xs">
                      {project.bhk}
                    </span>
                    <span className="rounded-full border border-white/60 bg-black/25 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                      {project.status}
                    </span>
                  </div>

                  {/* Bottom Row: Title + Location */}
                  <div className="relative z-10">
                    <h3 className="mb-1.5 text-lg font-medium tracking-wider text-[var(--color-ivory)] uppercase sm:text-xl">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--color-ivory)]/85">
                      <svg
                        className="h-3.5 w-3.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
                        />
                        <circle cx="12" cy="11" r="2" strokeWidth={1.75} />
                      </svg>
                      <span>{project.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
