import type { Article } from "./seed";
import type { EditorPick } from "./editorPicks";
import {
  articleTranslationsEn,
  editorPickTranslationsEn,
} from "./translations";

export type Lang = "id" | "en";

export const ui = {
  id: {
    tagline: "Berita Bisnis & Teknologi",
    edition: "Edisi Harian · No. 1",
    nav: {
      home: "Beranda",
      startup: "Startup",
      ai: "AI",
      markets: "Pasar",
      security: "Keamanan",
      indonesia: "Indonesia",
    },
    marketsToday: "Pasar Hari Ini",
    marketsAsOf: "Per 12 Des 2026",
    latest: "Terkini",
    byline: "Oleh Redaksi Benedictech",
    photo: "Foto",
    editorPicksTitle: ["Pilihan Editor", "Hari Ini"],
    whyItMatters: "Kenapa penting:",
    sections: {
      startupNote: "Indonesia & Dunia",
      aiTitle: "Kecerdasan Buatan",
      marketsTitle: "Pasar",
      marketsNote: "Bisnis & Modal",
      securityTitle: "Keamanan",
      securityNote: "Siber & Data",
      indonesiaNote: "Ekonomi Digital",
      rssTitle: "Terbaru dari RSS",
      rssNote:
        "Feed diperbarui otomatis setiap 10 menit · Tautan RSS membuka sumber asli",
    },
    source: "Sumber",
    summarizedFrom: "Artikel ini dirangkum dari",
    readOriginal: "Baca sumber asli →",
    related: "Artikel Terkait",
    backHome: "← Kembali ke Beranda",
    footer: {
      about:
        "Benedictech adalah proyek berita harian yang merangkum kabar terpenting dari dunia bisnis dan teknologi — ditulis setiap pagi, dibaca dengan tenang.",
      sourcesTitle: "Sumber Berita",
      sources:
        "Feed RSS: TechCrunch, The Verge, DailySocial, dan Ars Technica. Artikel pilihan redaksi merujuk pada sumber yang tercantum di setiap halaman berita.",
      aboutTitle: "Tentang",
      aboutText:
        "Dibangun dengan Next.js dan dirawat setiap hari. Kritik, saran, dan kiriman berita dapat disampaikan melalui repositori proyek di GitHub.",
      contactTitle: "Kontak",
      contactText:
        "Kritik, saran, dan kiriman berita dapat disampaikan langsung ke redaksi:",
      copyright: "© 2026 Benedictech · Berita Bisnis & Teknologi",
    },
  },
  en: {
    tagline: "Business & Technology News",
    edition: "Daily Edition · No. 1",
    nav: {
      home: "Home",
      startup: "Startups",
      ai: "AI",
      markets: "Markets",
      security: "Security",
      indonesia: "Indonesia",
    },
    marketsToday: "Markets Today",
    marketsAsOf: "As of Dec 12, 2026",
    latest: "Latest",
    byline: "By the Benedictech Newsroom",
    photo: "Photo",
    editorPicksTitle: ["Today's", "Editor's Picks"],
    whyItMatters: "Why it matters:",
    sections: {
      startupNote: "Indonesia & the World",
      aiTitle: "Artificial Intelligence",
      marketsTitle: "Markets",
      marketsNote: "Business & Capital",
      securityTitle: "Security",
      securityNote: "Cyber & Data",
      indonesiaNote: "Digital Economy",
      rssTitle: "Latest From RSS",
      rssNote:
        "Feed updates automatically every 10 minutes · RSS links open the original source",
    },
    source: "Source",
    summarizedFrom: "This article is summarized from",
    readOriginal: "Read the original source →",
    related: "Related Articles",
    backHome: "← Back to Home",
    footer: {
      about:
        "Benedictech is a daily news project summarizing the most important stories in business and technology — written every morning, read at leisure.",
      sourcesTitle: "News Sources",
      sources:
        "RSS feeds: TechCrunch, The Verge, DailySocial, and Ars Technica. Editor-selected articles cite the source listed on each article page.",
      aboutTitle: "About",
      aboutText:
        "Built with Next.js and maintained daily. Feedback, suggestions, and news tips can be sent through the project repository on GitHub.",
      contactTitle: "Contact",
      contactText:
        "Feedback, suggestions, and news tips can be sent directly to the newsroom:",
      copyright: "© 2026 Benedictech · Business & Technology News",
    },
  },
} as const;

