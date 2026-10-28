"use client";

import Reveal from "@/components/Reveal";
import { valueIcon } from "@/components/about/AboutIcons";
import { aboutValues } from "@/data/about";

export default function AboutValues() {
  return (
    <section className="relative overflow-hidden bg-bg-main px-5 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-pink-pale/35 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-[30px] font-medium leading-[1.12] text-text-primary sm:text-[40px] lg:text-[44px]">
            Values at the Heart of Shiki
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-6">
          {aboutValues.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <div className="text-center">
                <div className="mx-auto flex justify-center text-pink-primary">
                  {valueIcon(item.icon)}
                </div>
                <h3 className="mt-4 font-serif text-[18px] font-medium text-text-primary sm:text-[20px]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[210px] font-sans text-[12px] leading-[1.7] text-text-secondary sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
