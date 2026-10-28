"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { aboutHistory } from "@/data/about";

export default function AboutHistory() {
  return (
    <section className="relative overflow-hidden bg-bg-main px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-10 h-64 w-64 rounded-full bg-pink-pale/50 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1380px] items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[14px] bg-bg-soft">
            <Image
              src={aboutHistory.image}
              alt={aboutHistory.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="order-1 lg:order-2">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-deep sm:text-[12px]">
            {aboutHistory.label}
          </p>
          <h2 className="mt-3 whitespace-pre-line font-serif text-[32px] font-medium leading-[1.12] text-text-primary sm:text-[42px] lg:text-[46px]">
            {aboutHistory.title}
          </h2>
          <span aria-hidden className="mt-5 block h-px w-14 bg-gold" />
          <div className="mt-6 max-w-xl space-y-4 font-sans text-[14px] leading-[1.8] text-text-secondary sm:text-[15px]">
            {aboutHistory.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
