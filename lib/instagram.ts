export type InstagramGalleryItem = {
  id: string;
  image: string;
  alt: string;
  href: string;
};

const PROFILE_EMBED_URL = "https://www.instagram.com/shikiomaha/embed/";
const CACHE_TTL_MS = 15 * 60 * 1000;

let cache: { expiresAt: number; items: InstagramGalleryItem[] } | null = null;

function decodeText(value: string) {
  try {
    return JSON.parse(`"${value}"`) as string;
  } catch {
    return value;
  }
}

function captionAlt(caption: string | undefined, fallback: string) {
  const text = caption?.replace(/\s+/g, " ").trim();
  if (!text) return fallback;
  return text.length > 110 ? `${text.slice(0, 107)}...` : text;
}

export function isInstagramShortcode(value: string) {
  return /^[A-Za-z0-9_-]{5,20}$/.test(value);
}

export async function getInstagramGalleryItems(): Promise<InstagramGalleryItem[]> {
  if (cache && cache.expiresAt > Date.now()) {
    return cache.items;
  }

  try {
    const response = await fetch(PROFILE_EMBED_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "text/html",
      },
      next: { revalidate: 900 },
    });

    if (!response.ok) {
      return cache?.items ?? [];
    }

    const html = (await response.text())
      .replace(/\\"/g, '"')
      .replace(/\\\//g, "/")
      .replace(/\\\\/g, "\\");

    const starts = [...html.matchAll(/"shortcode_media":\{/g)].map(
      (match) => match.index ?? 0,
    );

    const items: InstagramGalleryItem[] = [];

    for (let index = 0; index < starts.length; index += 1) {
      const chunk = html.slice(starts[index], starts[index + 1] ?? starts[index] + 12000);
      const shortcode = chunk.match(/"shortcode":"([^"]+)"/)?.[1];
      if (!shortcode || !isInstagramShortcode(shortcode)) continue;

      const isVideo = chunk.match(/"is_video":(true|false)/)?.[1] === "true";
      const rawCaption = chunk.match(/"text":"((?:\\.|[^"\\])*)"/)?.[1];
      const caption = rawCaption ? decodeText(rawCaption) : undefined;

      items.push({
        id: shortcode,
        image: `/api/instagram/media/${shortcode}`,
        alt: captionAlt(caption, "Shiki Instagram post"),
        href: isVideo
          ? `https://www.instagram.com/reel/${shortcode}/`
          : `https://www.instagram.com/p/${shortcode}/`,
      });
    }

    if (items.length > 0) {
      cache = { expiresAt: Date.now() + CACHE_TTL_MS, items };
    }

    return items.length > 0 ? items : (cache?.items ?? []);
  } catch (error) {
    console.error("[instagram] Failed to load latest posts:", error);
    return cache?.items ?? [];
  }
}
