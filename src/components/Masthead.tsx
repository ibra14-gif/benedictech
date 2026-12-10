"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EDITOR_PICKS_DATE } from "@/lib/editorPicks";
import { homeHref, translateLongDate, ui, type Lang } from "@/lib/i18n";

const MARKET = [
  {
    label: "Bitcoin",
    value: { id: "~US$48.755", en: "~$48,755" },
    delta: { id: "▲ 2,6% Kamis 12:09 WIB · sempat 51.100 pasca-The Fed, bertahan di atas 48.168", en: "▲ 2.6% Thu 12:09 WIB · peaked at 51,100 after the Fed, holding above 48,168" },
  },
  {
    label: "Nasdaq",
    value: { id: "▲ 0,2%", en: "▲ 0.2%" },
    delta: { id: "ditutup 24.063 Rabu AS sesudah reli penutupan · Broadcom & Nvidia menguat after-hours", en: "closed at 24,063 Wed US after a closing rally · Broadcom & Nvidia firmer after-hours" },
  },
  {
    label: "IHSG",
    value: { id: "5.298,39", en: "5,298.39" },
    delta: { id: "▲ 0,68% Kamis 09:15 WIB · relief rally pasca-The Fed memutus enam sesi pelemahan", en: "▲ 0.68% Thu 09:15 WIB · post-Fed relief rally snapping a six-session slide" },
  },
  {
    label: "USD/IDR",
    value: { id: "Rp18.380", en: "Rp18,380" },
    delta: { id: "spot Kamis pagi · JISDOR Rabu Rp18.391 · cadev US$147,9 miliar", en: "spot Thu morning · Wed JISDOR Rp18,391 · reserves $147.9 billion" },
  },
  {
    label: "Emas",
    value: { id: "~US$3.820", en: "~$3,820" },
    delta: { id: "spot sesi Asia Kamis · puncak pasca-FOMC US$3.834,65, menanti CPI AS malam ini", en: "spot Thu Asia session · post-FOMC peak $3,834.65, awaiting US CPI tonight" },
  },
];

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
    <div ref={barRef} className="sticky top-0 z-40 border-b border-ink bg-paper/95 shadow-[0_1px_0_rgba(18,18,18,0.08)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1240px] items-center gap-4 px-4 md:px-6">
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

    <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">

      {/* Strip pasar */}
      <div
        id="pasar-strip"
        className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-2.5 font-label text-[12px]"
      >
        <span className="font-bold uppercase tracking-[0.18em]">
          {t.marketsToday}
        </span>
        <span className="uppercase tracking-[0.12em] text-meta">
          {t.marketsAsOf}
        </span>
        {MARKET.map((m) => (
          <span key={m.label} className="whitespace-nowrap">
            <span className="text-meta">{m.label} </span>
            <span className="font-semibold">{m.value[lang]}</span>
            {m.delta[lang] && (
              <span className="text-meta"> {m.delta[lang]}</span>
            )}
          </span>
        ))}
      </div>

      <div className="rule-double" />
    </div>
    </>
  );
}
