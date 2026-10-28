"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { aboutHero } from "@/data/about";
import { reservations } from "@/data/content";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={aboutHero.image}
        alt={aboutHero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-[1380px] items-center px-5 py-16 sm:min-h-[520px] sm:px-10 sm:py-20 lg:min-h-[560px] lg:px-14 lg:py-24">
        <Reveal className="max-w-xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-deep sm:text-[12px]">
            {aboutHero.label}
          </p>
          <h1 className="mt-4 whitespace-pre-line font-serif text-[36px] font-medium leading-[1.1] text-text-primary sm:text-[46px] lg:text-[52px]">
            {aboutHero.title}
          </h1>
          <p className="mt-3 font-serif text-[24px] italic text-pink-primary sm:text-[28px] lg:text-[30px]">
            {aboutHero.italicLine}
          </p>
          <div className="mt-6 max-w-md space-y-4 font-sans text-[14px] leading-[1.75] text-text-secondary sm:text-[15px]">
            {aboutHero.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={reservations.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-soft inline-flex items-center justify-center rounded-full bg-rose-deep px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-pink-primary sm:text-[12px]"
            >
              Reserve a Table
            </a>
            <Link
              href="/menu"
              className="btn-ghost-soft inline-flex items-center justify-center rounded-full border border-rose-deep/70 bg-white/80 px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-rose-deep hover:bg-rose-deep hover:text-white sm:text-[12px]"
            >
              View Menu
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
