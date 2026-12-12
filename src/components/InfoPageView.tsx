import Link from "next/link";
import { homeHref, ui, type Lang } from "@/lib/i18n";

export type InfoPageKey = "tentang" | "koreksi" | "privasi";

type Section = { heading: string; paragraphs: string[] };
type PageContent = { kicker: string; title: string; intro: string; sections: Section[] };

const CONTENT: Record<Lang, Record<InfoPageKey, PageContent>> = {
  id: {
    tentang: {
      kicker: "Redaksi",
      title: "Tentang Benedictech",
      intro:
        "Benedictech adalah media berita bisnis dan teknologi berbahasa Indonesia yang terbit setiap pagi.",
      sections: [
        {
          heading: "Apa yang kami terbitkan",
          paragraphs: [
            "Setiap pagi Benedictech menyajikan edisi harian yang merangkum dan membedah kabar terpenting seputar bisnis, teknologi, karier, dan regulasi yang berdampak bagi pembaca Indonesia. Edisi disusun ringkas agar dapat dibaca tuntas sebelum hari kerja dimulai, dilengkapi strip pasar dan pilihan editor hari itu.",
            "Rubrik kami meliputi Startup, Kecerdasan Buatan, Pasar, Keamanan, dan Indonesia — ekonomi digital dan kebijakan yang membentuknya.",
          ],
        },
        {
          heading: "Cara kami bekerja",
          paragraphs: [
            "Artikel pilihan redaksi ditulis berdasarkan sumber yang tercantum jelas pada setiap halaman berita, dan tautan menuju sumber asli selalu disediakan. Arus berita terbaru dari kantor berita dan media teknologi mitra ditampilkan melalui feed RSS dengan atribusi penuh kepada penerbit aslinya.",
            "Arsip edisi Benedictech dipertahankan sebagai catatan publik. Kesalahan yang ditemukan setelah terbit dikoreksi secara terbuka sesuai Kebijakan Koreksi kami, bukan dengan menghapus artikel diam-diam.",
          ],
        },
        {
          heading: "Redaksi dan kontak",
          paragraphs: [
            "Penanggung jawab redaksi: Redaksi Benedictech. Kritik, saran, hak jawab, dan kiriman berita dapat disampaikan langsung kepada redaksi melalui email atau WhatsApp berikut:",
          ],
        },
      ],
    },
    koreksi: {
      kicker: "Kebijakan Redaksi",
      title: "Kebijakan Koreksi",
      intro:
        "Kepercayaan pembaca dibangun dari ketepatan — dan dari keberanian mengakui kesalahan secara terbuka.",
      sections: [
        {
          heading: "Prinsip arsip permanen",
          paragraphs: [
            "Artikel yang telah terbit adalah bagian dari arsip publik Benedictech. Kami tidak menghapus atau mengubah isi artikel secara diam-diam setelah penerbitan.",
          ],
        },
        {
          heading: "Bagaimana koreksi dilakukan",
          paragraphs: [
            "Apabila ditemukan kesalahan fakta — angka, nama, tanggal, atribusi, atau konteks yang menyesatkan — redaksi memperbarui artikel dan menambahkan catatan koreksi yang terlihat jelas, menyebutkan apa yang diubah dan kapan perubahan dilakukan.",
            "Kesalahan tipografi ringan yang tidak mengubah makna dapat diperbaiki tanpa catatan. Perubahan judul atau dek yang mengubah makna diperlakukan sebagai koreksi dan dicatat.",
          ],
        },
        {
          heading: "Hak jawab dan laporan kesalahan",
          paragraphs: [
            "Pihak yang merasa dirugikan oleh pemberitaan berhak menyampaikan hak jawab, dan pembaca yang menemukan dugaan kesalahan dipersilakan melaporkannya kepada Redaksi Benedictech. Setiap laporan ditelaah, dan hasilnya — koreksi, klarifikasi, atau penjelasan — diterbitkan pada artikel terkait.",
          ],
        },
      ],
    },
    privasi: {
      kicker: "Kebijakan Redaksi",
      title: "Kebijakan Privasi",
      intro:
        "Benedictech menghormati privasi pembaca dan hanya memproses data seperlunya untuk menyajikan edisi harian.",
      sections: [
        {
          heading: "Data yang diproses",
          paragraphs: [
            "Benedictech tidak mewajibkan pembaca membuat akun untuk membaca berita. Data teknis yang lazim dicatat oleh penyedia infrastruktur — seperti alamat IP, jenis peramban, dan halaman yang diakses — digunakan untuk keamanan, keandalan layanan, dan statistik kunjungan agregat.",
          ],
        },
        {
          heading: "Tautan dan sumber pihak ketiga",
          paragraphs: [
            "Artikel Benedictech menautkan sumber asli dan menampilkan arus RSS dari penerbit mitra. Apabila pembaca mengikuti tautan tersebut, kebijakan privasi situs tujuan berlaku. Benedictech tidak menjual data pribadi pembaca kepada pihak mana pun.",
          ],
        },
        {
          heading: "Perubahan kebijakan",
          paragraphs: [
            "Apabila Benedictech kelak menyediakan layanan yang memerlukan data pribadi — misalnya buletin email — kebijakan ini akan diperbarui terlebih dahulu dan perubahan pentingnya diumumkan pada halaman ini.",
          ],
        },
      ],
    },
  },
  en: {
    tentang: {
      kicker: "Newsroom",
      title: "About Benedictech",
      intro:
        "Benedictech is an Indonesian-language business and technology news outlet published every morning.",
      sections: [
        {
          heading: "What we publish",
          paragraphs: [
            "Each morning Benedictech publishes a daily edition summarizing and examining the most important stories in business, technology, careers, and regulation affecting Indonesian readers. The edition is kept concise enough to finish before the workday begins, with a market strip and the editor's picks for the day.",
            "Our sections cover Startups, Artificial Intelligence, Markets, Security, and Indonesia — its digital economy and the policies shaping it.",
          ],
        },
        {
          heading: "How we work",
          paragraphs: [
            "Editor-selected articles are written from sources clearly cited on each article page, with links to the original reporting always provided. The latest flow from partner news and technology outlets is shown via RSS with full attribution to the original publisher.",
            "The Benedictech edition archive is kept as a public record. Errors found after publication are corrected openly under our Corrections Policy, never by quietly deleting an article.",
          ],
        },
        {
          heading: "Newsroom and contact",
          paragraphs: [
            "Editorial responsibility: the Benedictech Newsroom. Feedback, right of reply, and news tips may be sent directly to the newsroom by email or WhatsApp:",
          ],
        },
      ],
    },
    koreksi: {
      kicker: "Editorial Policy",
      title: "Corrections Policy",
      intro:
        "Reader trust is built on accuracy — and on correcting mistakes openly.",
      sections: [
        {
          heading: "A permanent archive",
          paragraphs: [
            "Published articles are part of the Benedictech public archive. We do not delete articles or silently alter their substance after publication.",
          ],
        },
        {
          heading: "How corrections are made",
          paragraphs: [
            "When a factual error is found — a figure, name, date, attribution, or misleading context — the newsroom updates the article and adds a clearly visible correction note stating what changed and when.",
            "Minor typographical fixes that do not change meaning may be made without a note. Headline or summary changes that alter meaning are treated as corrections and recorded.",
          ],
        },
        {
          heading: "Right of reply and error reports",
          paragraphs: [
            "Anyone who believes they have been harmed by our reporting has a right of reply, and readers who spot a possible error are invited to report it to the Benedictech Newsroom. Every report is reviewed, and the outcome — a correction, clarification, or explanation — is published on the article concerned.",
          ],
        },
      ],
    },
    privasi: {
      kicker: "Editorial Policy",
      title: "Privacy Policy",
      intro:
        "Benedictech respects reader privacy and processes only the data needed to publish the daily edition.",
      sections: [
        {
          heading: "Data processed",
          paragraphs: [
            "Benedictech does not require readers to create an account to read the news. Technical data routinely recorded by infrastructure providers — such as IP address, browser type, and pages accessed — is used for security, service reliability, and aggregate visit statistics.",
          ],
        },
        {
          heading: "Third-party links and sources",
          paragraphs: [
            "Benedictech articles link to original sources and display RSS flows from partner publishers. When readers follow those links, the destination site's privacy policy applies. Benedictech does not sell readers' personal data to anyone.",
          ],
        },
        {
          heading: "Policy changes",
          paragraphs: [
            "If Benedictech later offers services that require personal data — such as an email newsletter — this policy will be updated first and material changes announced on this page.",
          ],
        },
      ],
    },
  },
};

