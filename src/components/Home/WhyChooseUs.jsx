export default function WhyChooseUs() {
  return (
    <section className="bg-skin-to-white w-full py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6">
          {/* Top-Left Card: Thoughtful Design */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="rounded-lg border border-[#e5e5e5] bg-[#ffffff4f] p-6 sm:p-7">
              {/* Crossed Pencil & Ruler Icon */}
              <div className="mb-8 text-[var(--color-neutral)]">
                <svg
                  className="h-9 w-9"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.25}
                    d="M15.232 5.232l3.536 3.536M4 20l4.5-1 9.732-9.732a2.5 2.5 0 00-3.536-3.536L5 15.5 4 20z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.25}
                    d="M5 5l3 3m8 8l3 3M8.5 5.5L5.5 8.5m13 7l-3 3"
                  />
                </svg>
              </div>

              <h3 className="about-heading mb-3 text-xl font-normal sm:text-2xl">
                Thoughtful Design
              </h3>
              <p className="about-text text-xs leading-relaxed sm:text-sm">
                Every detail is considered, from the overall architecture to the
                smallest, ensuring a home that feels cohesive.
              </p>
            </div>
          </div>

          {/* Center Heading Block */}
          <div className="flex flex-col items-center text-center md:col-span-4 md:pt-4 lg:col-span-6">
            <span className="mb-4 text-xs font-medium tracking-[0.2em] text-[var(--color-neutral)] uppercase">
              WHY CHOOSE US
            </span>

            <h2 className="about-heading mb-6 text-4xl font-normal sm:text-5xl lg:text-6xl">
              Built on <em className="italic">Trust.</em>
              <br />
              Defined by <em className="italic">Detail.</em>
            </h2>

            <p className="about-text max-w-md text-xs leading-relaxed sm:text-sm">
              We bring architectural vision and exceptional craftsmanship
              together to create homes that feel considered, timeless, and
              uniquely yours.
            </p>
          </div>

          {/* Bottom-Right Staggered Card: A Personal Approach */}
          <div className="md:col-span-4 md:mt-40 lg:col-span-3 lg:mt-48">
            <div className="rounded-lg border border-[#e5e5e5] bg-[#ffffff4f] p-6 sm:p-7">
              {/* Chat Bubbles Icon */}
              <div className="mb-8 text-[var(--color-neutral)]">
                <svg
                  className="h-9 w-9"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.25}
                    d="M8 10h.01M12 10h.01M16 10h.01M3 6a2 2 0 012-2h9a2 2 0 012 2v6a2 2 0 01-2 2H8l-4 3v-3H5a2 2 0 01-2-2V6z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.25}
                    d="M16 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-1v3l-4-3h-4a2 2 0 01-2-2v-1"
                  />
                </svg>
              </div>

              <h3 className="about-heading mb-3 text-xl font-normal sm:text-2xl">
                A Personal Approach
              </h3>
              <p className="about-text text-xs leading-relaxed sm:text-sm">
                Communicates trust, constant support, collaboration, and a close
                relationship with every client.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
