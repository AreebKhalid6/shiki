"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { SiteContent } from "@/lib/cms/types";

type Props = {
  content?: SiteContent["chef"];
};

export default function ChefSection({ content }: Props) {
  const chef = content ?? {
    eyebrow: "Meet the Chef",
    headingLine1: "Crafted with Passion.",
    headingLine2: "Served with Heart.",
    body: "Led by Chef Tom, our kitchen brings together time-honored techniques and modern creativity to deliver an unforgettable dining experience in every bite.",
    signature: "Chef Tom",
    image: "/images/endctaone.png",
  };

  return (
    <section
      id="private-events"
      className="relative overflow-hidden bg-black px-0 py-8 text-white sm:py-10 lg:py-12"
    >
      <div className="lg:hidden">
        <div className="relative aspect-[16/10] w-full sm:aspect-[21/9]">
          <Image
            src={chef.image}
            alt={chef.signature}
            fill
            sizes="100vw"
            className="object-cover object-left"
          />
        </div>
        <div className="px-4 py-8 text-left sm:px-10 sm:py-10">
          <Reveal className="max-w-lg">
            <ChefCopy chef={chef} />
          </Reveal>
        </div>
      </div>

      <div className="relative hidden min-h-[420px] lg:block xl:min-h-[460px]">
        <Image
          src={chef.image}
          alt={chef.signature}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="relative z-10 mx-auto grid min-h-[420px] max-w-[1440px] grid-cols-2 items-center px-10 py-12 xl:min-h-[460px] xl:px-14 xl:py-14">
          <div aria-hidden />
          <Reveal className="max-w-lg text-left" direction="left" delay={0.1}>
            <ChefCopy chef={chef} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChefCopy({ chef }: { chef: NonNullable<Props["content"]> }) {
  return (
    <div className="text-left">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold sm:text-[12px]">
        {chef.eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-[28px] font-medium leading-[1.08] text-white sm:mt-3 sm:text-4xl lg:text-[40px]">
        {chef.headingLine1}
        <br />
        {chef.headingLine2}
      </h2>
      <p className="mt-3 font-sans text-[13px] leading-[1.7] text-white/85 sm:mt-4 sm:text-[14px]">
        {chef.body}
      </p>
      <p className="mt-4 font-accent text-3xl text-gold sm:mt-5 sm:text-4xl">
        {chef.signature}
      </p>
    </div>
  );
}
