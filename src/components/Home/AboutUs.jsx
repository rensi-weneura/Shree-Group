import Link from "next/link";
import Image from "next/image";
import aboutUsImg from "@/images/aboutus.png";

export default function AboutUs() {
  return (
    <section className="bg-skin-to-white w-full overflow-hidden py-12 md:py-16">
      <div className="mx-auto grid w-full grid-cols-1 items-center gap-8 px-4 md:grid-cols-12 md:gap-6 md:px-6">
        {/* Left Content Column */}
        <div className="md:col-span-5">
          {/* Eyebrow with Line */}
          <div className="mb-4 flex items-center gap-3">
            <span className="about-eyebrow-line inline-block h-px w-8" />
            <span className="about-eyebrow">About Shree Group</span>
          </div>

          {/* Serif Heading */}
          <h2 className="about-heading mb-5 text-3xl font-normal sm:text-4xl lg:text-5xl">
            Welcome to Shree Group
            <br />
            Best Real Estate
            <br />
            Property Developer
          </h2>

          {/* Description */}
          <p className="about-text mb-8 max-w-md text-sm leading-relaxed sm:text-base">
            Crafting timeless residential and commercial landmarks with
            thoughtful architecture, enduring quality, and spaces designed to
            elevate everyday living.
          </p>

          {/* CTA Button */}
          <Link
            href="/aboutUs"
            className="about-btn inline-flex items-center gap-4 px-7 py-3.5"
          >
            <span>Discover More</span>
            <span className="inline-block h-px w-5 bg-current" />
          </Link>
        </div>

        {/* Right Architectural Sketch / Image Column */}
        <div className="w-full md:col-span-7">
          <Image
            src={aboutUsImg}
            alt="Architectural sketch of Shree Group property"
            className="h-auto w-full object-contain object-right"
          />
        </div>
      </div>
    </section>
  );
}
