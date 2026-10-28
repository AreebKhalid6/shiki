import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { restaurant as defaultRestaurant } from "@/data/content";
import type { SiteContent } from "@/lib/cms/types";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function YelpIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12.2 2.4c-.5-.2-1 .2-1 .8l-.3 5.8c0 .5.5.8 1 .6l5.2-2.3c.5-.2.6-.9.2-1.2l-5.1-3.7Zm-2 8.2-4.8-3.5c-.4-.3-1 0-1 .5l1.4 5.6c.1.5.7.7 1.1.4l3.7-2.2c.5-.3.4-.9-.4-.8Zm.4 2.3-3.9 2.5c-.4.3-.4.9 0 1.1l5.3 2.2c.5.2 1-.2.9-.7l-.7-4.6c-.1-.5-.7-.7-1.6-.5Zm2.6.3.9 4.8c.1.5.7.7 1.1.4l4.5-3.2c.4-.3.3-.9-.2-1.1l-5.1-1.5c-.5-.1-1 .1-1.2.6Zm1.3-2.5 5.3 1.2c.5.1.9-.4.7-.8L17.5 6.7c-.2-.5-.8-.5-1.1-.1l-3.1 3.7c-.3.4 0 1 .8 1.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

type Props = {
  restaurant?: SiteContent["restaurant"];
  logoDark?: string;
};

export default function Footer({ restaurant, logoDark }: Props) {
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
  const emailHref = `mailto:${info.email}`;

  return (
    <footer id="contact" className="bg-[#fcf8f5]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-10 lg:py-16 xl:max-w-[1380px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          <div className="lg:pr-8">
            <Image
              src={logoDark || "/images/shiki-logo-dark.png"}
              alt={info.name}
              width={180}
              height={60}
              className="h-9 w-auto sm:h-10"
            />
            <p className="mt-4 max-w-[240px] font-sans text-[13px] leading-[1.7] text-text-secondary sm:mt-5">
              {info.tagline}
            </p>
            <div className="mt-5 flex items-center gap-4 text-gold sm:mt-6">
              <a
                href="https://www.instagram.com/shikiomaha/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-pink-primary"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/shikiomaha"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-pink-primary"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.yelp.com/biz/shiki-omaha"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yelp"
                className="transition-colors hover:text-pink-primary"
              >
                <YelpIcon />
              </a>
              <a
                href={info.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Location"
                className="transition-colors hover:text-pink-primary"
              >
                <MapPin size={18} />
              </a>
            </div>
          </div>

          <div className="border-t border-[#e8d9d4] pt-8 sm:border-t-0 sm:pt-0 lg:border-l lg:border-[#e8d9d4] lg:px-8">
            <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 font-sans text-[14px] leading-[1.6] text-text-primary">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-gold" />
                <span>
                  {info.addressLine1}
                  <br />
                  {info.addressLine2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-1 shrink-0 text-gold" />
                <a
                  href={phoneHref}
                  className="transition-colors hover:text-pink-primary"
                >
                  {info.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-1 shrink-0 text-gold" />
                <a
                  href={emailHref}
                  className="break-all transition-colors hover:text-pink-primary"
                >
                  {info.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="border-t border-[#e8d9d4] pt-8 sm:border-t-0 sm:col-span-2 sm:pt-0 lg:col-span-1 lg:border-l lg:border-[#e8d9d4] lg:pl-8">
            <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
              Hours
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[14px] leading-[1.6] text-text-primary">
              {info.hours.map((row) => (
                <li
                  key={row.id || row.days}
                  className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:gap-x-3 sm:gap-y-1"
                >
                  <span className="min-w-[6.5rem] font-semibold">{row.days}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e8d9d4]">
        <div className="mx-auto max-w-[1380px] px-5 py-5 text-center font-sans text-[12px] text-text-secondary/80 sm:px-8 lg:px-10">
          <p>© 2026 {info.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
