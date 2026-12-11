"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import BrandLogo from "@/public/brandlogo1.png";
import { CONTAINER, WEB_APP_URL, btnPrimary } from "@/lib/button-styles";

const NAV_LINKS = [
  { href: "/#tracks", label: "Curriculum" },
  { href: "/#preview", label: "In-App Preview" },
  { href: "/#features", label: "Daily Companion" },
  { href: "/privacy", label: "Privacy" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border-light bg-white/85 backdrop-blur-md">
        <div
          className={`${CONTAINER} flex h-16 items-center justify-between gap-4`}
        >
          <Link
            href="/"
            className="group flex items-center gap-3 text-ink transition hover:opacity-90"
          >
            <div className="flex size-12 items-center justify-center rounded-xl border border-border-light bg-surface p-1 transition group-hover:scale-105">
              <Image
                src={BrandLogo}
                width={48}
                height={48}
                alt="Ar-Rashad Academy logo"
                priority
                className="h-full w-full object-contain"
                placeholder="blur"
              />
            </div>
            <div>
              <p className="text-base font-bold leading-tight tracking-tight text-ink">
                Ar-Rashad
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-accent">
                Academy
              </p>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-ink-secondary md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={
                    active
                      ? "font-semibold text-brand"
                      : "transition hover:text-ink"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnPrimary} hidden sm:inline-flex`}
            >
              {/* Start Learning */}
              Login
              <LuArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-9 cursor-pointer place-items-center rounded-md border border-border-light bg-white text-ink transition hover:border-neutral-900 md:hidden"
            >
              {menuOpen ? (
                <LuX className="size-4" aria-hidden="true" />
              ) : (
                <LuMenu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-border-light bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-sm font-medium text-ink-secondary transition hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/data-deletion"
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-ink-secondary transition hover:bg-surface hover:text-ink"
              >
                Data Deletion
              </Link>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className={`${btnPrimary} mt-1 w-full`}
              >
                Start Learning
                <LuArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  );
}
