import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle, getRelated } from "@/lib/seed";
import { StandardCard } from "@/components/ArticleCard";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Benedictech" };
  return {
    title: `${article.judul} — Benedictech`,
    description: article.dek,
    openGraph: article.gambar
      ? { title: article.judul, description: article.dek, images: [article.gambar] }
      : undefined,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelated(article, 3);

  return (
    <article className="mx-auto max-w-[760px] pb-4 pt-8">
      <p className="text-center font-label text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
        {article.kategori}
      </p>
      <h1 className="mt-3 text-center font-headline text-[34px] font-black leading-[1.15] md:text-[44px]">
        {article.judul}
      </h1>
      <p className="mt-4 text-center font-body text-[19px] italic leading-[1.6] text-[#333333]">
        {article.dek}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-y border-hairline py-3 font-label text-[11px] uppercase tracking-[0.16em] text-meta">
        <span>Oleh Redaksi Benedictech</span>
        <span aria-hidden="true">·</span>
        <span>{article.tanggal}</span>
        <span aria-hidden="true">·</span>
        <span>Sumber: {article.sumber}</span>
      </div>

      {article.gambar && (
        <figure className="mt-8">
          <img
            src={article.gambar}
            alt={article.judul}
            referrerPolicy="no-referrer"
            className="w-full object-cover"
          />
          {article.kreditGambar && (
            <figcaption className="mt-2 text-center font-label text-[11px] uppercase tracking-[0.14em] text-meta">
              Foto: {article.kreditGambar}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-8">
        {article.isi.map((para, i) => (
          <p
            key={i}
            className={`mb-5 font-body text-[18px] leading-[1.65] md:text-[19px] ${
              i === 0 ? "dropcap" : ""
            }`}
          >
            {para}
          </p>
        ))}
      </div>

      {article.urlSumber && (
        <div className="mt-8 border border-hairline bg-cream p-5 text-center">
          <p className="font-label text-[11px] uppercase tracking-[0.18em] text-meta">
            Artikel ini dirangkum dari
          </p>
          <p className="mt-1 font-body text-[16px]">{article.sumber}</p>
          <a
            href={article.urlSumber}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block border border-ink px-5 py-2 font-label text-[12px] font-bold uppercase tracking-[0.18em] hover:bg-ink hover:text-paper"
          >
            Baca sumber asli →
          </a>
        </div>
      )}

      <section className="mt-12">
        <div className="rule-double" />
        <h2 className="py-3 font-headline text-[24px] font-black">
          Artikel Terkait
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {related.map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/"
            className="font-label text-[12px] font-bold uppercase tracking-[0.18em] hover:underline"
          >
            ← Kembali ke Beranda
          </Link>
        </p>
      </section>
    </article>
  );
}
