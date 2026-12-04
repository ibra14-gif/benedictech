import { NextResponse } from "next/server";
import { getRssItems } from "@/lib/rss";

export async function GET() {
  const items = await getRssItems(12);
  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    count: items.length,
    items,
  });
}
