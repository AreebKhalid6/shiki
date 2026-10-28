export type CmsButton = {
  id: string;
  label: string;
  href: string;
  style: "primary" | "ghost";
  visible: boolean;
};

export type CmsNavLink = {
  id: string;
  label: string;
  href: string;
  linked: boolean;
};

export type CmsCardItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type CmsGalleryItem = {
  id: string;
  image: string;
  alt: string;
};

export type CmsHour = {
  id: string;
  days: string;
  time: string;
};

export type SiteContent = {
  branding: {
    logoLight: string;
    logoDark: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    backgroundImage: string;
    petalsGif: string;
    scrollLabel: string;
    scrollHref: string;
    buttons: CmsButton[];
  };
  experience: {
    heading: string;
    intro: string;
    items: CmsCardItem[];
  };
  spaces: {
    eyebrow: string;
    heading: string;
    intro: string;
    backgroundImage: string;
    items: CmsCardItem[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    items: CmsGalleryItem[];
  };
  chef: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    body: string;
    signature: string;
    image: string;
  };
  giftCards: {
    eyebrow: string;
    heading: string;
    body: string;
    purchaseUrl: string;
    balanceUrl: string;
  };
  restaurant: {
    name: string;
    tagline: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
    email: string;
    mapsHref: string;
    menuUrl: string;
    hours: CmsHour[];
  };
  navLinks: CmsNavLink[];
  updatedAt?: string;
};

export function createId(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
