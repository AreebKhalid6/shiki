import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/cms/auth";
import { getSiteContent, saveSiteContent } from "@/lib/cms/content";
import type { SiteContent } from "@/lib/cms/types";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function PUT(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured" },
      { status: 500 },
    );
  }

  try {
    const body = (await request.json()) as { content?: SiteContent };
    if (!body.content) {
      return NextResponse.json({ error: "Missing content" }, { status: 400 });
    }

    const saved = await saveSiteContent(body.content);
    return NextResponse.json({ content: saved });
  } catch (error) {
    console.error("[admin/content]", error);
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}
