import Link from "next/link";
import Image from "next/image";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/aboutUs" },
  { label: "Blog", href: "/blog" },
  { label: "Investor Relation", href: "/investor-relation" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

const supportLinks = [
  { label: "Contact us", href: "/contact" },
  { label: "Career", href: "/career" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Become a Partner", href: "/partner" },
  { label: "Terms Of Use", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="site-footer w-full py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Top Content */}
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-12">
          {/* Left Brand & Contact Info */}
          <div className="md:col-span-6">
            <Link href="/" className="mb-5 inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="Shree Group Logo"
                width={200}
                height={100}
                className="h-24 w-auto object-contain md:h-28"
              />
            </Link>

            <p className="mb-4 max-w-sm text-sm leading-relaxed text-[var(--color-neutral)]">
              <strong className="font-semibold text-[var(--color-dark)]">
                Shree Corporate House :
              </strong>{" "}
              Opp. lane of Parswa Luxuria, Nr. Santoor Bungalow, Iskon-Ambli
              Road, Ambli, Ahmedabad - 380058
            </p>

            <div className="flex flex-col gap-2 text-sm">
              <a href="mailto:sales@shreegroup.com" className="footer-link w-fit">
                sales@shreegroup.com
              </a>
              <a href="tel:+918000932012" className="footer-link w-fit">
                Phone: +91 80009 32012
              </a>
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div>
              <h3 className="mb-4 text-sm font-semibold text-[var(--color-dark)]">
                Company
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-[var(--color-dark)]">
                Support
              </h3>
              <ul className="flex flex-col gap-3 text-sm">
                {supportLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Socials */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-secondary)]/25 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--color-neutral)]">
            &copy; 2026 Shree Group. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="footer-social flex h-9 w-9 items-center justify-center rounded-full"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13V9.5c0-.28.22-.5.5-.5z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer-social flex h-9 w-9 items-center justify-center rounded-full"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  strokeWidth={1.75}
                />
                <circle cx="12" cy="12" r="4" strokeWidth={1.75} />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social flex h-9 w-9 items-center justify-center rounded-full"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.94 8.5H4.1V19h2.84V8.5zM5.52 4A1.65 1.65 0 105.5 7.3 1.65 1.65 0 005.52 4zM20 12.82c0-2.77-1.48-4.52-3.78-4.52-1.74 0-2.52.96-2.96 1.63V8.5h-2.83c.04.76 0 10.5 0 10.5h2.83v-5.86c0-.31.02-.63.12-.85.25-.63.82-1.28 1.78-1.28 1.26 0 1.76.96 1.76 2.37V19H20v-6.18z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="footer-social flex h-9 w-9 items-center justify-center rounded-full"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 00-1.94 1.94A28.7 28.7 0 002 12a28.7 28.7 0 00.42 4.81 2.75 2.75 0 001.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 001.94-1.94A28.7 28.7 0 0022 12a28.7 28.7 0 00-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
