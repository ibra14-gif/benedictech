import Link from "next/link";
import type { Article } from "@/lib/seed";

function Kicker({ kategori, terkini }: { kategori: string; terkini?: boolean }) {
  return (
    <p
      className={`font-label text-[11px] font-bold uppercase tracking-[0.22em] ${
        terkini ? "text-accent" : "text-meta"
      }`}
    >
      {terkini ? "Terkini · " : ""}
      {kategori}
    </p>
  );
}

function Meta({ article }: { article: Article }) {
  return (
    <p className="mt-2 font-label text-[11px] uppercase tracking-[0.14em] text-meta">
      {article.sumber} · {article.tanggal}
    </p>
  );
}

function ArticleImage({
  article,
  ratio,
}: {
  article: Article;
  ratio: string;
}) {
  if (!article.gambar) return null;
  return (
    <figure className="mt-3">
      <img
        src={article.gambar}
        alt={article.judul}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full object-cover ${ratio}`}
      />
      {article.kreditGambar && (
        <figcaption className="mt-1 font-label text-[10px] uppercase tracking-[0.14em] text-meta">
          Foto: {article.kreditGambar}
        </figcaption>
      )}
    </figure>
  );
}

export function LeadCard({ article }: { article: Article }) {
  return (
    <article>
      <Kicker kategori={article.kategori} terkini />
      <h2 className="mt-2 font-headline text-[34px] font-black leading-[1.12] md:text-[44px]">
        <Link href={`/berita/${article.slug}`} className="hover:underline">
          {article.judul}
        </Link>
      </h2>
      <ArticleImage article={article} ratio="aspect-[16/9]" />
      <p className="mt-3 font-body text-[19px] leading-[1.6] text-[#333333]">
        {article.dek}
      </p>
      <p className="mt-3 font-label text-[12px] uppercase tracking-[0.14em] text-meta">
        Oleh Redaksi Benedictech · {article.tanggal} · {article.sumber}
      </p>
    </article>
  );
}

export function StandardCard({ article }: { article: Article }) {
  return (
    <article className="border-t border-hairline pt-4">
      <ArticleImage article={article} ratio="aspect-[16/10]" />
      <div className="mt-3">
        <Kicker kategori={article.kategori} />
      </div>
      <h3 className="mt-2 font-headline text-[24px] font-bold leading-[1.2]">
        <Link href={`/berita/${article.slug}`} className="hover:underline">
          {article.judul}
        </Link>
      </h3>
      <p className="mt-2 font-body text-[16px] leading-[1.55] text-[#333333]">
        {article.dek}
      </p>
      <Meta article={article} />
    </article>
  );
}

export function CompactCard({ article }: { article: Article }) {
  return (
    <article className="border-t border-hairline pt-3">
      <h3 className="font-headline text-[19px] font-bold leading-[1.3]">
        <Link href={`/berita/${article.slug}`} className="hover:underline">
          {article.judul}
        </Link>
      </h3>
      <Meta article={article} />
    </article>
  );
}
