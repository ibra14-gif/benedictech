"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeHref, ui, type Lang } from "@/lib/i18n";

const headingClass =
  "font-label text-[11px] font-bold uppercase tracking-[0.22em]";
const bodyClass = "mt-3 font-body text-[15px] leading-[1.6] text-[#333333]";
const linkClass =
  "font-body text-[15px] leading-[1.6] text-[#333333] underline-offset-4 hover:text-accent hover:underline";

export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const lang: Lang =
    pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
  const t = ui[lang];
  const f = t.footer;
  const home = homeHref(lang);
  const prefix = lang === "en" ? "/en" : "";
  const sectionHref = (id: string) => `${prefix}/#${id}`;

  const rubrik = [
    { label: t.nav.home, href: home },
    { label: t.nav.startup, href: sectionHref("startup") },
    { label: t.nav.ai, href: sectionHref("ai") },
    { label: t.nav.markets, href: sectionHref("pasar") },
    { label: t.nav.security, href: sectionHref("keamanan") },
    { label: t.nav.indonesia, href: sectionHref("indonesia") },
  ];

  const kebijakan = [
    { label: f.tentangLink, href: `${prefix}/tentang` },
    { label: f.koreksiLink, href: `${prefix}/kebijakan-koreksi` },
    { label: f.privasiLink, href: `${prefix}/privasi` },
  ];

  return (
    <footer className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-8 md:px-6">
      <div className="rule-double" />
      <div className="mt-6 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-blackletter text-[28px] leading-none">Benedictech</p>
          <p className={bodyClass}>{f.about}</p>
          <p className={`mt-5 ${headingClass}`}>{f.aboutTitle}</p>
          <p className={bodyClass}>{f.aboutText}</p>
        </div>

        <nav className="md:col-span-2" aria-label={f.rubrikTitle}>
          <p className={headingClass}>{f.rubrikTitle}</p>
          <ul className="mt-3 space-y-1.5">
            {rubrik.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className={headingClass}>{f.redaksiTitle}</p>
          <p className={bodyClass}>{f.redaksiText}</p>
          <ul className="mt-3 space-y-1.5">
            {kebijakan.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className={headingClass}>{f.sourcesTitle}</p>
          <p className={bodyClass}>{f.sources}</p>
          <p className={`mt-5 ${headingClass}`}>{f.contactTitle}</p>
          <p className={bodyClass}>{f.contactText}</p>
          <ul className="mt-3 space-y-1.5">
            <li>
              <a href="mailto:ibrahim14102914@gmail.com" className={linkClass}>
                ibrahim14102914@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/6281230943395"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp Redaksi
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 border-t border-hairline pt-4 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.18em] text-meta">
          {f.copyright}
        </p>
        <p className="flex flex-wrap items-center justify-center gap-x-3 font-label text-[11px] uppercase tracking-[0.18em] text-meta">
          {kebijakan.map((item, i) => (
            <span key={item.href} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link
                href={item.href}
                className="underline-offset-4 hover:text-accent hover:underline"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
