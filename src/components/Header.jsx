"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "DESIGN PROCESS", href: "/design-process" },
  { label: "PROJECTS", href: "/projects" },
  { label: "SERVICES", href: "/services" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header w-full">
      <div className="container mx-auto grid w-full grid-cols-2 items-center px-4 py-2 md:grid-cols-3 md:px-6">
        {/* Left Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Center Logo */}
        <div className="flex justify-start md:justify-center">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/images/logo.png"
              alt="Shree Group Logo"
              width={160}
              height={80}
              className="h-16 w-auto object-contain md:h-20"
              priority
            />
          </Link>
        </div>

        {/* Right Contact CTA (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center justify-end gap-4">
          <Link
            href="/contact"
            className="nav-cta hidden items-center justify-center rounded-full px-5 py-2.5 whitespace-nowrap md:inline-flex"
          >
            CONTACT US
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="nav-link inline-flex items-center justify-center p-2 md:hidden"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col items-start gap-4 px-6 pb-5 pt-2 md:hidden"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="nav-cta inline-flex items-center justify-center rounded-full px-5 py-2.5"
          >
            CONTACT US
          </Link>
        </nav>
      )}
    </header>
  );
}
