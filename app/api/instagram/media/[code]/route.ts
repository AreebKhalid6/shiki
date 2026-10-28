import { isInstagramShortcode } from "@/lib/instagram";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;

  if (!isInstagramShortcode(code)) {
    return new Response("Invalid post", { status: 400 });
  }

  try {
    const response = await fetch(
      `https://www.instagram.com/p/${code}/media/?size=l`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "image/avif,image/webp,image/*,*/*",
        },
        redirect: "follow",
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok || !response.body) {
      return new Response("Image unavailable", { status: 502 });
    }

    const contentType = response.headers.get("content-type") || "image/jpeg";
    if (!contentType.startsWith("image/")) {
      return new Response("Image unavailable", { status: 502 });
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[instagram] Failed to load post image:", error);
    return new Response("Image unavailable", { status: 502 });
  }
}
