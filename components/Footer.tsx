import Image from "next/image";
import Link from "next/link";
import BrandLogo from "@/public/brandlogo.png";
import StoreBadges from "@/components/StoreBadges";
import { CONTAINER, STORE_URL, WEB_APP_URL } from "@/lib/button-styles";

const LEARN_LINKS = [
  { label: "Explore Courses", href: WEB_APP_URL, external: true },
  { label: "Qur'an & Audio", href: "/#tracks", external: false },
  { label: "Daily Duas", href: "/#tracks", external: false },
  { label: "Download the App", href: STORE_URL, external: true },
];

const COMPANY_LINKS = [
  { label: "In-App Preview", href: "/#preview", external: false },
  { label: "Daily Companion", href: "/#features", external: false },
  { label: "Contact", href: "mailto:support@ar-rashad.app", external: true },
  { label: "Help", href: "mailto:support@ar-rashad.app", external: true },
];

const svg = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com/ar-rashad-academy",
    icon: (
      <svg {...svg}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/ar-rashad-academy",
    icon: (
      <svg {...svg}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/ar-rashad-academy",
    icon: (
      <svg {...svg}>
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/ar-rashad-academy",
    icon: (
      <svg {...svg}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@ar-rashad-academy",
    icon: (
      <svg {...svg}>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
];

const columnLabel =
  "mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-brand-accent";
const footerLink = "text-[13px] text-white/70 transition hover:text-white";

export default function Footer() {
  return (
    <footer className="relative bg-[#0f1117] bg-grid-dark text-white">
      <div className={`${CONTAINER} pb-8 pt-12 lg:pt-14`}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-1.5 transition group-hover:scale-105">
                <Image
                  src={BrandLogo}
                  alt="Ar-Rashad Academy logo"
                  width={48}
                  height={48}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold leading-tight tracking-tight text-white">
                  Ar-Rashad
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-accent">
                  Academy
                </p>
              </div>
            </Link>

            <p className="mt-4 text-[13px] text-white/70">
              Empowering everyone to learn the deen.
            </p>

            <div className="mt-5">
              <StoreBadges size="sm" />
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-8 place-items-center rounded-md border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <nav aria-label="Learn">
            <h2 className={columnLabel}>Learn</h2>
            <ul className="space-y-3">
              {LEARN_LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={footerLink}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className={columnLabel}>Company</h2>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a href={link.href} className={footerLink}>
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Ar-Rashad Academy</p>
          <p className="flex flex-wrap items-center gap-2">
            <Link href="/privacy" className="transition hover:text-white">
              Terms of use
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/data-deletion" className="transition hover:text-white">
              Data Deletion
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
