import { getDefaultSiteContent } from "@/lib/cms/defaults";
import type { SiteContent } from "@/lib/cms/types";
import { getDb } from "@/lib/mongodb";

const COLLECTION = "siteContent";
const DOC_KEY = "homepage";

type StoredContent = SiteContent & { key: string };

function stripMongoMeta(doc: Record<string, unknown>): Partial<SiteContent> {
  const { _id, key, ...rest } = doc;
  return rest as Partial<SiteContent>;
}

export async function getSiteContent(): Promise<SiteContent> {
  const defaults = getDefaultSiteContent();

  if (!process.env.MONGODB_URI) {
    return defaults;
  }

  try {
    const db = await getDb();
    const doc = await db.collection(COLLECTION).findOne({ key: DOC_KEY });

    if (!doc) {
      return defaults;
    }

    const data = stripMongoMeta(doc as Record<string, unknown>);

    return {
      ...defaults,
      ...data,
      branding: { ...defaults.branding, ...data.branding },
      hero: {
        ...defaults.hero,
        ...data.hero,
        buttons: data.hero?.buttons ?? defaults.hero.buttons,
      },
      experience: {
        ...defaults.experience,
        ...data.experience,
        items: data.experience?.items ?? defaults.experience.items,
      },
      spaces: {
        ...defaults.spaces,
        ...data.spaces,
        items: data.spaces?.items ?? defaults.spaces.items,
      },
      gallery: {
        ...defaults.gallery,
        ...data.gallery,
        items: data.gallery?.items ?? defaults.gallery.items,
      },
      chef: { ...defaults.chef, ...data.chef },
      giftCards: { ...defaults.giftCards, ...data.giftCards },
      restaurant: {
        ...defaults.restaurant,
        ...data.restaurant,
        hours: data.restaurant?.hours ?? defaults.restaurant.hours,
      },
      navLinks: data.navLinks ?? defaults.navLinks,
    };
  } catch (error) {
    console.error("[cms] Failed to load site content:", error);
    return defaults;
  }
}

export async function saveSiteContent(content: SiteContent): Promise<SiteContent> {
  const db = await getDb();

  // Never $set _id — MongoDB treats it as immutable
  const clean = stripMongoMeta(content as unknown as Record<string, unknown>);
  const payload: StoredContent = {
    ...(clean as SiteContent),
    key: DOC_KEY,
    updatedAt: new Date().toISOString(),
  };

  await db.collection(COLLECTION).updateOne(
    { key: DOC_KEY },
    { $set: payload },
    { upsert: true },
  );

  return payload;
}
