import Image from "next/image";
import img1 from "@/images/hero-img1.webp";
import img2 from "@/images/hero-sec2.jpg";
import img3 from "@/images/hero-sec2.png";

const processSteps = [
  {
    id: "01",
    tag: "RESEARCH",
    title: "DISCOVERY",
    description:
      "We Begin By Understanding Your Goals, Requirements, And Design Vision.",
    image: img1,
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" strokeWidth={1.75} />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M20 20l-3.5-3.5"
        />
      </svg>
    ),
  },
  {
    id: "02",
    tag: "IDEATION",
    title: "CONCEPT DEVELOPMENT",
    description:
      "Our Team Develops Layouts, Ideas, And Creative Design Directions.",
    image: img2,
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"
        />
      </svg>
    ),
  },
  {
    id: "03",
    tag: "BLUEPRINT",
    title: "DESIGN DEVELOPMENT",
    description:
      "Detailed Drawings, Materials, And Spatial Specifications Are Finalized.",
    image: img3,
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.87c.6.44 1 1.12 1.1 1.86l.15 1.27h4.5l.15-1.27c.1-.74.5-1.42 1.1-1.86A6 6 0 0012 3z"
        />
      </svg>
    ),
  },
  {
    id: "04",
    tag: "DELIVERY",
    title: "EXECUTION",
    description:
      "We Guide Implementation To Ensure The Final Result Reflects The Original Design Vision.",
    image: "/images/hero-bg.webp",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" strokeWidth={1.75} />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M9 12l2 2 4-4"
        />
      </svg>
    ),
  },
];

export default function DesignProcess() {
  return (
    <section className="bg-white-to-skin w-full py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Centered Header */}
        <div className="mb-10 text-center md:mb-12">
          <h2 className="text-2xl font-normal tracking-tight text-[var(--color-dark)] uppercase sm:text-3xl lg:text-4xl">
            CLEAR DESIGN PROCESS
          </h2>
          <p className="mt-2 text-xs tracking-wide text-[var(--color-neutral)] uppercase">
            A COLLABORATIVE APPROACH FROM CONCEPT TO COMPLETION.
          </p>
        </div>

        {/* 4-Column Process Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.id}
              className="group relative flex h-[260px] flex-col justify-between overflow-hidden rounded-lg bg-[var(--color-dark)] p-4 sm:h-[280px]"
            >
              {/* Background Image (blurs on hover) */}
              {typeof step.image === "string" ? (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:blur-sm"
                  style={{ backgroundImage: `url('${step.image}')` }}
                />
              ) : (
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:blur-sm"
                />
              )}

              {/* Bottom-Only Gradient for Readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] transition-opacity duration-300 group-hover:opacity-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(9, 7, 8, 0.88) 0%, rgba(9, 7, 8, 0.45) 55%, rgba(9, 7, 8, 0) 100%)",
                }}
              />

              {/* Default Top-Right Icon Badge (hides on hover) */}
              <div className="relative z-10 flex justify-end transition-opacity duration-300 group-hover:opacity-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--color-ivory)] text-[var(--color-dark)] shadow-xs">
                  {step.icon}
                </span>
              </div>

              {/* Default Bottom Title & Description (hides on hover) */}
              <div className="relative z-10 transition-opacity duration-300 group-hover:opacity-0">
                <h3 className="mb-1.5 text-lg font-medium tracking-wide text-[var(--color-ivory)] uppercase">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--color-ivory)]/85">
                  {step.description}
                </p>
              </div>

              {/* Hover State Overlay: Grid + Circle + Centered Icon & Title */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-black/25 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                {/* Architectural Grid & Circle */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                  <div className="border-r border-b border-white/20" />
                  <div className="border-r border-b border-white/20" />
                  <div className="border-b border-white/20" />
                  <div className="border-r border-b border-white/20" />
                  <div className="border-r border-b border-white/20" />
                  <div className="border-b border-white/20" />
                  <div className="border-r border-white/20" />
                  <div className="border-r border-white/20" />
                  <div />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-52 w-52 rounded-full border border-white/25" />
                </div>

                {/* Top-Right Tag */}
                <div className="relative z-10 flex justify-end">
                  <span className="text-xs font-medium tracking-wider text-[var(--color-ivory)] uppercase">
                    {step.tag}
                  </span>
                </div>

                {/* Centered Title */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <h3 className="text-base font-medium tracking-wide text-[var(--color-ivory)] uppercase">
                    {step.title}
                  </h3>
                </div>

                {/* Bottom-Left Step Number */}
                <div className="relative z-10">
                  <span className="text-sm font-medium text-[var(--color-ivory)]">
                    {step.id}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
