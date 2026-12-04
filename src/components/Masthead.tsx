import Link from "next/link";

const NAV = [
  { label: "Beranda", href: "/" },
  { label: "Startup", href: "/#startup" },
  { label: "AI", href: "/#ai" },
  { label: "Pasar", href: "/#pasar" },
  { label: "Keamanan", href: "/#keamanan" },
  { label: "Indonesia", href: "/#indonesia" },
];

const MARKET = [
  { label: "Bitcoin", value: "~US$53.000", delta: "▼ 12% dari US$59.581" },
  { label: "Nasdaq futures", value: "−1,9%", delta: "" },
  { label: "Palo Alto", value: "+8%", delta: "" },
  { label: "CrowdStrike", value: "+7%", delta: "" },
  { label: "Cloudflare", value: "+8%", delta: "" },
];

export default function Masthead() {
  return (
    <header className="mx-auto w-full max-w-[1240px] px-4 pt-4 md:px-6">
      {/* Baris tanggal */}
      <div className="flex items-baseline justify-between border-b border-hairline pb-2 font-label text-[11px] uppercase tracking-[0.18em] text-meta">
        <span>Jumat, 4 Desember 2026</span>
        <span className="hidden md:inline">Edisi Harian · No. 1</span>
        <span>Jakarta, Indonesia</span>
      </div>

      {/* Nama koran */}
      <div className="pt-3 text-center">
        <Link href="/" className="inline-block">
          <span className="font-blackletter text-[64px] leading-none md:text-[96px]">
            Benedictech
          </span>
        </Link>
        <p className="mt-1 font-label text-[12px] uppercase tracking-[0.35em] text-ink md:text-[13px]">
          Berita Bisnis &amp; Teknologi
        </p>
      </div>

      <div className="rule-double mt-4" />

      {/* Navigasi */}
      <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-3 md:gap-x-10">
        {NAV.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="font-label text-[12px] font-semibold uppercase tracking-[0.18em] text-ink hover:underline"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="rule-single" />

      {/* Strip pasar */}
      <div
        id="pasar-strip"
        className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-2.5 font-label text-[12px]"
      >
        <span className="font-bold uppercase tracking-[0.18em]">
          Pasar Hari Ini
        </span>
        <span className="uppercase tracking-[0.12em] text-meta">
          Per 4 Des 2026
        </span>
        {MARKET.map((m) => (
          <span key={m.label} className="whitespace-nowrap">
            <span className="text-meta">{m.label} </span>
            <span className="font-semibold">{m.value}</span>
            {m.delta && <span className="text-meta"> {m.delta}</span>}
          </span>
        ))}
      </div>

      <div className="rule-double" />
    </header>
  );
}
