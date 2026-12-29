"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EDITOR_PICKS_DATE } from "@/lib/editorPicks";
import { homeHref, translateLongDate, ui, type Lang } from "@/lib/i18n";

// Strip pasar gaya Market Snapshot: nama tebal, nilai, perubahan berwarna,
// catatan basis singkat. direction menentukan warna perubahan:
// "up" hijau, "down" merah, "flat" netral.
const MARKET = [
  {
    label: { id: "Bitcoin", en: "Bitcoin" },
    value: { id: "~US$48.118", en: "~$48,118" },
    change: { id: "▼ 1,43%", en: "▼ 1.43%" },
    direction: "down",
    note: { id: "Rabu pagi", en: "Wednesday morning" },
  },
  {
    label: { id: "Nasdaq", en: "Nasdaq" },
    value: { id: "", en: "" },
    change: { id: "▼ 0,61%", en: "▼ 0.61%" },
    direction: "down",
    note: { id: "penutupan Selasa", en: "Tuesday close" },
  },
  {
    label: { id: "IHSG", en: "IHSG" },
    value: { id: "5.120,60", en: "5,120.60" },
    change: { id: "▼ 1,03%", en: "▼ 1.03%" },
    direction: "down",
    note: { id: "penutupan Selasa", en: "Tuesday close" },
  },
  {
    label: { id: "USD/IDR", en: "USD/IDR" },
    value: { id: "Rp18.464", en: "Rp18,464" },
    change: { id: "▲ 0,04%", en: "▲ 0.04%" },
    direction: "up",
    note: { id: "spot penutupan Selasa", en: "Tuesday spot close" },
  },
  {
    label: { id: "Emas", en: "Gold" },
    value: { id: "~US$3.543", en: "~$3,543" },
    change: { id: "▼ 1,43%", en: "▼ 1.43%" },
    direction: "down",
    note: { id: "spot penutupan Selasa", en: "Tuesday spot close" },
  },
] as const;

const CHANGE_COLOR: Record<string, string> = {
  up: "text-[#1a7f37]",
  down: "text-accent",
  flat: "text-meta",
};

function langFromPathname(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

function counterpartHref(pathname: string, target: Lang): string {
  const current = langFromPathname(pathname);
  if (current === target) return pathname;
  if (target === "en") return pathname === "/" ? "/en" : `/en${pathname}`;
  const stripped = pathname.replace(/^\/en/, "");
  return stripped === "" ? "/" : stripped;
}

// Perpindahan bahasa mempertahankan posisi baca: sebelum navigasi, simpan
// jangkar berupa indeks blok teks pertama yang terlihat di <main> beserta
// jaraknya dari atas layar, plus proporsi scroll sebagai cadangan. Sesudah
// halaman bahasa tujuan termuat, posisi dipulihkan ke blok yang sama.
// Panjang teks ID dan EN berbeda, jadi jangkar blok lebih tepat daripada
// piksel persis. Pemulihan hanya berlaku untuk klik toggle bahasa;
// navigasi tautan lain tetap mulai dari atas seperti biasa.
const LANG_SCROLL_KEY = "benedictech-lang-scroll";

type LangScrollAnchor = {
  href: string;
  index: number;
  offset: number;
  ratio: number;
};

function contentBlocks(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(
      "main h1, main h2, main h3, main p, main li, main blockquote",
    ),
  ).filter((el) => el.offsetHeight > 0);
}

function saveLangScroll(href: string) {
  try {
    const blocks = contentBlocks();
    let index = -1;
    let offset = 0;
    for (let i = 0; i < blocks.length; i++) {
      const rect = blocks[i].getBoundingClientRect();
      if (rect.bottom > 80) {
        index = i;
        offset = rect.top;
        break;
      }
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const anchor: LangScrollAnchor = {
      href,
      index,
      offset,
      ratio: max > 0 ? window.scrollY / max : 0,
    };
    sessionStorage.setItem(LANG_SCROLL_KEY, JSON.stringify(anchor));
  } catch {
    // sessionStorage tidak tersedia; navigasi berjalan seperti biasa.
  }
}

function restoreLangScroll(pathname: string) {
  let anchor: LangScrollAnchor | null = null;
  try {
    const raw = sessionStorage.getItem(LANG_SCROLL_KEY);
    if (!raw) return;
    sessionStorage.removeItem(LANG_SCROLL_KEY);
    anchor = JSON.parse(raw) as LangScrollAnchor;
  } catch {
    return;
  }
  if (!anchor || anchor.href !== pathname) return;

  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchmove", cancel, { passive: true, once: true });

  const apply = () => {
    if (cancelled || !anchor) return;
    const blocks = contentBlocks();
    if (anchor.index >= 0 && blocks[anchor.index]) {
      const delta = blocks[anchor.index].getBoundingClientRect().top - anchor.offset;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    } else {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) window.scrollTo(0, anchor.ratio * max);
    }
  };

  // Beberapa percobaan untuk mengimbangi gambar/font yang termuat belakangan
  // dan menggeser tata letak; berhenti begitu pembaca menggeser sendiri.
  requestAnimationFrame(() => requestAnimationFrame(apply));
  window.setTimeout(apply, 200);
  window.setTimeout(apply, 600);
}

