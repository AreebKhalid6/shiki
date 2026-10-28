"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { FlowerOutlineIcon } from "@/components/about/AboutIcons";
import { aboutTeam } from "@/data/about";

type Member = (typeof aboutTeam.members)[number];

export default function AboutTeam() {
  const [active, setActive] = useState<Member | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section className="relative overflow-hidden bg-[#FCF8F5] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-6 h-40 w-40 rounded-full bg-pink-pale/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 top-10 h-44 w-44 rounded-full bg-pink-pale/45 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1100px]">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-rose-deep/40 sm:w-14" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-deep sm:text-[12px]">
              {aboutTeam.label}
            </p>
            <span aria-hidden className="h-px w-10 bg-rose-deep/40 sm:w-14" />
          </div>
          <h2 className="mt-4 font-serif text-[32px] font-medium text-text-primary sm:text-[42px] lg:text-[46px]">
            {aboutTeam.title}
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3 text-pink-primary">
            <span aria-hidden className="h-px w-8 bg-pink-primary/35" />
            <FlowerOutlineIcon className="size-5" />
            <span aria-hidden className="h-px w-8 bg-pink-primary/35" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:gap-10">
          {aboutTeam.members.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#EEDDD6] bg-white px-5 pb-7 pt-5 shadow-[0_12px_40px_rgba(23,20,20,0.06)] sm:px-6 sm:pb-8 sm:pt-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-pink-pale/55 blur-2xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-pink-pale/45 blur-2xl"
                />

                <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[16px] bg-[#F7EFEC]">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="300px"
                    className="object-cover object-[center_18%]"
                  />
                </div>

                <div className="relative z-10 mt-5 flex flex-1 flex-col items-center text-center">
                  <h3 className="font-serif text-[26px] font-medium text-text-primary sm:text-[30px]">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-deep sm:text-[11px]">
                    {member.role}
                  </p>

                  <div className="my-4 text-pink-primary">
                    <FlowerOutlineIcon className="size-4" />
                  </div>

                  <p className="max-w-[34ch] flex-1 font-sans text-[13px] leading-[1.75] text-text-secondary sm:text-[14px]">
                    {member.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActive(member)}
                    className="btn-soft mt-6 inline-flex items-center gap-2 rounded-full bg-rose-deep px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-pink-primary"
                  >
                    Read Full Story
                    <ArrowRight size={14} aria-hidden />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-story-title"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-dark/60 backdrop-blur-[6px]"
              aria-label="Close story"
              onClick={() => setActive(null)}
            />

            <motion.div
              className="relative z-10 flex max-h-[92vh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[22px] border border-border-light bg-bg-card shadow-[0_30px_80px_rgba(23,20,20,0.28)] sm:max-h-[86vh] sm:rounded-[22px] lg:flex-row"
              initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-20 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-text-primary shadow-md backdrop-blur-sm transition hover:bg-white lg:bg-bg-soft"
                aria-label="Close story"
              >
                <X size={18} />
              </button>

              {/* Left: content */}
              <div className="order-2 flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-7 sm:px-8 sm:py-9 lg:order-1 lg:max-w-[54%] lg:px-10 lg:py-10">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-deep">
                  Full Story
                </p>
                <h3
                  id="team-story-title"
                  className="mt-2 pr-10 font-serif text-[28px] font-medium text-text-primary sm:text-[34px]"
                >
                  {active.name}
                </h3>
                <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-pink-primary">
                  {active.role}
                </p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-14 bg-gold-soft"
                />

                <div className="mt-6 space-y-4 font-sans text-[14px] leading-[1.85] text-text-secondary sm:text-[15px]">
                  {active.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="btn-soft mt-8 inline-flex w-fit items-center justify-center rounded-full bg-rose-deep px-7 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-pink-primary sm:text-[12px]"
                >
                  Close Story
                </button>
              </div>

              {/* Right: image */}
              <div className="relative order-1 h-[240px] shrink-0 overflow-hidden sm:h-[300px] lg:order-2 lg:h-auto lg:min-h-[520px] lg:w-[46%]">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-[center_15%]"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
