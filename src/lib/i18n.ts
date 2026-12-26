import type { Article } from "./seed";
import type { EditorPick } from "./editorPicks";
import {
  articleTranslationsEn,
  editorPickTranslationsEn,
} from "./translations";

export type Lang = "id" | "en";

export const ui = {
  id: {
    tagline: "Kabar Pilihan, Tanpa Kebisingan",
    edition: "Edisi Harian · No. 1",
    nav: {
      home: "Beranda",
      startup: "Startup",
      ai: "AI",
      markets: "Pasar",
      security: "Keamanan",
      indonesia: "Indonesia",
      education: "Pendidikan",
    },
    marketsToday: "Pasar Hari Ini",
    marketsAsOf: "Per 26 Des 2026",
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
      educationTitle: "Pendidikan",
      educationNote: "Beasiswa & Kampus",
      rssTitle: "Terbaru dari RSS",
      rssNote:
        "Feed diperbarui otomatis setiap 10 menit · Tautan RSS membuka sumber asli",
    },
    source: "Sumber",
    summarizedFrom: "Artikel ini dirangkum dari",
    readOriginal: "Baca sumber asli",
    related: "Artikel Terkait",
    footer: {
      about:
        "Benedictech adalah media berita bisnis dan teknologi berbahasa Indonesia yang terbit setiap pagi, merangkum dan membedah kabar terpenting agar pembaca memulai hari dengan jernih.",
      rubrikTitle: "Rubrik",
      aboutTitle: "Tentang Benedictech",
      aboutText:
        "Benedictech menyajikan edisi harian seputar bisnis, teknologi, karier, dan regulasi yang berdampak bagi pembaca Indonesia. Setiap artikel ditulis dengan atribusi sumber yang jelas, dan arsip edisi dipertahankan sebagai catatan publik.",
      redaksiTitle: "Redaksi & Kebijakan",
      redaksiText:
        "Penanggung jawab redaksi: Redaksi Benedictech. Kesalahan fakta dikoreksi secara terbuka dengan catatan koreksi pada artikel terkait; artikel tidak dihapus diam-diam.",
      tentangLink: "Tentang Kami",
      koreksiLink: "Kebijakan Koreksi",
      privasiLink: "Kebijakan Privasi",
      sourcesTitle: "Sumber Berita",
      sources:
        "Feed RSS: TechCrunch, The Verge, DailySocial, dan Ars Technica. Artikel pilihan redaksi merujuk pada sumber yang tercantum di setiap halaman berita.",
      contactTitle: "Kontak Redaksi",
      contactText:
        "Kritik, saran, hak jawab, dan kiriman berita dapat disampaikan langsung kepada Redaksi Benedictech:",
      copyright: "© 2026 Benedictech · Kabar Pilihan, Tanpa Kebisingan",
    },
  },
  en: {
    tagline: "Selected News, Without Noise",
    edition: "Daily Edition · No. 1",
    nav: {
      home: "Home",
      startup: "Startups",
      ai: "AI",
      markets: "Markets",
      security: "Security",
      indonesia: "Indonesia",
      education: "Education",
    },
    marketsToday: "Markets Today",
    marketsAsOf: "As of Dec 26, 2026",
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
      educationTitle: "Education",
      educationNote: "Scholarships & Campus",
      rssTitle: "Latest From RSS",
      rssNote:
        "Feed updates automatically every 10 minutes · RSS links open the original source",
    },
    source: "Source",
    summarizedFrom: "This article is summarized from",
    readOriginal: "Read the original source",
    related: "Related Articles",
    footer: {
      about:
        "Benedictech is an Indonesian-language business and technology news outlet published every morning, summarizing and examining the stories that matter so readers start the day informed.",
      rubrikTitle: "Sections",
      aboutTitle: "About Benedictech",
      aboutText:
        "Benedictech publishes a daily edition on business, technology, careers, and regulation that affects Indonesian readers. Every article carries clear source attribution, and the edition archive is kept as a public record.",
      redaksiTitle: "Newsroom & Policies",
      redaksiText:
        "Editorial responsibility: the Benedictech Newsroom. Factual errors are corrected openly with a correction note on the article concerned; articles are never quietly deleted.",
      tentangLink: "About Us",
      koreksiLink: "Corrections Policy",
      privasiLink: "Privacy Policy",
      sourcesTitle: "News Sources",
      sources:
        "RSS feeds: TechCrunch, The Verge, DailySocial, and Ars Technica. Editor-selected articles cite the source listed on each article page.",
      contactTitle: "Contact the Newsroom",
      contactText:
        "Feedback, right of reply, and news tips may be sent directly to the Benedictech Newsroom:",
      copyright: "© 2026 Benedictech · Selected News, Without Noise",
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
  Pendidikan: "Education",
  Karir: "Careers",
  Regulasi: "Regulation",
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
