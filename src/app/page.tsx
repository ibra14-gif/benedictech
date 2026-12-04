import Link from "next/link";
import { articles } from "@/lib/seed";
import { getRssItems } from "@/lib/rss";
import { LeadCard, StandardCard } from "@/components/ArticleCard";
import EditorPicksBox from "@/components/EditorPicksBox";

function SectionHeading({
  id,
  title,
  note,
}: {
  id: string;
  title: string;
  note?: string;
}) {
  return (
    <div id={id} className="scroll-mt-6">
      <div className="rule-double" />
      <div className="flex items-baseline justify-between gap-4 py-3">
        <h2 className="font-headline text-[26px] font-black leading-none">
          {title}
        </h2>
        {note && (
          <span className="font-label text-[11px] uppercase tracking-[0.18em] text-meta">
            {note}
          </span>
        )}
      </div>
    </div>
  );
}

export default async function Home() {
  const lead = articles[0];
  const secondary = articles.slice(1, 4);
  const byCategory = (cats: string[]) =>
    articles.filter((a) => cats.includes(a.kategori));

  const rssItems = await getRssItems(12);

  return (
    <div className="pb-4">
      {/* Cerita utama + Pilihan Editor */}
      <section className="grid gap-8 py-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LeadCard article={lead} />
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {secondary.slice(0, 2).map((a) => (
              <StandardCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
        <div>
          <EditorPicksBox />
        </div>
      </section>

      {/* Berita sekunder */}
      <section className="grid gap-8 py-2 md:grid-cols-3">
        {secondary.slice(2).map((a) => (
          <StandardCard key={a.slug} article={a} />
        ))}
        {articles.slice(4, 6).map((a) => (
          <StandardCard key={a.slug} article={a} />
        ))}
      </section>

      {/* Seksi Startup */}
      <section className="pt-8">
        <SectionHeading id="startup" title="Startup" note="Indonesia & Dunia" />
        <div className="grid gap-8 py-2 md:grid-cols-3">
          {byCategory(["Startup"]).map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Seksi AI */}
      <section className="pt-8">
        <SectionHeading id="ai" title="Kecerdasan Buatan" note="AI" />
        <div className="grid gap-8 py-2 md:grid-cols-3">
          {byCategory(["AI"]).map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Seksi Pasar */}
      <section className="pt-8">
        <SectionHeading id="pasar" title="Pasar" note="Bisnis & Modal" />
        <div className="grid gap-8 py-2 md:grid-cols-3">
          {byCategory(["Bisnis"]).map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
          {byCategory(["Ekonomi Digital"])
            .slice(0, 1)
            .map((a) => (
              <StandardCard key={a.slug} article={a} />
            ))}
        </div>
      </section>

      {/* Seksi Keamanan */}
      <section className="pt-8">
        <SectionHeading id="keamanan" title="Keamanan" note="Siber & Data" />
        <div className="grid gap-8 py-2 md:grid-cols-3">
          {byCategory(["Keamanan"]).map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Seksi Indonesia */}
      <section className="pt-8">
        <SectionHeading id="indonesia" title="Indonesia" note="Ekonomi Digital" />
        <div className="grid gap-8 py-2 md:grid-cols-3">
          {byCategory(["Ekonomi Digital"]).map((a) => (
            <StandardCard key={a.slug} article={a} />
          ))}
          {articles
            .filter((a) =>
              [
                "bandung-startup-pitching-day-2026",
                "genari-startup-mahasiswa-undip-raih-penghargaan",
                "kemnaker-itb-dukung-startup-digital",
              ].includes(a.slug),
            )
            .map((a) => (
              <StandardCard key={a.slug} article={a} />
            ))}
        </div>
      </section>

      {/* Terbaru dari RSS */}
      <section className="pt-8">
        <SectionHeading
          id="rss"
          title="Terbaru dari RSS"
          note="TechCrunch · The Verge · DailySocial · Ars Technica"
        />
        <ul className="grid gap-x-8 md:grid-cols-2">
          {rssItems.map((item) => {
            const internal = item.link.startsWith("/");
            return (
              <li
                key={`${item.source}-${item.title}`}
                className="flex gap-4 border-t border-hairline py-3"
              >
                {item.gambar && (
                  <img
                    src={item.gambar}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="mt-1 h-[72px] w-[96px] shrink-0 object-cover"
                  />
                )}
                <div className="min-w-0">
                  <p className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-meta">
                    {item.source}
                    {item.pubDate ? ` · ${item.pubDate}` : ""}
                  </p>
                  {internal ? (
                    <Link
                      href={item.link}
                      className="mt-1 block font-headline text-[18px] font-bold leading-snug hover:underline"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-headline text-[18px] font-bold leading-snug hover:underline"
                    >
                      {item.title}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 font-label text-[11px] uppercase tracking-[0.14em] text-meta">
          Feed diperbarui otomatis setiap 10 menit · Tautan RSS membuka sumber
          asli
        </p>
      </section>
    </div>
  );
}
