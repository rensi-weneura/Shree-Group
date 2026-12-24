"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import imgResidential from "@/images/hero-img1.webp";
import imgCommercial from "@/images/hero-sec2.jpg";
import imgUpcoming from "@/images/hero-sec2.png";

const propertyCategories = [
  {
    id: "01",
    category: "RESIDENTIAL",
    title: "Luxury Living Spaces",
    description:
      "Thoughtfully planned residences blending natural light, spacious layouts, and refined finishes for modern families.",
    ctaLabel: "Explore Residential",
    href: "/projects?category=residential",
    image: imgResidential,
  },
  {
    id: "02",
    category: "COMMERCIAL",
    title: "Grade-A Business Hubs",
    description:
      "Contemporary workspaces and corporate towers engineered for productivity, accessibility, and lasting architectural presence.",
    ctaLabel: "Explore Commercial",
    href: "/projects?category=commercial",
    image: imgCommercial,
  },
  {
    id: "03",
    category: "UPCOMING",
    title: "Future Landmarks",
    description:
      "Next-generation developments currently underway, designed around sustainable urban living and timeless aesthetics.",
    ctaLabel: "View Upcoming",
    href: "/projects?category=upcoming",
    image: imgUpcoming,
  },
  {
    id: "04",
    category: "LEASING OPPORTUNITIES",
    title: "Prime Retail & Offices",
    description:
      "High-visibility retail storefronts and flexible commercial suites positioned in thriving growth corridors.",
    ctaLabel: "Inquire for Leasing",
    href: "/contact",
    image: "/images/hero-bg.webp",
  },
];

export default function DiscoverProperties() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleKeyDown = (e, index) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((index + 1) % propertyCategories.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (index - 1 + propertyCategories.length) % propertyCategories.length
      );
    }
  };

  return (
    <section className="bg-white-to-skin w-full py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="about-eyebrow-line inline-block h-px w-8" />
              <span className="about-eyebrow uppercase">Our Portfolio</span>
            </div>
            <h2 className="about-heading text-3xl font-normal sm:text-4xl lg:text-5xl">
              Discover Our Properties
            </h2>
          </div>
          <p className="about-text max-w-md text-sm leading-relaxed">
            Select a category to explore our residential, commercial, upcoming,
            and leasing developments.
          </p>
        </div>

        {/* Expanding Feature Ribbon Cards */}
        <div className="flex flex-col gap-2 md:h-[520px] md:flex-row md:gap-1">
          {propertyCategories.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  } else {
                    handleKeyDown(e, index);
                  }
                }}
                className={`relative cursor-pointer overflow-hidden transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] motion-reduce:transition-none ${
                  isActive
                    ? "h-[420px] rounded-2xl md:h-full md:flex-1"
                    : "ribbon-tab h-16 border-b md:h-full md:w-14 md:shrink-0 md:border-b-0 md:border-r lg:w-16"
                }`}
              >
                {isActive ? (
                  /* Expanded Card with Simple Square Image & Strict Content */
                  <div className="relative flex h-full w-full items-end overflow-hidden bg-[var(--color-dark)]">
                    {typeof item.image === "string" ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      />
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 70vw"
                        className="object-cover"
                      />
                    )}

                    {/* Subtle Bottom-Only Gradient for Text Readability */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(9, 7, 8, 0.82) 0%, rgba(9, 7, 8, 0.4) 50%, rgba(9, 7, 8, 0) 100%)",
                      }}
                    />

                    {/* Card Content */}
                    <div className="relative z-10 flex w-full flex-col gap-4 p-4 sm:p-6 md:flex-row md:items-end md:justify-between">
                      <div className="max-w-lg">
                        <div className="mb-2 flex items-center gap-3">
                          <span className="text-lg font-medium text-[var(--color-primary)]">
                            {item.id}
                          </span>
                          <span className="text-xs font-medium tracking-widest text-[var(--color-accent)] uppercase">
                            {item.category}
                          </span>
                        </div>
                        <h3 className="mb-2 text-2xl font-normal text-[var(--color-ivory)] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--color-ivory)]/85 sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className="ribbon-card-cta inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 whitespace-nowrap"
                      >
                        <span>{item.ctaLabel}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  /* Collapsed Ribbon Tab */
                  <div className="flex h-full w-full items-center justify-between px-3 md:flex-col md:px-0 md:py-4">
                    <span
                      aria-hidden="true"
                      className="text-lg text-[var(--color-neutral)] md:text-xl"
                    >
                      &rarr;
                    </span>

                    <div className="flex items-center gap-3 md:[writing-mode:vertical-rl] md:rotate-180">
                      <span className="ribbon-tab-number text-2xl font-light md:text-4xl">
                        {item.id}
                      </span>
                      <span className="text-sm font-medium tracking-widest uppercase md:text-base">
                        {item.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
