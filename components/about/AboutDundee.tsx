"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { aboutDundee } from "@/data/about";
import { reservations } from "@/data/content";

export default function AboutDundee() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F3] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <Image
        src="/about/cta.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <Reveal className="max-w-xl">
          <h2 className="font-serif text-[34px] font-medium leading-[1.12] text-text-primary sm:text-[44px] lg:text-[48px]">
            {aboutDundee.titleLead}{" "}
            <em className="italic text-pink-primary">{aboutDundee.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.8] text-text-secondary sm:text-[15px]">
            {aboutDundee.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-soft inline-flex items-center justify-center rounded-full bg-rose-deep px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-pink-primary sm:text-[12px]"
            >
              Visit Us
            </Link>
            <a
              href={reservations.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-soft inline-flex items-center justify-center rounded-full border border-rose-deep/70 bg-white/90 px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-rose-deep hover:bg-rose-deep hover:text-white sm:text-[12px]"
            >
              Book a Table
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