export function homeHref(lang: Lang): string {
  return lang === "en" ? "/en" : "/";
}

export function articleHref(lang: Lang, slug: string): string {
  return lang === "en" ? `/en/berita/${slug}` : `/berita/${slug}`;
}

const CATEGORY_EN: Record<string, string> = {
  Teknologi: "Technology",
  Bisnis: "Business",
  Keamanan: "Security",
  "Ekonomi Digital": "Digital Economy",
  Startup: "Startups",
  AI: "AI",
};

export function translateCategory(kategori: string, lang: Lang): string {
  if (lang === "id") return kategori;
  return CATEGORY_EN[kategori] ?? kategori;
}

const MONTHS_ID_TO_EN: Record<string, string> = {
  Jan: "Jan",
  Feb: "Feb",
  Mar: "Mar",
  Apr: "Apr",
  Mei: "May",
  Jun: "Jun",
  Jul: "Jul",
  Agu: "Aug",
  Sep: "Sep",
  Okt: "Oct",
  Nov: "Nov",
  Des: "Dec",
};

// "5 Des 2026" -> "Dec 5, 2026"
export function translateTanggal(tanggal: string, lang: Lang): string {
  if (lang === "id") return tanggal;
  const m = tanggal.match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  if (!m) return tanggal;
  const month = MONTHS_ID_TO_EN[m[2]] ?? m[2];
  return `${month} ${Number(m[1])}, ${m[3]}`;
}

const DAYS_ID_TO_EN: Record<string, string> = {
  Senin: "Monday",
  Selasa: "Tuesday",
  Rabu: "Wednesday",
  Kamis: "Thursday",
  Jumat: "Friday",
  Sabtu: "Saturday",
  Minggu: "Sunday",
};

const MONTHS_LONG_ID_TO_EN: Record<string, string> = {
  Januari: "January",
  Februari: "February",
  Maret: "March",
  April: "April",
  Mei: "May",
  Juni: "June",
  Juli: "July",
  Agustus: "August",
  September: "September",
  Oktober: "October",
  November: "November",
  Desember: "December",
};

// "Sabtu, 5 Desember 2026" -> "Saturday, December 5, 2026"
export function translateLongDate(date: string, lang: Lang): string {
  if (lang === "id") return date;
  const m = date.match(/^(\S+),\s+(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  if (!m) return date;
  const day = DAYS_ID_TO_EN[m[1]] ?? m[1];
  const month = MONTHS_LONG_ID_TO_EN[m[3]] ?? m[3];
  return `${day}, ${month} ${Number(m[2])}, ${m[4]}`;
}

export type LocalizedArticle = {
  judul: string;
  dek: string;
  isi: string[];
  kategori: string;
  tanggal: string;
};

export function localizedArticle(article: Article, lang: Lang): LocalizedArticle {
  const base: LocalizedArticle = {
    judul: article.judul,
    dek: article.dek,
    isi: article.isi,
    kategori: translateCategory(article.kategori, lang),
    tanggal: translateTanggal(article.tanggal, lang),
  };
  if (lang === "id") return base;
  const t = articleTranslationsEn[article.slug];
  if (!t) return base;
  return { ...base, judul: t.judul, dek: t.dek, isi: t.isi };
}

export type LocalizedPick = {
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
};

export function localizedPick(pick: EditorPick, lang: Lang): LocalizedPick {
  const base: LocalizedPick = {
    judul: pick.judul,
    ringkasan: pick.ringkasan,
    kenapaPenting: pick.kenapaPenting,
  };
  if (lang === "id") return base;
  const t = editorPickTranslationsEn[pick.slug];
  if (!t) return base;
  return { judul: t.judul, ringkasan: t.ringkasan, kenapaPenting: t.kenapaPenting };
}
