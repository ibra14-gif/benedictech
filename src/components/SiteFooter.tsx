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
    { label: t.nav.education, href: sectionHref("pendidikan") },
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
              <a
                href="mailto:ibrahim14102914@gmail.com"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
                ibrahim14102914@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/6281230943395"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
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
