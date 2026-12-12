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
    value: { id: "~US$46.859", en: "~$46,859" },
    change: { id: "▼ 0,7%", en: "▼ 0.7%" },
    direction: "down",
    note: { id: "Sabtu pagi", en: "Sat morning" },
  },
  {
    label: { id: "Nasdaq", en: "Nasdaq" },
    value: { id: "", en: "" },
    change: { id: "▲ 1,1%", en: "▲ 1.1%" },
    direction: "up",
    note: { id: "penutupan Jumat", en: "Friday close" },
  },
  {
    label: { id: "IHSG", en: "IHSG" },
    value: { id: "5.194,49", en: "5,194.49" },
    change: { id: "▼ 2,22%", en: "▼ 2.22%" },
    direction: "down",
    note: { id: "penutupan Jumat", en: "Friday close" },
  },
  {
    label: { id: "USD/IDR", en: "USD/IDR" },
    value: { id: "Rp18.408", en: "Rp18,408" },
    change: { id: "", en: "" },
    direction: "flat",
    note: { id: "spot penutupan Jumat", en: "Friday closing spot" },
  },
  {
    label: { id: "Emas", en: "Gold" },
    value: { id: "~US$3.745", en: "~$3,745" },
    change: { id: "datar", en: "flat" },
    direction: "flat",
    note: { id: "penutupan Jumat", en: "Friday close" },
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

export default function Masthead() {
  const pathname = usePathname() ?? "/";
  const lang = langFromPathname(pathname);
  const t = ui[lang];
  const home = homeHref(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
  ];

  const langToggle = (
    <span
      className="flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.18em] text-meta"
      aria-label={lang === "en" ? "Language" : "Bahasa"}
    >
      <Link
        href={counterpartHref(pathname, "id")}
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
        className="flex flex-wrap items-baseline gap-x-8 gap-y-1.5 border-b border-hairline py-2.5 font-label text-[13px]"
      >
        <span className="whitespace-nowrap">
          <span className="font-bold">{t.marketsToday}</span>{" "}
          <span className="text-meta">{t.marketsAsOf}</span>
        </span>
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
    </>
  );
}
