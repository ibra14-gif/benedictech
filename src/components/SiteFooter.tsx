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
          <div className="mt-3 flex items-center gap-3">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ibrahim14102914@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              title="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-[#333333] transition-colors hover:bg-[#111111] hover:text-white"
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
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a
              href="https://wa.me/6281230943395"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-[#333333] transition-colors hover:bg-[#111111] hover:text-white"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <p className="mt-8 border-t border-hairline pt-4 text-center font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        {t.copyright}
      </p>
    </footer>
  );
}
