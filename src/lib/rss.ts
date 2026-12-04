import Parser from "rss-parser";
import { articles } from "./seed";

export type RssItem = {
  title: string;
  link: string;
  source: string;
  pubDate: string;
};

const FEEDS = [
  { name: "TechCrunch", url: "https://techcrunch.com/feed/" },
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml" },
  { name: "DailySocial", url: "https://dailysocial.id/feed/" },
  { name: "Ars Technica", url: "https://arstechnica.com/feed/" },
] as const;

/** Ambil berita terbaru dari RSS. Gagal/timeout di satu feed tidak
 *  menggagalkan yang lain; kalau semua gagal, kembalikan artikel seed
 *  sebagai fallback agar halaman depan tetap bisa dirender. */
export async function getRssItems(limit = 12): Promise<RssItem[]> {
  const parser = new Parser();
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
    }));
  }
  return items.slice(0, limit);
}
