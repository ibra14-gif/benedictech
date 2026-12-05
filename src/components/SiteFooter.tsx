"use client";

import { usePathname } from "next/navigation";
import { ui, type Lang } from "@/lib/i18n";

export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const lang: Lang =
    pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
  const t = ui[lang].footer;

  return (
    <footer className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-8 md:px-6">
      <div className="rule-double" />
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        <div>
          <p className="font-blackletter text-[28px] leading-none">Benedictech</p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            {t.about}
          </p>
        </div>
        <div>
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em]">
            {t.sourcesTitle}
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            {t.sources}
          </p>
        </div>
        <div>
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em]">
            {t.aboutTitle}
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            {t.aboutText}
          </p>
        </div>
        <div>
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em]">
            {t.contactTitle}
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            {t.contactText}
          </p>
          <p className="mt-2 font-body text-[15px] leading-[1.6]">
            <a
              href="mailto:ibrahim14102914@gmail.com"
              className="underline decoration-hairline underline-offset-4 hover:decoration-current"
            >
              ibrahim14102914@gmail.com
            </a>
          </p>
          <p className="mt-1 font-body text-[15px] leading-[1.6]">
            <a
              href="https://wa.me/621230943395"
              className="underline decoration-hairline underline-offset-4 hover:decoration-current"
            >
              +621230943395
            </a>
          </p>
        </div>
      </div>
      <p className="mt-8 border-t border-hairline pt-4 text-center font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        {t.copyright}
      </p>
    </footer>
  );
}
