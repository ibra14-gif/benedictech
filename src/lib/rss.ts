import Parser from "rss-parser";
import { articles } from "./seed";

export type RssItem = {
  title: string;
  link: string;
  source: string;
  pubDate: string;
  gambar?: string;
};

const FEEDS = [
  { name: "TechCrunch", url: "https://techcrunch.com/feed/" },
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml" },
  { name: "DailySocial", url: "https://dailysocial.id/feed/" },
  { name: "Ars Technica", url: "https://arstechnica.com/feed/" },
] as const;

/** Ambil URL gambar pertama dari item RSS: media:content /
 *  media:thumbnail, enclosure, atau <img> pertama di konten. */
function extractImage(item: Record<string, unknown>): string | undefined {
  const pick = (v: unknown): string | undefined => {
    if (typeof v === "string" && v.startsWith("http")) return v;
    if (Array.isArray(v)) {
      for (const el of v) {
        const u = pick(el);
        if (u) return u;
      }
      return undefined;
    }
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      const attrs = o.$ as Record<string, unknown> | undefined;
      if (
        attrs &&
        typeof attrs.url === "string" &&
        attrs.url.startsWith("http")
      )
        return attrs.url;
      if (typeof o.url === "string" && o.url.startsWith("http")) return o.url;
    }
    return undefined;
  };
  const fromHtml = (html: unknown): string | undefined => {
    if (typeof html !== "string") return undefined;
    const m = html.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
    return m ? m[1] : undefined;
  };
  return (
    pick(item.mediaContent) ??
    pick(item.mediaThumbnail) ??
    pick(item.enclosure) ??
    fromHtml(item["content:encoded"]) ??
    fromHtml(item.content) ??
    undefined
  );
}

/** Ambil berita terbaru dari RSS. Gagal/timeout di satu feed tidak
 *  menggagalkan yang lain; kalau semua gagal, kembalikan artikel seed
 *  sebagai fallback agar halaman depan tetap bisa dirender. */
export async function getRssItems(limit = 12): Promise<RssItem[]> {
  const parser = new Parser({
    customFields: {
      item: [
        ["media:content", "mediaContent"],
        ["media:thumbnail", "mediaThumbnail"],
      ],
    },
  });
  const settled = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const res = await fetch(feed.url, {
        next: { revalidate: 600 },
        signal: AbortSignal.timeout(8000),
        headers: { "User-Agent": "Benedictech/1.0 (+https://github.com/ibra14-gif/benedictech)" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} dari ${feed.name}`);
      const xml = await res.text();
      const parsed = await parser.parseString(xml);
      return parsed.items.slice(0, 4).map((item) => ({
        title: item.title ?? "(tanpa judul)",
        link: item.link ?? "#",
        source: feed.name,
        pubDate: item.pubDate ?? "",
        gambar: extractImage(item as unknown as Record<string, unknown>),
      }));
    }),
  );

  const items: RssItem[] = [];
  for (const result of settled) {
    if (result.status === "fulfilled") items.push(...result.value);
  }
  if (items.length === 0) {
    return articles.slice(0, limit).map((a) => ({
      title: a.judul,
      link: `/berita/${a.slug}`,
      source: `Benedictech · ${a.sumber}`,
      pubDate: a.tanggal,
      gambar: a.gambar,
    }));
  }
  return items.slice(0, limit);
}
