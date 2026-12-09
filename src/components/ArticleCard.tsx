import Link from "next/link";
import type { Article } from "@/lib/seed";
import {
  articleHref,
  localizedArticle,
  ui,
  type Lang,
} from "@/lib/i18n";

function Kicker({
  kategori,
  lang,
  terkini,
}: {
  kategori: string;
  lang: Lang;
  terkini?: boolean;
}) {
  return (
    <p
      className={`font-label text-[11px] font-bold uppercase tracking-[0.22em] ${
        terkini ? "text-accent" : "text-meta"
      }`}
    >
      {terkini ? `${ui[lang].latest} · ` : ""}
      {kategori}
    </p>
  );
}

function Meta({ article, lang }: { article: Article; lang: Lang }) {
  const local = localizedArticle(article, lang);
  return (
    <p className="mt-2 font-label text-[11px] uppercase tracking-[0.14em] text-meta">
      {article.sumber} · {local.tanggal}
    </p>
  );
}

function ArticleImage({
  article,
  lang,
  ratio,
}: {
  article: Article;
  lang: Lang;
  ratio: string;
}) {
  if (!article.gambar) return null;
  const local = localizedArticle(article, lang);
  return (
    <figure className="mt-3">
      <img
        src={article.gambar}
        alt={local.judul}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full object-cover object-top ${ratio}`}
      />
      {article.kreditGambar && (
        <figcaption className="mt-1 font-label text-[10px] uppercase tracking-[0.14em] text-meta">
          {ui[lang].photo}: {article.kreditGambar}
        </figcaption>
      )}
    </figure>
  );
}

export function LeadCard({
  article,
  lang = "id",
}: {
  article: Article;
  lang?: Lang;
}) {
  const local = localizedArticle(article, lang);
  return (
    <article>
      <Kicker kategori={local.kategori} lang={lang} terkini />
      <h2 className="mt-2 font-headline text-[34px] font-black leading-[1.12] md:text-[44px]">
        <Link href={articleHref(lang, article.slug)} className="hover:underline">
          {local.judul}
        </Link>
      </h2>
      <ArticleImage article={article} lang={lang} ratio="aspect-[16/9]" />
      <p className="mt-3 font-body text-[19px] leading-[1.6] text-[#333333]">
        {local.dek}
      </p>
      <p className="mt-3 font-label text-[12px] uppercase tracking-[0.14em] text-meta">
        {ui[lang].byline} · {local.tanggal} · {article.sumber}
      </p>
    </article>
  );
}

export function StandardCard({
  article,
  lang = "id",
}: {
  article: Article;
  lang?: Lang;
}) {
  const local = localizedArticle(article, lang);
  return (
    <article className="border-t border-hairline pt-4">
      <ArticleImage article={article} lang={lang} ratio="aspect-[16/10]" />
      <div className="mt-3">
        <Kicker kategori={local.kategori} lang={lang} />
      </div>
      <h3 className="mt-2 font-headline text-[24px] font-bold leading-[1.2]">
        <Link href={articleHref(lang, article.slug)} className="hover:underline">
          {local.judul}
        </Link>
      </h3>
      <p className="mt-2 font-body text-[16px] leading-[1.55] text-[#333333]">
        {local.dek}
      </p>
      <Meta article={article} lang={lang} />
    </article>
  );
}

export function CompactCard({
  article,
  lang = "id",
}: {
  article: Article;
  lang?: Lang;
}) {
  const local = localizedArticle(article, lang);
  return (
    <article className="border-t border-hairline pt-3">
      <h3 className="font-headline text-[19px] font-bold leading-[1.3]">
        <Link href={articleHref(lang, article.slug)} className="hover:underline">
          {local.judul}
        </Link>
      </h3>
      <Meta article={article} lang={lang} />
    </article>
  );
}
