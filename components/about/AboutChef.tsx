"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { aboutChef } from "@/data/about";

export default function AboutChef() {
  return (
    <section className="relative overflow-hidden bg-bg-main px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-pink-pale/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[380px_1fr] lg:gap-12 xl:grid-cols-[420px_1fr] xl:gap-16">
        <Reveal className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] border border-gold-soft/70 bg-bg-soft p-2.5 sm:p-3">
            <div className="relative h-full w-full overflow-hidden rounded-[10px]">
              <Image
                src={aboutChef.image}
                alt={aboutChef.imageAlt}
                fill
                sizes="(max-width: 1024px) 360px, 420px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-deep sm:text-[12px]">
            {aboutChef.label}
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.1] text-text-primary sm:text-[44px]">
            {aboutChef.title}
          </h2>
          <p className="mt-2 font-serif text-[24px] italic text-pink-primary sm:text-[28px]">
            {aboutChef.name}
          </p>
          <div className="mt-6 max-w-xl space-y-4 font-sans text-[14px] leading-[1.8] text-text-secondary sm:text-[15px]">
            {aboutChef.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
