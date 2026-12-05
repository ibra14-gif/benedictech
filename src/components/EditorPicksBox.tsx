import Link from "next/link";
import { editorPicks, EDITOR_PICKS_DATE } from "@/lib/editorPicks";
import {
  articleHref,
  localizedPick,
  translateLongDate,
  ui,
  type Lang,
} from "@/lib/i18n";

export default function EditorPicksBox({ lang = "id" }: { lang?: Lang }) {
  const t = ui[lang];
  return (
    <aside className="border border-hairline bg-cream p-5">
      <div className="rule-double" />
      <h2 className="mt-3 text-center font-headline text-[22px] font-black leading-tight">
        {t.editorPicksTitle[0]}
        <br />
        {t.editorPicksTitle[1]}
      </h2>
      <p className="mt-1 text-center font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        {translateLongDate(EDITOR_PICKS_DATE, lang)}
      </p>
      <ol className="mt-4">
        {editorPicks.map((pick) => {
          const local = localizedPick(pick, lang);
          return (
            <li
              key={pick.no}
              className="border-t border-hairline py-4 first:border-t-0 first:pt-1"
            >
              <div className="flex gap-3">
                <span className="font-headline text-[28px] font-black leading-none text-ink">
                  {pick.no}
                </span>
                <div>
                  <h3 className="font-headline text-[17px] font-bold leading-snug">
                    <Link
                      href={articleHref(lang, pick.slug)}
                      className="hover:underline"
                    >
                      {local.judul}
                    </Link>
                  </h3>
                  <p className="mt-1 font-body text-[15px] leading-[1.55] text-[#333333]">
                    {local.ringkasan}
                  </p>
                  <p className="mt-2 font-body text-[15px] leading-[1.55]">
                    <span className="font-semibold">{t.whyItMatters} </span>
                    <span className="italic">{local.kenapaPenting}</span>
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="rule-double" />
    </aside>
  );
}