export function infoPageTitle(page: InfoPageKey, lang: Lang): string {
  return `${CONTENT[lang][page].title} — Benedictech`;
}

export default function InfoPageView({
  page,
  lang,
}: {
  page: InfoPageKey;
  lang: Lang;
}) {
  const c = CONTENT[lang][page];
  const t = ui[lang];

  return (
    <article className="mx-auto max-w-[760px] pb-4 pt-8">
      <p className="text-center font-label text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
        {c.kicker}
      </p>
      <h1 className="mt-3 text-center font-headline text-[34px] font-black leading-[1.15] md:text-[44px]">
        {c.title}
      </h1>
      <p className="mt-4 text-center font-body text-[19px] italic leading-[1.6] text-[#333333]">
        {c.intro}
      </p>

      <div className="rule-double mt-8" />

      {c.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="font-headline text-[24px] font-bold leading-[1.25]">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-3 font-body text-[18px] leading-[1.7] text-[#222222]"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      {page === "tentang" && (
        <ul className="mt-4 space-y-1.5 font-body text-[18px] leading-[1.7]">
          <li>
            <a
              href="mailto:ibrahim14102914@gmail.com"
              className="text-[#222222] underline-offset-4 hover:text-accent hover:underline"
            >
              ibrahim14102914@gmail.com
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/6281230943395"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#222222] underline-offset-4 hover:text-accent hover:underline"
            >
              WhatsApp Redaksi
            </a>
          </li>
        </ul>
      )}

      <p className="mt-10 border-t border-hairline pt-4">
        <Link
          href={homeHref(lang)}
          className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-meta underline-offset-4 hover:text-accent hover:underline"
        >
          {t.backHome}
        </Link>
      </p>
    </article>
  );
}
