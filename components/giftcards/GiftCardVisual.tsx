"use client";

import Image from "next/image";
import { useState } from "react";

export default function GiftCardVisual() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-label="Shiki gift card">
      <div
        aria-hidden
        className="absolute inset-x-8 -bottom-5 h-10 rounded-full bg-rose-deep/20 blur-2xl"
      />

      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? "Show gift card front" : "Show gift card back"}
        onClick={() => setFlipped((v) => !v)}
        className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-left [perspective:1200px]"
      >
        <div
          className={`relative aspect-[1.586/1] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[18px] shadow-[0_24px_55px_rgba(185,79,103,0.2)] ring-1 ring-black/5 [backface-visibility:hidden]">
            <Image
              src="/images/Shiki_Gift_Card_Front.png"
              alt="Shiki gift card front"
              fill
              sizes="(max-width: 640px) 90vw, 460px"
              className="object-cover"
              priority
            />
          </div>

          <div className="absolute inset-0 overflow-hidden rounded-[18px] shadow-[0_24px_55px_rgba(185,79,103,0.2)] ring-1 ring-black/5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <Image
              src="/images/Shiki_Gift_Card_Back.png"
              alt="Shiki gift card back"
              fill
              sizes="(max-width: 640px) 90vw, 460px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </button>

      <p className="mt-4 text-center font-sans text-[11px] uppercase tracking-[0.16em] text-text-secondary/80">
        Hover or tap to flip
      </p>
    </div>
  );
}
