"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { navLinks as defaultNavLinks, reservations } from "@/data/content";
import type { CmsNavLink } from "@/lib/cms/types";

type HeaderProps = {
  theme?: "dark" | "light";
  className?: string;
  logoLight?: string;
  logoDark?: string;
  links?: CmsNavLink[];
};

export default function Header({
  theme = "dark",
  className = "",
  logoLight = "/images/whitelogo.png",
  logoDark = "/images/shiki-logo-dark.png",
  links,
}: HeaderProps) {
  const isLight = theme === "light";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const visibleLinks = useMemo(() => {
    const source =
      links ??
      defaultNavLinks.map((item, index) => ({
        id: `nav_${index}`,
        label: item.label,
        href: item.href,
        linked: item.linked,
      }));
    return source.filter((item) => item.linked);
  }, [links]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (isLight) return;

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLight]);

  const reserveClass =
    "btn-soft inline-flex items-center justify-center whitespace-nowrap rounded-full bg-pink-primary font-sans font-semibold uppercase tracking-[0.1em] text-white hover:bg-rose-deep";

  const headerShell = isLight
    ? `sticky top-0 z-50 border-b border-border-light bg-bg-main/80 backdrop-blur-xl ${className}`
    : `fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-white/10 bg-black/65 backdrop-blur-xl"
          : "border-transparent bg-transparent backdrop-blur-none"
      } ${className}`;

  return (
    <header className={headerShell}>
      <div className="relative mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:h-[76px] sm:px-8 lg:h-[84px] lg:px-10">
        <Link href="/" className="relative z-40 shrink-0" aria-label="Shiki home">
          <Image
            src={isLight ? logoDark : logoLight}
            alt="Shiki"
            width={220}
            height={73}
            priority
            className="h-8 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        {visibleLinks.length > 0 ? (
          <nav
            aria-label="Main navigation"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 xl:gap-7 min-[900px]:flex"
          >
            {visibleLinks.map((item) => (
              <Link
                key={item.id || item.href}
                href={item.href}
                className={`group relative whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.22em] transition-opacity hover:opacity-100 xl:text-[11px] ${
                  isLight ? "text-text-primary/90" : "text-white/95"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                    isLight ? "bg-pink-primary" : "bg-white"
                  }`}
                />
              </Link>
            ))}
          </nav>
        ) : null}

        <div className="relative z-40 flex items-center gap-2 sm:gap-3">
          <a
            href={reservations.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${reserveClass} px-3.5 py-2 text-[10px] sm:px-5 sm:py-2.5 sm:text-[11px]`}
          >
            Reserve a Table
            <span className="sr-only">(opens Toast in a new tab)</span>
          </a>

          {visibleLinks.length > 0 ? (
            <button
              type="button"
              className={`inline-flex size-10 items-center justify-center min-[900px]:hidden ${
                isLight ? "text-text-primary" : "text-white"
              }`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          ) : null}
        </div>
      </div>

      {open && visibleLinks.length > 0 ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-30 overflow-y-auto bg-dark/98 pt-16 backdrop-blur-md min-[900px]:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1380px] flex-col gap-1 px-5 py-6 sm:px-8"
          >
            {visibleLinks.map((item) => (
              <Link
                key={item.id || item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.18em] text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={reservations.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={`${reserveClass} mt-6 px-6 py-3.5 text-[12px]`}
            >
              Reserve a Table
              <span className="sr-only">(opens Toast in a new tab)</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
