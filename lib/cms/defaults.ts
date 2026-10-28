import {
  experienceItems,
  galleryItems,
  giftCards,
  navLinks,
  restaurant,
  spaceItems,
} from "@/data/content";
import { createId, type SiteContent } from "@/lib/cms/types";

export function getDefaultSiteContent(): SiteContent {
  return {
    branding: {
      logoLight: "/images/whitelogo.png",
      logoDark: "/images/shiki-logo-dark.png",
    },
    hero: {
      eyebrow: "Time Slows Down Beneath the Blossoms",
      titleLine1: "Four Seasons of Flavor.",
      titleLine2: "Something for Everyone.",
      body: "Artfully crafted sushi, Asian-inspired dishes, familiar favorites, and inventive cocktails — experience Shiki in historic Dundee.",
      backgroundImage: "/images/newhbg.png",
      petalsGif: "/images/flowerspetals.gif",
      scrollLabel: "Scroll",
      scrollHref: "#about",
      buttons: [],
    },
    experience: {
      heading: "Moments Worth Savoring",
      intro:
        "Japanese inspiration and Asian flavors meet Cajun, chicken, pasta, burgers, and more options that will please every palate. Escape and indulge in something special.",
      items: experienceItems.map((item) => ({
        id: createId("exp"),
        title: item.title,
        description: item.description,
        image: item.image,
        alt: item.alt,
      })),
    },
    spaces: {
      eyebrow: "Signature Spaces",
      heading: "Spaces Where Flavor Blooms",
      intro:
        "Immersive dining experiences that pull you out of time and transport you into settings designed for creating memories. Come for the flavors. Linger for the moments.",
      backgroundImage: "/images/spaces-bg.jpg",
      items: spaceItems.map((item) => ({
        id: createId("space"),
        title: item.title,
        description: item.description,
        image: item.image,
        alt: item.alt,
      })),
    },
    gallery: {
      eyebrow: "Shiki Moments",
      heading: "Photo Gallery",
      items: galleryItems.map((item) => ({
        id: createId("gal"),
        image: item.image,
        alt: item.alt,
      })),
    },
    chef: {
      eyebrow: "Meet the Chef",
      headingLine1: "Crafted with Passion.",
      headingLine2: "Served with Heart.",
      body: "Led by Chef Tom, our kitchen brings together time-honored techniques and modern creativity to deliver an unforgettable dining experience in every bite.",
      signature: "Chef Tom",
      image: "/images/endctaone.png",
    },
    giftCards: {
      eyebrow: "The Perfect Gift",
      heading: "Give the gift of Shiki",
      body: "Share an unforgettable experience with those who matter most.",
      purchaseUrl: giftCards.purchaseUrl,
      balanceUrl: giftCards.balanceUrl,
    },
    restaurant: {
      name: restaurant.name,
      tagline: restaurant.tagline,
      addressLine1: restaurant.addressLine1,
      addressLine2: restaurant.addressLine2,
      phone: restaurant.phone,
      email: restaurant.email,
      mapsHref: restaurant.mapsHref,
      menuUrl: restaurant.menuUrl,
      hours: restaurant.hours.map((row) => ({
        id: createId("hour"),
        days: row.days,
        time: row.time,
      })),
    },
    navLinks: navLinks.map((item) => ({
      id: createId("nav"),
      label: item.label,
      href: item.href,
      linked: item.linked,
    })),
  };
}
