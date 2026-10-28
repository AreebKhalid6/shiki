"use client";

import Image from "next/image";
import { Clock, MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/Reveal";
import GiftCardButtons from "@/components/giftcards/GiftCardButtons";
import { restaurant as defaultRestaurant } from "@/data/content";
import type { SiteContent } from "@/lib/cms/types";

type Props = {
  giftCards?: SiteContent["giftCards"];
  restaurant?: SiteContent["restaurant"];
};

export default function GiftCardSection({ giftCards, restaurant }: Props) {
  const gifts = giftCards ?? {
    eyebrow: "The Perfect Gift",
    heading: "Give the gift of Shiki",
    body: "Share an unforgettable experience with those who matter most.",
    purchaseUrl: "",
    balanceUrl: "",
  };

  const info = restaurant ?? {
    name: defaultRestaurant.name,
    tagline: defaultRestaurant.tagline,
    addressLine1: defaultRestaurant.addressLine1,
    addressLine2: defaultRestaurant.addressLine2,
    phone: defaultRestaurant.phone,
    email: defaultRestaurant.email,
    mapsHref: defaultRestaurant.mapsHref,
    menuUrl: defaultRestaurant.menuUrl,
    hours: defaultRestaurant.hours.map((row, i) => ({
      id: `hour_${i}`,
      days: row.days,
      time: row.time,
    })),
  };

  const phoneHref = `tel:${info.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section id="gifts" className="relative overflow-hidden">
      <div className="relative min-h-[340px] sm:min-h-[360px] lg:min-h-[420px]">
        <Image
          src="/images/giftcarbanner.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[78%_center] sm:object-[70%_center] lg:object-center"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff9f5]/96 via-[#fff9f5]/82 to-[#fff9f5]/40 sm:from-[#fff9f5]/88 sm:via-[#fff9f5]/50 sm:to-transparent" />

        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-10 xl:max-w-[1380px]">
          <div>
            <Reveal className="max-w-md">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-pink-primary sm:text-[12px]">
                {gifts.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-[30px] font-medium leading-[1.08] text-text-primary sm:text-4xl lg:text-[44px]">
                {gifts.heading}
              </h2>
              <p className="mt-3 max-w-md font-sans text-[13px] leading-[1.7] text-text-secondary sm:text-[15px]">
                {gifts.body}
              </p>
              <GiftCardButtons
                size="compact"
                className="mt-4"
                purchaseUrl={gifts.purchaseUrl || undefined}
                balanceUrl={gifts.balanceUrl || undefined}
              />
            </Reveal>

            <Reveal delay={0.08} className="mt-5">
              <div className="card-soft rounded-[14px] border border-[#f0d7d4] bg-[#fffdfb]/94 p-4 sm:p-5">
                <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-6">
                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                      <Clock size={14} aria-hidden />
                      Hours
                    </h3>
                    <ul className="mt-2.5 space-y-1 font-sans text-[13px] leading-[1.6] text-text-primary sm:text-[14px]">
                      {info.hours.map((row) => (
                        <li
                          key={row.id || row.days}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <span className="shrink-0 font-semibold">{row.days}</span>
                          <span className="text-right text-text-secondary">
                            {row.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                      <MapPin size={14} aria-hidden />
                      Address
                    </h3>
                    <p className="mt-3 font-sans text-[13px] leading-[1.7] text-text-primary sm:text-[14px]">
                      {info.addressLine1}
                      <br />
                      {info.addressLine2}
                    </p>
                    <p className="mt-2 font-sans text-[13px] text-text-secondary sm:text-[14px]">
                      <a
                        href={phoneHref}
                        className="transition-colors hover:text-pink-primary"
                      >
                        {info.phone}
                      </a>
                    </p>

                    <h3 className="mt-4 flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                      <Navigation size={14} aria-hidden />
                      Location
                    </h3>
                    <p className="mt-3 font-sans text-[13px] leading-[1.7] text-text-secondary sm:text-[14px]">
                      <a
                        href={info.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-pink-primary"
                      >
                        View on Google Maps
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
