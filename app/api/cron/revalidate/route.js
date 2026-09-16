// Daily Vercel Cron target (see vercel.json). Purges the ISR cache so every
// page's countdown numbers, year-suffixed URLs and the sitemap refresh even
// when the site receives no traffic.
//
// Vercel automatically provides CRON_SECRET and sends it as a Bearer token
// when it invokes a cron path. Without a matching secret this route is 401,
// so it cannot be abused to force revalidations.

import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const auth = request.headers.get("authorization");
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // "layout" invalidates every page under the root layout (whole site).
  revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: true, now: new Date().toISOString() });
}
