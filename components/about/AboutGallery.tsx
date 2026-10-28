"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { aboutGallery } from "@/data/about";

export default function AboutGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = aboutGallery.items;

  function scrollToIndex(index: number) {
    const next = (index + items.length) % items.length;
    setActive(next);
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[next] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <section className="relative overflow-hidden bg-bg-main px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-[1380px]">
        <Reveal className="text-center">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-deep sm:text-[12px]">
            {aboutGallery.label}
          </p>
          <h2 className="mt-3 font-serif text-[32px] font-medium text-text-primary sm:text-[42px]">
            {aboutGallery.title}
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-px w-14 bg-gold" />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div
            ref={scrollerRef}
            className="flex gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:gap-4 lg:grid lg:grid-cols-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => (
              <button
                key={item.image}
                type="button"
                onClick={() => scrollToIndex(index)}
                className={`relative aspect-[4/5] w-[70%] max-w-[240px] shrink-0 overflow-hidden rounded-[12px] bg-bg-soft transition-opacity sm:w-[42%] lg:w-auto lg:max-w-none ${
                  active === index ? "opacity-100 ring-2 ring-pink-primary/40" : "opacity-90 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 20vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => scrollToIndex(active - 1)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border-light bg-bg-card text-text-primary transition-colors hover:border-pink-primary hover:text-pink-primary"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {items.map((item, index) => (
                <button
                  key={`dot-${item.image}`}
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  onClick={() => scrollToIndex(index)}
                  className={`size-2 rounded-full transition-colors ${
                    active === index ? "bg-gold" : "bg-border-light"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={() => scrollToIndex(active + 1)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border-light bg-bg-card text-text-primary transition-colors hover:border-pink-primary hover:text-pink-primary"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
