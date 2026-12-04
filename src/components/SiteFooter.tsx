export default function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-8 md:px-6">
      <div className="rule-double" />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-blackletter text-[28px] leading-none">Benedictech</p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            Benedictech adalah proyek berita harian yang merangkum kabar
            terpenting dari dunia bisnis dan teknologi — ditulis setiap pagi,
            dibaca dengan tenang.
          </p>
        </div>
        <div>
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em]">
            Sumber Berita
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            Feed RSS: TechCrunch, The Verge, DailySocial, dan Ars Technica.
            Artikel pilihan redaksi merujuk pada sumber yang tercantum di
            setiap halaman berita.
          </p>
        </div>
        <div>
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em]">
            Tentang
          </p>
          <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#333333]">
            Dibangun dengan Next.js dan dirawat setiap hari. Kritik, saran,
            dan kiriman berita dapat disampaikan melalui repositori proyek di
            GitHub.
          </p>
        </div>
      </div>
      <p className="mt-8 border-t border-hairline pt-4 text-center font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        © 2026 Benedictech · Berita Bisnis &amp; Teknologi
      </p>
    </footer>
  );
}