export default function Masthead() {
  const pathname = usePathname() ?? "/";
  const lang = langFromPathname(pathname);
  const t = ui[lang];
  const home = homeHref(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Pulihkan posisi baca sesudah perpindahan bahasa (bila ada jangkar).
  useEffect(() => {
    restoreLangScroll(pathname);
  }, [pathname]);

  // Menu di tengah saat tampilan awal; bergeser ke kiri begitu bar sticky menempel.
  const barRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const el = barRef.current;
      if (el) setStuck(el.getBoundingClientRect().top <= 0 && window.scrollY > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sectionHref = (id: string) =>
    lang === "en" ? `/en#${id}` : `/#${id}`;
  const nav = [
    { label: t.nav.home, href: home },
    { label: t.nav.startup, href: sectionHref("startup") },
    { label: t.nav.ai, href: sectionHref("ai") },
    { label: t.nav.markets, href: sectionHref("pasar") },
    { label: t.nav.security, href: sectionHref("keamanan") },
    { label: t.nav.indonesia, href: sectionHref("indonesia") },
    { label: t.nav.education, href: sectionHref("pendidikan") },
  ];

  const langToggle = (
    <span
      className="flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.18em] text-meta"
      aria-label={lang === "en" ? "Language" : "Bahasa"}
    >
      <Link
        href={counterpartHref(pathname, "id")}
        scroll={false}
        onClick={() => {
          if (lang !== "id") saveLangScroll(counterpartHref(pathname, "id"));
        }}
        aria-current={lang === "id" ? "true" : undefined}
        className={
          lang === "id"
            ? "font-bold text-ink underline underline-offset-4"
            : "hover:text-ink hover:underline hover:underline-offset-4"
        }
      >
        ID
      </Link>
      <span aria-hidden="true">|</span>
      <Link
        href={counterpartHref(pathname, "en")}
        scroll={false}
        onClick={() => {
          if (lang !== "en") saveLangScroll(counterpartHref(pathname, "en"));
        }}
        aria-current={lang === "en" ? "true" : undefined}
        className={
          lang === "en"
            ? "font-bold text-ink underline underline-offset-4"
            : "hover:text-ink hover:underline hover:underline-offset-4"
        }
      >
        EN
      </Link>
    </span>
  );

  return (
    <>
    <header className="mx-auto w-full max-w-[1240px] px-4 pt-4 md:px-6">
      {/* Baris tanggal + toggle bahasa */}
      <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2 font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        <span>{translateLongDate(EDITOR_PICKS_DATE, lang)}</span>
        <span className="hidden md:inline">{t.edition}</span>
        <span className="hidden lg:inline">Jakarta, Indonesia</span>
      </div>

      {/* Nama koran */}
      <div className="pt-3 text-center">
        <Link href={home} className="inline-block">
          <span className="font-blackletter text-[64px] leading-none md:text-[96px]">
            Benedictech
          </span>
        </Link>
        <p className="mt-1 font-label text-[12px] uppercase tracking-[0.35em] text-ink md:text-[13px]">
          {t.tagline}
        </p>
      </div>

      <div className="rule-double mt-4" />
    </header>

    {/* Navigasi sticky: menu topik + toggle bahasa tetap terlihat saat scroll */}
    <div ref={barRef} className="sticky top-0 z-40 bg-paper/95 backdrop-blur">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">
      <div className="flex items-center gap-4 border-b border-ink shadow-[0_1px_0_rgba(18,18,18,0.08)]">
        <nav
          className={`flex flex-1 flex-wrap items-center gap-x-6 gap-y-1 py-3 transition-all duration-300 md:gap-x-10 ${
            stuck ? "justify-start" : "justify-center"
          }`}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-[12px] font-semibold uppercase tracking-[0.18em] text-ink hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="shrink-0">{langToggle}</div>
      </div>
      </div>
    </div>

    <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">

      {/* Strip pasar gaya Market Snapshot */}
      <div
        id="pasar-strip"
        className="flex flex-wrap items-baseline gap-x-10 gap-y-1.5 border-b border-hairline py-2.5 font-label text-[13px]"
      >
        <span className="shrink-0 whitespace-nowrap">
          <span className="font-bold">{t.marketsToday}</span>{" "}
          <span className="text-meta">{t.marketsAsOf}</span>
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        {MARKET.map((m) => (
          <span key={m.label.id} className="whitespace-nowrap">
            <span className="font-bold">{m.label[lang]}</span>
            {m.value[lang] && <span> {m.value[lang]}</span>}
            {m.change[lang] && (
              <span className={`font-semibold ${CHANGE_COLOR[m.direction]}`}>
                {" "}
                {m.change[lang]}
              </span>
            )}
            {m.note[lang] && (
              <span className="text-[11px] text-meta"> {m.note[lang]}</span>
            )}
          </span>
        ))}
        </div>
      </div>
    </div>
    </>
  );
}
