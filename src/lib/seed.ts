export type Article = {
  slug: string;
  judul: string;
  dek: string;
  kategori: string;
  sumber: string;
  tanggal: string;
  urlSumber?: string;
  gambar?: string;
  kreditGambar?: string;
  isi: string[];
};

export const SEED_DATE = "Jumat, 11 Desember 2026";

export const articles: Article[] = [
  {
    slug: "cpi-as-sesuai-ramalan-wall-street-jatuh-tiga-persen",
    judul: "CPI AS Sesuai Ramalan, Wall Street Tetap Jatuh Tiga Persen",
    dek: "Inflasi AS November turun 0,1 persen secara bulanan dan bertahan di 3,7 persen tahunan, persis seperti ramalan pasar. Namun Dow Jones tetap anjlok 3,13 persen karena data itu membenarkan jalur kenaikan suku bunga The Fed pada 2027, sementara kekhawatiran pendanaan AI memperdalam penjualan.",
    kategori: "Bisnis",
    sumber: "Bureau of Labor Statistics via Investor's Business Daily",
    tanggal: "11 Des 2026",
    urlSumber:
      "https://www.investors.com/market-trend/stock-market-today/dow-jones-sp500-nasdaq-cpi-inflation-report-nvidia-broadcom/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/New_York_Stock_Exchange_August_2017_04.jpg/960px-New_York_Stock_Exchange_August_2017_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20170929182409",
    kreditGambar: "Arild Vågen via Wikimedia Commons",
    isi: [
      "Wall Street menutup perdagangan Kamis, 10 Desember 2026, dengan kejatuhan tajam meski data inflasi Amerika Serikat yang dirilis pagi itu persis sesuai ramalan. Dow Jones Industrial Average turun 1.586,58 poin atau 3,13 persen ke 49.148,59, penutupan pertamanya di bawah 50.000 sejak 23 November dan hari terburuknya sejak 5 November.",
      "S&P 500 melemah 2,91 persen ke 7.046,57, berhenti hanya sekitar 9,5 poin di atas garis koreksi 10 persen dari rekor 6 Oktober di 7.818,93. Nasdaq Composite turun 3,03 persen ke 23.334,34 dan Nasdaq 100 melemah 3,25 persen ke 25.980,12. Penjualan berlangsung merata: 94 persen saham S&P 500 turun dan kesebelas sektornya berakhir negatif.",
      "Biro Statistik Tenaga Kerja AS melaporkan indeks harga konsumen atau CPI turun 0,1 persen secara bulanan pada November, setelah naik 0,4 persen pada Oktober. Secara tahunan, inflasi bertahan di 3,7 persen. CPI inti, yang mengecualikan pangan dan energi, naik 0,2 persen secara bulanan dan 2,9 persen secara tahunan. Keempat angka itu sesuai konsensus ekonom.",
      "Penurunan bulanan terutama digerakkan energi, yang turun 4,6 persen, dengan bensin merosot 8,6 persen. Tanpa penurunan energi itu, tekanan harga masih terlihat luas. CPI inti melambat dari kenaikan 0,3 persen selama tiga bulan berturut-turut menjadi 0,2 persen, kabar baik marjinal yang menunjukkan tekanan inti tidak lagi berakselerasi.",
      "Masalahnya, level inflasi tahunan tetap jauh dari target 2 persen The Fed. Keluasan inflasi juga memburuk: 70,3 persen keranjang harga naik di atas 3 persen, naik dari 64,4 persen pada September, dan porsi yang naik di atas 4 persen mencapai 20,7 persen. Data yang sesuai ramalan karena itu tidak memberi alasan baru bagi bank sentral untuk melunak.",
      "Sehari sebelumnya, FOMC menaikkan suku bunga 25 basis poin ke 4,00–4,25 persen dengan suara bulat 12–0, kenaikan kedua tahun ini. Dot plot Desember menempatkan median suku bunga akhir 2027 di 4,6 persen, setara dua kenaikan 25 basis poin lagi. Sembilan dari 18 pejabat melihat dua kenaikan pada 2027 dan delapan melihat tiga kenaikan.",
      "CPI November, yang dirilis sesudah keputusan itu, membenarkan jalur hawkish tersebut alih-alih melemahkannya. Peluang kenaikan suku bunga pada Januari naik menjadi sekitar 80 persen menurut CME FedWatch. Swap pasar sesudah rilis masih memprice tiga kenaikan hingga pertengahan 2027.",
      "Tekanan kedua datang dari pendanaan kecerdasan buatan. Nscale menunda proyek pusat data Anthropic senilai US$45 miliar di West Virginia karena pembiayaan penuh belum terkunci, sementara Nvidia turun sekitar 5,5 persen sesudah pengungkapan subpoena grand jury soal Megaspeed. Kombinasi suku bunga yang lebih tinggi lebih lama dan keraguan atas belanja AI menekan valuasi saham teknologi.",
      "Dolar AS menguat 1,1 persen ke indeks 105,75, level terkuat sejak Maret 2025, dan yen melemah ke sekitar 161,7 per dolar. Imbal hasil obligasi justru turun tipis, dengan tenor dua tahun di 4,78 persen dan sepuluh tahun di 4,93 persen, tanda sebagian investor menilai kenaikan yang sudah terjadi cukup menekan inflasi atau mulai memprice risiko perlambatan.",
      "Bagi Indonesia, kejatuhan Wall Street menjadi ujian bagi rebound IHSG pada Kamis. IHSG ditutup naik 0,95 persen ke 5.312,35, mengakhiri koreksi enam sesi, meski investor asing masih mencatat jual bersih sekitar Rp261,76 miliar. Rupiah spot bergerak di kisaran Rp18.380-an per dolar AS pada Jumat pagi, praktis datar dari penutupan Kamis.",
      "Proyeksi pembukaan Asia pada Jumat menunjukkan tekanan lanjutan, dengan Nikkei diperkirakan turun 2,8 persen dan Hang Seng 2,0 persen. Pertanyaan untuk perdagangan Jakarta adalah apakah rebound Kamis bertahan ketika Asia menyerap kejatuhan Wall Street, dolar yang menguat, dan ruang Bank Indonesia yang menyempit menjelang rapat 15–16 Desember.",
    ],
  },
  {
    slug: "nvidia-ungkap-subpoena-megaspeed-nscale-tunda-pusat-data-anthropic",
    judul: "Nvidia Ungkap Subpoena Megaspeed, Nscale Tunda Pusat Data Anthropic US$45 Miliar",
    dek: "Laporan kuartalan Nvidia yang tertunda mengonfirmasi subpoena grand jury soal pelanggan cloud Megaspeed dan memperingatkan mitra pusat data AI kesulitan menggalang modal. Pada saat yang sama, Nscale yang didukung Nvidia menghentikan sementara pembangunan pusat data US$45 miliar untuk Anthropic.",
    kategori: "AI",
    sumber: "Reuters via WTBX",
    tanggal: "11 Des 2026",
    urlSumber:
      "https://wtbx.com/2026/12/10/nvidia-filing-calms-investor-fears-over-restatement-but-worries-linger/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/CERN_Server_03.jpg/960px-CERN_Server_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20090312142836",
    kreditGambar: "Florian Hirzinger via Wikimedia Commons (CC BY-SA 3.0)",
    isi: [
      "Laporan kuartalan Nvidia yang tertunda akhirnya terbit pada Rabu, 9 Desember 2026, dan meredakan satu kekhawatiran investor: tidak ada penyajian ulang laporan keuangan sebelumnya. Namun dokumen 10-Q itu membuka rangkaian risiko lain, dari penyelidikan federal dan gugatan hingga kesulitan pendanaan mitra pusat data kecerdasan buatan.",
      "Nvidia mengungkapkan kelemahan material dalam pengendalian internalnya, tetapi menyatakan kelemahan itu tidak menghasilkan salah saji pada laporan yang sudah diterbitkan. Perusahaan tetap memperingatkan kemungkinan salah saji di masa depan, peringatan yang membuat analis menilai risiko pelaporan belum sepenuhnya hilang.",
      "Pengungkapan paling sensitif menyangkut Megaspeed. Nvidia menyatakan menerima subpoena grand jury di California pada Desember 2025 yang meminta informasi tentang pelanggan cloud berbasis Singapura itu beserta entitas dan individu terkait. Megaspeed, yang membeli chip Nvidia senilai miliaran dolar, sedang diselidiki otoritas AS dan Singapura atas dugaan penyelundupan chip ke Tiongkok.",
      "Laporan lain menyebut Megaspeed diduga memperoleh chip senilai sekitar US$7,5 miliar dan mengalihkannya secara ilegal ke Tiongkok. Nvidia juga memperingatkan sebagian pengiriman di Taiwan yang melibatkan satu pelanggan mungkin melanggar hukum pengendalian ekspor AS, dengan risiko denda yang dapat bersifat material.",
      "Di sisi pendanaan, Nvidia untuk pertama kalinya memperingatkan mitra pusat data AI kesulitan menggalang modal serta mengamankan lahan dan listrik. Eksposur maksimum perusahaan di bawah jaminan untuk mitra naik US$9,5 miliar menjadi US$118 miliar, angka yang menunjukkan seberapa besar pembangunan infrastruktur AI bergantung pada dukungan neraca Nvidia.",
      "Tekanan itu terlihat langsung pada Nscale, penyedia neocloud yang didukung Nvidia. Perusahaan Inggris itu menyatakan menghentikan sementara pembangunan pusat data di West Virginia yang dirancang memasok daya komputasi untuk Anthropic, karena pembiayaan penuh belum diperoleh. Proyek Monarch Compute Campus itu merupakan bagian dari kesepakatan US$45 miliar.",
      "Nscale menyatakan belum memperoleh komitmen mengikat untuk pembiayaan yang dibutuhkan guna memenuhi perjanjian layanan Anthropic, dan tidak ada jaminan pembiayaan akan diperoleh dengan syarat yang dapat diterima atau sama sekali. Perusahaan memperkirakan penutupan pembiayaan yang dibutuhkan pada kuartal pertama 2027. Kampus tersebut diperkirakan menyediakan sekitar sepertiga kapasitas komputasi yang dikontrak Nscale untuk diserahkan.",
      "Penundaan itu datang sehari sesudah Nscale membatalkan rencana akuisisi platform perangkat lunak Anyscale senilai US$1,65 miliar. IPO Nscale sendiri sudah digeser ke 2027. Urutan peristiwa itu memperkuat kekhawatiran pasar bahwa sebagian rencana ekspansi neocloud dibangun di atas pembiayaan yang belum terkunci.",
      "Pasar membaca pengungkapan Nvidia dan penundaan Nscale sebagai satu cerita: permintaan komputasi AI tetap besar, tetapi rantai pembiayaannya rapuh ketika suku bunga naik. Saham Nvidia turun sekitar 5,5 persen pada Kamis, dan saham neocloud serta hyperscaler ikut melemah dalam penjualan Wall Street yang luas.",
      "Bagi perusahaan yang membangun layanan di atas model AI, pelajaran praktisnya bukan sekadar harga chip. Kapasitas komputasi yang dijanjikan dalam kontrak jangka panjang dapat tertunda oleh pembiayaan, lahan, dan listrik, sehingga ketergantungan pada satu penyedia membawa risiko operasional yang nyata.",
      "Bagi regulator, kasus Megaspeed menunjukkan pengendalian ekspor chip tidak berhenti pada penjualan langsung. Penyelidikan atas perantara cloud dan pengiriman pihak ketiga menentukan apakah pembatasan teknologi benar-benar menutup jalur penyelundupan, atau hanya menaikkan harga pasar gelapnya.",
    ],
  },
  {
    slug: "penjualan-mobil-november-2026-rekor-chery-q-byd-atto-1-teratas",
    judul: "Penjualan Mobil November Cetak Rekor 2026, Chery Q dan BYD Atto 1 Teratas",
    dek: "Gaikindo mencatat distribusi mobil 84.985 unit pada November 2026, tertinggi sepanjang tahun ini. Chery Q memimpin daftar model dengan 4.644 unit, disusul tipis BYD Atto 1 sebanyak 4.605 unit, sementara Toyota tetap menjadi merek nomor satu.",
    kategori: "Bisnis",
    sumber: "Gaikindo via The Outlook",
    tanggal: "11 Des 2026",
    urlSumber:
      "https://theoutlook.id/news/toyota-memimpin-pasar-mobil-merek-china-perluas-jejak-di-indonesia?page=all",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/2024_BYD_Atto_3_%28SC2E%29_in_South_Tangerang_looking_from_side.jpg/960px-2024_BYD_Atto_3_%28SC2E%29_in_South_Tangerang_looking_from_side.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20250913071642",
    kreditGambar: "VulcanSphere via Wikimedia Commons (CC BY 4.0)",
    isi: [
      "Pasar mobil Indonesia mencatat bulan penjualan tertinggi sepanjang 2026 pada November. Data Gabungan Industri Kendaraan Bermotor Indonesia atau Gaikindo menunjukkan wholesales, yakni distribusi kendaraan dari pabrik ke dealer, mencapai 84.985 unit, naik 4,27 persen dari 81.504 unit pada Oktober dan 14,64 persen dibandingkan November tahun lalu.",
      "Penjualan ritel, yakni penyaluran dari dealer kepada konsumen, bergerak searah. Sebanyak 86.014 unit tercatat terjual pada November, naik 4,32 persen secara bulanan dan 8,41 persen secara tahunan. Kenaikan dua jalur itu menunjukkan permintaan konsumen menguat, bukan hanya pengiriman pabrik yang bertambah.",
      "Secara kumulatif Januari–November 2026, wholesales mencapai 845.539 unit, naik 19,19 persen dibandingkan periode yang sama tahun lalu. Angka itu setara 99,48 persen dari target tahunan Gaikindo sebesar 850.000 unit, sehingga industri hanya membutuhkan tambahan sekitar 4.461 unit pada Desember untuk melewati target.",
      "Daftar model terlaris memperlihatkan perubahan selera yang tajam. Chery Q menempati urutan pertama wholesales dengan 4.644 unit, disusul BYD Atto 1 sebanyak 4.605 unit, selisih hanya 39 unit. Kijang Innova berada di urutan ketiga dengan 4.283 unit, diikuti Gran Max pikap 3.986 unit dan Calya 3.881 unit.",
      "Dua posisi teratas yang ditempati model listrik asal Tiongkok menandai pergeseran dari sekadar kehadiran menjadi kepemimpinan volume. Mobil listrik kini bersaing langsung di puncak daftar bulanan melawan model konvensional yang selama bertahun-tahun mendominasi penjualan Indonesia.",
      "Pada level merek, Toyota tetap memimpin dengan 25.497 unit wholesales pada November dan pangsa Januari–November sekitar 29,2 persen. Daihatsu berada di urutan kedua dengan 9.782 unit, diikuti Mitsubishi Fuso 6.120 unit. BYD menempati urutan keempat dengan 5.740 unit, turun dari 6.639 unit pada Oktober, tetapi tetap menjadi merek mobil penumpang non-Jepang dengan wholesales terbesar.",
      "Chery mencatat lonjakan paling mencolok: dari 640 unit pada Oktober menjadi 4.906 unit pada November, menempatkannya di urutan keenam, di atas Mitsubishi Motors yang membukukan 4.588 unit dan Honda 3.462 unit. Jaecoo, merek lain di bawah Chery Group, masuk urutan kesepuluh dengan 3.061 unit.",
      "Gabungan BYD, Chery, dan Jaecoo mencapai 13.707 unit wholesales pada November, setara sekitar 16,1 persen pasar nasional. Angka itu menunjukkan merek Tiongkok tidak lagi berperan sebagai penantang pinggiran, melainkan blok pasar yang harus diperhitungkan dalam strategi harga, jaringan dealer, dan layanan purna jual merek Jepang.",
      "Produksi kendaraan November tercatat 120.221 unit, turun 6,15 persen secara bulanan tetapi naik 30,36 persen secara tahunan. Secara kumulatif, produksi Januari–November mencapai 1.232.119 unit, memberi pasokan yang cukup untuk menjaga momentum penjualan akhir tahun.",
      "Rekor November memberi uji daya tahan konsumsi domestik di tengah tekanan eksternal. Rupiah spot berada di kisaran Rp18.380-an per dolar AS dan suku bunga global sedang naik, tetapi pembelian kendaraan tetap menguat. Ketua Pengembangan Pasar Gaikindo Jongkie Sugiarto menilai target 850.000 unit akan terlampaui.",
      "Pertanyaan berikutnya adalah keberlanjutan. Lonjakan Chery dari 640 menjadi 4.906 unit dalam sebulan perlu dibaca hati-hati: apakah itu permintaan ritel yang bertahan atau pengiriman awal ke jaringan dealer. Data Desember akan menunjukkan apakah kepemimpinan model listrik Tiongkok pada November adalah awal pola baru atau puncak sesaat.",
    ],
  },
  {
    slug: "google-luncurkan-gemini-minis-agen-kerja-punya-email-sendiri",
    judul: "Google Luncurkan Gemini Minis, Agen Kerja yang Punya Email Sendiri",
    dek: "Google memperluas agen Gemini untuk bisnis ke seluruh dunia dan memperkenalkan minis, subagen khusus untuk tugas berulang di Workspace. Minis tim punya akun, alamat email, dan Drive sendiri, sementara administrator kini bisa memilih model Claude dan, pekan depan, model OpenAI di dalam platform Google.",
    kategori: "AI",
    sumber: "TechCrunch",
    tanggal: "10 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/",
    gambar:
      "https://upload.wikimedia.org/wikipedia/commons/0/0b/Sundar_Pichai_%282023%29_cropped_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    kreditGambar: "Lukasz Kobus / European Commission via Wikimedia Commons (CC BY 4.0)",
    isi: [
      "Google pada Rabu, 9 Desember 2026, merombak penawaran Gemini untuk perusahaan dan meluncurkan minis, subagen berwarna-warni berbentuk gumpalan yang dirancang bekerja berdampingan dengan pengguna. Langkah ini mengikuti Muse dari Meta dan Dots dari OpenAI, dua asisten AI yang lebih dulu diberi wajah imut agar perangkat lunak tanpa wajah terasa lebih mudah diterima.",
      "Minis dapat diakses di aplikasi Google di dalam Workspace, tempat pengguna mendelegasikan tugas hanya dengan prompt sederhana. Google menyebut minis personal beroperasi sebagai perpanjangan khusus dari agen Gemini milik pengguna sendiri, berjalan dengan kredensial yang sudah ada, dan hanya mengakses sistem serta data yang diberikan kepadanya.",
      "Menurut Google, susunan itu memungkinkan pengguna memecah proyek kompleks menjadi jalur kerja paralel dan mendelegasikan tugas tetap lintas alat yang terhubung. Minis personal hanya berinteraksi dengan pemiliknya, sehingga batas aksesnya mengikuti identitas dan izin orang yang membuatnya, bukan identitas bersama satu tim.",
      "Varian kedua adalah minis tim, yang digambarkan sebagai rekan kerja kolaboratif untuk serah terima lintas sistem. Minis jenis ini ditujukan menangani pekerjaan koordinasi berkelanjutan antaranggota tim dan antarsistem, misalnya tugas yang berpindah dari satu orang atau aplikasi ke orang dan aplikasi lain.",
      "Jamie de Guerre, direktur senior manajemen produk Cloud AI Google, mengatakan kepada wartawan bahwa minis bahkan mendapat alamat email dan akun Google Drive sendiri. Dengan begitu, pengguna dapat berkolaborasi dengan minis sebagaimana mereka bekerja dengan rekan manusia, termasuk memberi akses pengetahuan yang diperlukan untuk menyelesaikan tugas.",
      "Dalam tulisan di blog Google, CEO Sundar Pichai menyebut minis kini tersedia dalam pratinjau untuk tugas seperti onboarding, laporan pipeline mingguan, dan kesiapan peluncuran, tanpa perlu kode khusus. Ia juga menegaskan minis personal dan tim sama-sama memiliki identitas sendiri, dan minis tim memiliki akun Workspace sendiri untuk berkolaborasi lintas tim.",
      "Peluncuran minis adalah bagian dari perluasan global agen Gemini untuk bisnis, yang pertama diperkenalkan pada Oktober 2026. Agen tunggal itu dirancang menjawab pertanyaan, menangani pekerjaan pengetahuan, membuat gambar dan media, serta menulis dan menjalankan kode dari satu kotak prompt, dengan konteks bisnis perusahaan.",
      "Kini agen tersebut dibawa langsung ke Google Workspace, termasuk AI Inbox Gmail, tempat satu klik dapat memulai pekerjaan multistep seperti menyusun draf balasan, menarik data ke Sheets, atau mengoordinasikan jadwal dengan izin pengguna. Agen itu juga terhubung ke Jira, Microsoft 365, Salesforce, ServiceNow, Slack, dan layanan lain.",
      "Google menekankan agen terhubung langsung ke data perusahaan di BigQuery, aplikasi bisnis, dan cloud lain tanpa memindahkan berkas atau membayar biaya transfer tambahan. Dalam pratinjau, tim dapat menanyai Databricks dan Snowflake dengan bahasa biasa, sementara Knowledge Catalog yang aktif secara bawaan membantu agen memahami konteks dan hanya melihat catatan yang diizinkan.",
      "Perusahaan mengklaim susunan tersebut menghasilkan jawaban hampir empat kali lebih akurat, latensi hingga 33 persen lebih rendah, dan penggunaan token hingga 75 persen lebih sedikit. Angka-angka itu adalah klaim Google dalam pengumumannya, dan menjadi bagian dari argumen bahwa agen harus bekerja di tempat data berada, bukan menyalinnya ke tempat lain.",
      "Bagian yang paling mengejutkan adalah pilihan model. Selain keluarga Gemini 4, administrator kini dapat memilih menyertakan Claude Opus 5.5 dan Claude Sonnet 5.5 dari Anthropic, dengan model OpenAI menyusul dalam pratinjau pekan depan di dalam agen Gemini. Google juga meluncurkan lebih dari 20 integrasi mitra berstandar terbuka.",
      "TechCrunch menyebut fitur orkestrasi multimodel itu memungkinkan pengguna memilih model AI untuk tiap tugas, atau mengaktifkan mode otomatis agar Gemini memutuskan model yang paling efisien. Google berargumen konteks, keterampilan, dan kontrol tata kelola pengguna tetap utuh ketika model berkembang, karena yang diganti adalah mesin di tiap langkah pekerjaan.",
      "Google membingkai peluncuran ini dengan momentum yang besar: hampir 90 persen Fortune 100 disebut memakai Gemini, lebih dari 100 juta kursi untuk pekerjaan pengetahuan telah terjual di seluruh layanan AI-nya, dan aplikasi Gemini dipakai 1 miliar orang. Pichai menyebut pergeserannya jelas, dari ingin Gemini mengetahui sesuatu menjadi ingin Gemini melakukan sesuatu. Perubahan bahasa itu penting karena ukuran keberhasilannya ikut bergeser: bukan lagi seberapa bagus jawaban di layar, melainkan apakah tugas benar-benar selesai, dapat diaudit, dan tidak melanggar batas data yang ditetapkan perusahaan.",
      "Contoh awal yang disebut Google antara lain Deloitte Consulting LLP dan Pyl.Tech, yang mengubah alur go-to-market dan proposal berhari-hari menjadi tugas otomatis yang selesai dalam hitungan menit atau semalam. Logitech disebut meng-onboarding minis seperti anggota tim baru dengan kotak masuk dan kursi di obrolan tim, sementara AirAsia Next menghubungkan Gemini ke BigQuery, repositori kode, dan Workspace dalam hitungan hari. Urutan peluncuran itu menunjukkan Google menjual minis bukan sebagai mainan visual, melainkan sebagai cara membagi pekerjaan berulang kepada agen yang identitas, akses, dan hasil kerjanya dapat dilacak oleh tim yang memakainya setiap hari di Workspace.",
    ],
  },
  {
    slug: "exa-raih-us500-juta-valuasi-us7-miliar-untuk-pencarian-agen-ai",
    judul: "Exa Raih US$500 Juta dengan Valuasi US$7 Miliar untuk Pencarian Agen AI",
    dek: "Startup pencarian untuk agen AI Exa Labs menutup putaran Seri D US$500 juta yang dipimpin Menlo Ventures, hanya tujuh bulan setelah Seri C US$250 juta. Perusahaan yang didirikan dua sahabat dari Harvard itu kini mengklaim lebih dari satu juta pengembang dan 8.000 perusahaan sebagai pengguna.",
    kategori: "Startup",
    sumber: "TechCrunch",
    tanggal: "10 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/09/ai-search-startup-exa-raises-500m-at-7b-valuation-a-3x-bump-in-7-months/",
    gambar:
      "https://techcrunch.com/wp-content/uploads/2024/07/Exa-founders.jpg?w=1024",
    kreditGambar: "Exa via TechCrunch",
    isi: [
      "Exa Labs, pemain awal di antara startup yang membangun kemampuan pencarian untuk agen AI, telah meraih pendanaan Seri D sebesar US$500 juta dengan valuasi US$7 miliar. Putaran yang diumumkan pada Rabu, 9 Desember 2026, itu dipimpin oleh Menlo Ventures, menurut laporan TechCrunch.",
      "Kecepatan kenaikannya yang membuat putaran ini menonjol. Pendanaan tersebut datang hanya tujuh bulan setelah Exa meraih Seri C US$250 juta dengan valuasi US$2,2 miliar yang dipimpin Andreessen Horowitz, sehingga valuasi perusahaan naik lebih dari tiga kali lipat dalam waktu kurang dari setahun.",
      "Menlo, melalui tim yang dipimpin mitra Matt Murphy, menulis bahwa Exa telah tumbuh lebih dari 10 kali lipat setiap tahun selama tiga tahun terakhir dan baru-baru ini melampaui US$100 juta pendapatan berulang tahunan atau ARR. Angka pertumbuhan dan ARR itu disampaikan investor dalam tulisan blog tentang investasinya.",
      "Gagasan awal Exa, seperti dilaporkan TechCrunch ketika startup itu mengumumkan Seri A US$17 juta yang dipimpin Lightspeed pada 2024, adalah menjadi Google untuk model dan agen AI. Perusahaan merayapi web dan mengorganisasikannya agar agen dapat menemukan informasi yang mereka butuhkan.",
      "Menlo merumuskan taruhannya dengan sederhana: pekerjaan pengetahuan pada dasarnya adalah masalah data dan pencarian, dan nilai yang sangat besar akan mengalir ke mesin pencari yang dibangun untuk agen. Dengan kata lain, pelanggan masa depan mesin pencari mungkin bukan manusia yang mengklik tautan, melainkan agen yang memanggil API.",
      "Exa kini meniru masa awal Google dalam cara lain. Misi awal Google yang dinyatakan adalah mengorganisasi informasi dunia dan membuatnya dapat diakses serta berguna secara universal; dengan putaran ini, Exa mengatakan misinya telah melampaui web dan kini adalah mengorganisasi seluruh informasi dunia.",
      "Dalam pengumuman blognya, Exa menyebut perusahaan menjalankan salah satu indeks terbesar di dunia atas data publik dan proprietari, yang diorganisasikan agar agen dapat mengandalkannya. Lebih dari satu juta pengembang dan 8.000 perusahaan disebut sudah membangun di atas Exa, dari Cursor dan Cognition di infrastruktur perangkat lunak hingga bank dan dana lindung nilai di keuangan.",
      "Perusahaan juga menekankan perbedaan model bisnisnya. Alat informasi dulu menghasilkan uang dengan menjual perhatian, tulis Exa, sedangkan pelanggannya membayar untuk menemukan data yang mereka butuhkan, dan kebutuhan pelanggan itulah yang mengarahkan ke mana indeks tumbuh berikutnya, sehingga insentif perusahaan dan pelanggan sejalan.",
      "Contoh perluasan melampaui web itu sudah dapat dilihat. Exa Flights memungkinkan agen mencari lebih dari 37 juta penerbangan terjadwal dan mendapat pembaruan status langsung melalui Search API, sementara Exa for Finance memungkinkan agen mencari lebih dari 2 miliar dokumen keuangan.",
      "Layanan lain yang disebut Exa Library berisi banyak sumber, termasuk jadwal transit di setiap kota besar, jutaan bisnis lokal, cakupan cuaca global, dan skor olahraga langsung. TechCrunch juga mencatat Exa kini memberi agen akses ke sumber data lain melalui API, termasuk status penerbangan, dokumen keuangan, data transit, dan direktori bisnis.",
      "Startup ini didirikan oleh dua sahabat dari Harvard, Will Bryk dan Jeff Wang, sekitar setahun sebelum ChatGPT diluncurkan. Kini penggunanya disebut mencakup perusahaan seperti Factory, Cursor, Cognition, Legora, dan Lovable, serta lab AI yang tidak disebutkan namanya, dan teknologinya juga dipakai oleh agen personal.",
      "Taruhan di balik valuasi US$7 miliar itu adalah kualitas informasi yang dapat diakses agen AI akan menentukan hasil masa depan. Exa berargumen tanpa data yang bagus, misinformasi dan kebingungan akan merajalela, dan perusahaan itu berpeluang membangun mesin informasi tepercaya pertama yang dibutuhkan dunia.",
      "Bagi industri, putaran ini menunjukkan lapisan infrastruktur agen ikut menjadi mahal, bukan hanya modelnya. Ketika agen mulai mengerjakan tugas nyata, kemampuan menemukan data yang tepat, mutakhir, dan terstruktur menjadi produk yang bersedia dibayar perusahaan, dan Exa kini memiliki modal besar untuk memperluas indeksnya melampaui web. Modal itu juga memberi Exa ruang untuk membeli atau melisensikan data proprietari yang tidak dapat dirayapi dari web publik, padahal justru data semacam itulah yang membedakan jawaban agen yang sekadar masuk akal dari jawaban yang dapat dipakai mengambil keputusan bisnis. Tantangannya, indeks yang lebih luas juga menuntut pembaruan yang lebih disiplin, karena data penerbangan, keuangan, transit, dan bisnis lokal berubah jauh lebih cepat daripada halaman web biasa dan kesalahan kecilnya langsung terasa oleh agen yang mengandalkannya. Selain itu, Exa harus membuktikan pelanggan bersedia terus membayar untuk pencarian agen ketika lab model besar membangun kemampuan serupa di dalam produk mereka sendiri. Di situlah taruhan Menlo diuji: apakah pencarian khusus agen cukup berbeda untuk berdiri sendiri sebagai bisnis bernilai miliaran dolar, bukan sekadar fitur pelengkap di dalam platform orang lain.",
    ],
  },
  {
    slug: "telkomsigma-lepas-70-persen-saham-collega-ke-vela-software",
    judul: "Telkomsigma Lepas 70 Persen Saham Collega ke Vela Software",
    dek: "Anak usaha Telkom itu menandatangani perjanjian jual beli saham bersyarat untuk mendivestasikan seluruh kepemilikannya di perusahaan perangkat lunak perbankan Collega. Transaksi belum selesai dan masih bergantung pada pemenuhan persyaratan dalam perjanjian.",
    kategori: "Bisnis",
    sumber: "Telkom Indonesia",
    tanggal: "10 Des 2026",
    urlSumber:
      "https://www.telkom.co.id/sites/berita/id_ID/news/telkomsigma-teken-cspa-divestasi-70-saham-collega-ke-vela-software-4130",
    gambar:
      "https://www.telkom.co.id/minio/show/data/image_upload/news/1796783456719_original_Foto-1-65.webp",
    kreditGambar: "Telkom Indonesia",
    isi: [
      "PT Sigma Cipta Caraka atau Telkomsigma, anak perusahaan PT Telkom Indonesia (Persero) Tbk, menandatangani Conditional Share Purchase Agreement atau Perjanjian Jual Beli Saham Bersyarat dengan PT Vela Indonesia One pada 8 Desember 2026. Kesepakatan itu diumumkan Telkom dari Jakarta pada 9 Desember 2026.",
      "Melalui perjanjian tersebut, Telkomsigma menyepakati rencana divestasi seluruh kepemilikan sahamnya sebesar 70 persen di PT Collega Inti Pratama atau Collega kepada Vela Indonesia. Vela Indonesia adalah entitas anak Vela Software, sehingga calon pemilik mayoritas baru Collega berasal dari kelompok usaha perangkat lunak tersebut.",
      "Penandatanganan di Jakarta pada Selasa, 8 Desember 2026, dihadiri Direktur Keuangan dan Manajemen Risiko Telkom Angelo, Direktur Legal dan Compliance Telkom Andy Kelana, dan Direktur Utama Telkomsigma Roberto Surya Negara. Kehadiran jajaran direksi itu menandai transaksi ini sebagai langkah strategis, bukan sekadar penataan administratif anak usaha.",
      "Telkom menyebut rencana transaksi ini bagian dari langkah strategis TelkomGroup dalam menyederhanakan portofolio bisnis dan mengoptimalkan alokasi sumber daya. Tujuannya memperkuat fokus pada bisnis inti telekomunikasi serta infrastruktur digital, dua bidang yang berulang kali ditekankan dalam pengumuman resmi perusahaan.",
      "Di sisi lain, masuknya Vela Software melalui Vela Indonesia sebagai calon pemegang saham baru diharapkan memberikan dukungan strategis bagi pengembangan bisnis Collega. Alasan yang disebut Telkom adalah pengalaman Vela Software dalam industri perangkat lunak, khususnya solusi perangkat lunak perbankan dan korporasi.",
      "Direktur Utama Telkomsigma Roberto Surya Negara mengatakan Collega telah membangun hubungan jangka panjang dengan Bank Pembangunan Daerah di Indonesia. Hubungan itu, menurutnya, lahir dari pemahaman mendalam terhadap kegiatan operasional perbankan serta pengembangan sistem yang diandalkan bank-bank tersebut dalam kegiatan sehari-hari.",
      "Roberto menyebut pihaknya memandang Vela Software sebagai pemilik yang tepat untuk mendukung Collega seiring perkembangan kebutuhan para pelanggannya. Bagi TelkomGroup, ia menambahkan, rencana divestasi ini merupakan langkah lanjutan dari strategi memfokuskan sumber daya pada bisnis inti telekomunikasi dan infrastruktur digital.",
      "Penting dicatat, penandatanganan perjanjian bersyarat bukanlah penyelesaian transaksi. Telkom menegaskan penyelesaian rencana transaksi masih bergantung pada pemenuhan atau pengesampingan, sesuai ketentuan yang berlaku, atas persyaratan yang ditetapkan dalam perjanjian jual beli saham bersyarat tersebut.",
      "Setelah transaksi selesai dilaksanakan, barulah Vela Indonesia akan memiliki 70 persen saham Collega. Dengan demikian, struktur kepemilikan mayoritas perusahaan perangkat lunak itu berubah hanya apabila seluruh persyaratan penyelesaian terpenuhi atau dikesampingkan sesuai kesepakatan para pihak.",
      "Pengumuman resmi Telkom tidak menyebutkan nilai transaksi maupun jadwal penyelesaian pengalihan saham. Karena itu, dampak keuangan divestasi ini bagi TelkomGroup belum dapat dinilai dari keterangan yang diterbitkan, dan angka apa pun di luar pengumuman resmi perlu diperlakukan sebagai belum terverifikasi.",
      "Bagi pelanggan Collega, terutama Bank Pembangunan Daerah yang memakai sistemnya dalam operasional harian, pertanyaan utamanya adalah kesinambungan layanan selama masa transisi kepemilikan. Telkom membingkai Vela sebagai pemilik yang tepat justru karena pengalaman perangkat lunak perbankan dan korporasinya, tetapi rincian rencana pengembangan produk belum diuraikan dalam pengumuman.",
      "Divestasi ini memperlihatkan dua strategi yang bertemu dalam satu transaksi: TelkomGroup merampingkan portofolio agar sumber daya terkonsentrasi pada telekomunikasi dan infrastruktur digital, sementara Vela memperluas kepemilikan pada perusahaan perangkat lunak khusus. Collega berada di tengahnya, dengan hubungan jangka panjang dengan bank daerah sebagai aset yang disebut secara eksplisit oleh penjualnya.",
      "Untuk sementara, status yang akurat adalah kesepakatan bersyarat telah ditandatangani pada 8 Desember 2026 dan diumumkan sehari kemudian. Kepemilikan 70 persen saham Collega baru berpindah ke Vela Indonesia setelah persyaratan dalam perjanjian dipenuhi atau dikesampingkan, dan tahap itulah yang akan menentukan kapan transaksi ini benar-benar selesai. Sampai tahap itu tiba, karyawan dan pelanggan Collega berada dalam masa tunggu yang lazim dalam transaksi bersyarat: pemilik lama masih tercatat, calon pemilik baru sudah diumumkan, dan kepastian operasional bergantung pada komunikasi kedua pihak selama persyaratan penyelesaian diproses. Bagi TelkomGroup, keberhasilan strategi ini pada akhirnya diukur bukan dari pengumuman divestasinya, melainkan dari apakah sumber daya yang terbebas benar-benar memperkuat telekomunikasi dan infrastruktur digital, sementara Collega tetap melayani bank-bank daerah yang menjadi alasan hubungan jangka panjangnya disebut dalam pengumuman resmi. Investor dan pelanggan karena itu sama-sama menunggu dua hal yang belum ada dalam pengumuman 9 Desember 2026: nilai transaksi dan jadwal penyelesaian, dua keterangan yang akan mengubah kesepakatan bersyarat ini menjadi perubahan kepemilikan yang dapat dihitung dampaknya. Hingga keterangan itu terbit, kesimpulan paling aman tetap sama: arah strateginya jelas, tetapi hasil akhirnya belum selesai. Yang sudah pasti hanyalah penandatanganan pada 8 Desember 2026, porsi 70 persen yang akan berpindah, dan alasan resmi kedua pihak yang disampaikan kepada publik dalam pengumuman resmi Telkom.",
    ],
  },
  {
    slug: "google-nano-banana-3-bisa-pecah-gambar-jadi-layer",
    judul: "Nano Banana 3 Bisa Memecah Gambar Jadi Layer, Google Bidik Editor Profesional",
    dek: "Model gambar terbaru Google, dirilis Selasa 8 Desember 2026, bisa mengisolasi objek dengan ketukan, memisahkan gambar datar menjadi layer latar, objek, dan teks, serta membuat latar transparan. Pengguna disebut telah menghasilkan lebih dari 50 miliar gambar dengan model Nano Banana.",
    kategori: "AI",
    sumber: "TechCrunch",
    tanggal: "9 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Google_Campus%2C_Mountain_View%2C_CA.jpg/1280px-Google_Campus%2C_Mountain_View%2C_CA.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Google pada Selasa, 8 Desember 2026, merilis model pembuatan gambar terbarunya, Nano Banana 3, yang membidik pasar penyuntingan gambar profesional dengan kemampuan memecah gambar menjadi layer. Perusahaan itu menyebut model ini lebih baik daripada pendahulunya dalam membedakan objek, bisa menambahkan latar transparan, dan menangani penyuntingan dalam banyak putaran percakapan.",
      "Perusahaan pencarian, AI, dan cloud itu mengatakan Nano Banana 3 sangat baik dalam membedakan objek di dalam gambar, sehingga pengguna bisa memilih dan menyunting objek apa pun dengan mengetuk, membuat sketsa, atau memberi perintah teks. Model ini juga memungkinkan pengguna mengubah warna objek dan gaya huruf tanpa memengaruhi bagian lain gambar.",
      "Dalam pengumuman resminya, Google menyebut Nano Banana 3 sebagai model gambar terbaik dan paling presisinya sejauh ini, yang dibangun untuk memberi pengguna lebih banyak ketepatan dan kendali atas karya mereka. Model ini secara langsung menjawab masukan utama pengguna selama setahun terakhir, dengan kendali yang lebih rinci, latar transparan, konsistensi karakter yang andal, dan penyuntingan banyak putaran berkualitas tinggi.",
      "Kemampuan memecah gambar menjadi layer adalah perubahan yang paling terasa bagi desainer. Pengguna bisa memerintahkan gambar datar dipisahkan menjadi layer latar, objek, dan teks, lalu Nano Banana 3 mengisi bagian yang sebelumnya tersembunyi di balik tiap potongan. Dengan begitu, satu layer bisa dikerjakan tanpa mengganggu layer lainnya, mirip cara kerja perangkat lunak penyuntingan profesional.",
      "Isolasi objek bekerja dengan pemahaman spasial: model mengenali dan memisahkan batas piksel sebuah objek dari ketukan sederhana, coretan, atau deskripsi perintah. Pengguna bisa menargetkan dan menyunting satu objek saja sementara sisa adegan tetap utuh, misalnya mengganti judul poster tanpa merusak tata letaknya atau memindahkan produk sementara pencahayaannya menyesuaikan secara otomatis.",
      "Kendali warna dan huruf juga dibuat eksplisit. Sebuah objek bisa diwarnai ulang dengan kode hex yang persis, atau teks bisa diganti gayanya hanya dengan menyebut nama hurufnya. Latar gambar apa pun bisa dibuat transparan untuk membuat stiker, ikon, dan aset desain, atau untuk menarik subjek keluar dari gambar yang sudah ada.",
      "Lewat API atau Google Flow, pengguna bisa meminta keluaran SVG untuk mengubah layer statis menjadi teks yang bisa disunting langsung di dalam berkas vektor: tulisan bisa ditulis ulang, diganti gaya, atau dipindah posisinya. Efek yang peka terhadap adegan juga ikut menyesuaikan, karena bayangan bergeser secara dinamis mengikuti perubahan bentuk atau posisi objek, dan pantulan bereaksi terhadap elemen di sekitarnya seperti air.",
      "Google juga mengklaim perbaikan pada hal-hal yang dipakai setiap hari. Konsistensi banyak putaran membuat model mengikuti permintaan yang berkembang langkah demi langkah sementara sisa komposisi tetap sama, dan konsistensi subjek menjaga karakter serta produk tetap dikenali dari adegan ke adegan. Teks yang dihasilkan disebut lebih tajam dan terbaca, termasuk untuk menerjemahkan tulisan di dalam visual yang sudah ada.",
      "Dari sisi kualitas, model ini menghasilkan keluaran asli 1K dan 2K dengan pilihan menaikkan resolusi hingga 4K dan 8K, pencahayaan dan tekstur yang lebih kaya, serta kepatuhan instruksi yang lebih baik. Gaya visual bisa dijaga konsisten antar-gambar memakai beberapa gambar referensi, dan pengetahuan dunia nyata dari model Gemini serta pencarian web dipakai agar subjek dan konsep nyata digambar lebih akurat.",
      "Semua gambar yang dibuat atau disunting dengan Nano Banana 3 membawa tanda air SynthID yang tidak terlihat dan C2PA Content Credentials, sehingga asal-usul dan riwayat suntingan sebuah visual bisa diperiksa. Pemeriksaan itu bisa dilakukan langsung di aplikasi Gemini, Google Search, dan Gemini di Chrome, atau dengan mengunggah media ke SynthID Detector.",
      "Nano Banana 3 tersedia lewat aplikasi Gemini, Google Search, Google Antigravity, dan Gemini Notebook. Google juga membuat editor yang didesain ulang di dalam aplikasi Gemini agar pengguna bisa memanfaatkan kemampuan model ini sepenuhnya: hingga empat gambar bisa dibuat sekaligus untuk dibandingkan, atau hingga 10 gambar bagi pelanggan Google AI Pro dan Ultra, dan gaya khusus bisa dibuat lalu dirujuk lagi dengan menyebut namanya.",
      "Pelanggan paket Ultra dan Pro bisa memakai model baru ini di Google Pics, Docs, dan Slides. Model ini juga tersedia di perangkat kreatif Google, Flow, serta lewat Gemini API di Google AI Studio dan perangkat lain seperti Adobe, Figma, Comfy, dan Unreal Engine. Semua pengguna Gemini berusia 18 tahun ke atas mendapat akses, meski batas pemakaiannya berbeda menurut langganan.",
      "Google mengatakan pengguna sejauh ini telah menghasilkan lebih dari 50 miliar gambar memakai model Nano Banana-nya. Perusahaan itu merilis versi pertama Nano Banana pada Agustus 2025 dan versi kedua awal tahun ini, sehingga versi ketiga ini tiba hanya sekitar 16 bulan setelah debutnya, dengan fokus yang bergeser dari sekadar menghasilkan gambar menjadi menyuntingnya secara presisi.",
      "Bagi industri kreatif, arahnya jelas: model gambar tidak lagi berhenti pada satu hasil datar yang harus diterima atau dibuat ulang dari awal. Dengan layer, teks yang bisa disunting, dan latar transparan, keluaran AI mulai menyerupai berkas kerja desainer. Google sendiri menyebut model ini dibangun untuk mendorong batas desain dan pengembangan kreatif, dan bekerja sama dengan kreator seperti Zaha Hadid Architects dan Temi Coker untuk memakainya dalam alur kerja nyata.",
    ],
  },
  {
    slug: "canva-luncurkan-cora-setelah-phk-22-persen-karyawan",
    judul: "Canva Luncurkan Cora setelah Memangkas 22 Persen Karyawan dan Proyeksi Pertumbuhan",
    dek: "Asisten AI baru Canva bekerja di seluruh platform untuk membuat desain dan disebut memangkas biaya AI hingga 90 persen. Peluncurannya datang setelah restrukturisasi yang berdampak pada 1.271 orang dan pertumbuhan yang melambat untuk pertama kalinya dalam satu dekade.",
    kategori: "Bisnis",
    sumber: "TechCrunch",
    tanggal: "9 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/08/canva-launches-cora-a-new-ai-assistant-after-layoffs-and-slowing-growth/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/M_Perkins.jpg/1280px-M_Perkins.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Canva pada Selasa, 8 Desember 2026, merilis asisten AI baru bernama Cora, yang bekerja di seluruh fitur platformnya untuk membuat desain dan, kata Canva, akan memangkas tajam biaya AI-nya. Peluncuran ini datang setelah perusahaan perangkat lunak desain itu memangkas 22 persen karyawannya dan menurunkan proyeksi pertumbuhannya untuk tahun ini, ketika AI mengacaukan industri perangkat lunak.",
      "Cora bisa membuat poster, situs web, lembar kerja, presentasi, dan grafik. Itu mungkin terdengar akrab: perombakan asisten AI Canva pada April lalu memungkinkannya memakai berbagai perangkat untuk menyelesaikan tugas dan menarik informasi dari aplikasi terhubung seperti Slack, Gmail, Google Calendar, dan Drive. Perusahaan itu mengatakan rilis tersebut mendorong pemakaian AI naik dan membuat biaya melonjak, sehingga memaksanya menghentikan peluncuran sebagian fitur AI-nya.",
      "Menurut Fast Company, Canva AI 2.0 yang diperkenalkan delapan bulan lalu adalah rilis terbesarnya saat itu, dan setelah peluncuran April pemakaiannya naik tiga kali lipat nyaris dalam semalam. Dengan basis pengguna di atas 250 juta orang, Canva mengatakan biaya menghadirkan pengalaman itu terlalu tinggi untuk diskalakan dan menghantam laba mereka dengan keras, sehingga mereka memutuskan menghentikannya pada Agustus.",
      "Pada November, salah satu pendiri sekaligus CEO Melanie Perkins menulis kepada karyawan bahwa pertumbuhan perusahaan telah melambat untuk pertama kalinya dalam satu dekade, mengumumkan restrukturisasi yang berdampak pada 1.271 orang, atau 22 persen tenaga kerjanya, sebagian berganti peran, sebagian diminta pindah ke pusat-pusat terpusat, dan sebagian diberhentikan.",
      "Dalam beberapa bulan terakhir, perusahaan ini telah merilis model pembuatan gambar dan penyuntingan desainnya sendiri. Cora berjalan di atas model-model itu, ditambah model yang diperkenalkan Canva tahun lalu untuk memahami dan membuat desain yang bisa disunting. Canva mengatakan pendekatan ini akan mengurangi biaya sebesar 90 persen dan membuat pembuatan desain lebih murah daripada memakai model frontier, atau model paling canggih, milik perusahaan lain.",
      "Salah satu pendiri sekaligus chief product officer Cameron Adams mengatakan dalam pengarahan pers pekan lalu bahwa bahkan dengan kemampuan canggih ini, Cora 95 persen lebih murah daripada AI yang mereka jalankan pada April. Itu, katanya, sangat penting bagi Canva dan bagi dunia, karena ketika produk dibuat lebih murah, lebih banyak orang bisa mengaksesnya.",
      "Perusahaan itu mengatakan Cora bisa berkoordinasi antar-perangkat lebih baik daripada pendekatan sebelumnya yang memakai banyak agen untuk bagian-bagian tertentu platform. Asisten baru ini juga bisa mematuhi pedoman desain lebih ketat. Agar desain hasil perintah AI tidak semuanya terlihat sama, Canva menempatkan templat di tempat yang lebih menonjol dan membiarkan asisten AI berada di sisi; pengguna juga bisa menyampaikan ide kasar dengan suara dalam istilah yang longgar.",
      "Perbedaan teknisnya ada pada cara Cora melihat desain. Ketika Canva AI 2.0 diluncurkan, ia mengatur lebih dari selusin agen spesialis, kebanyakan bersandar pada model frontier mahal dari pihak ketiga seperti OpenAI, Anthropic, dan Google. Kini Cora adalah satu agen yang bekerja secara asli dengan Canva Design Format, struktur data asli yang memungkinkan rangkaian perangkat Canva membangun presentasi, papan tulis, situs web, dan lembar kerja memakai balok bangunan yang sama.",
      "Karena terhubung langsung ke perangkat Canva, agen ini membuat konten yang sepenuhnya bisa disunting: presentasi, dokumen, lembar kerja, papan tulis, situs web, unggahan media sosial, bahkan video, dengan setiap elemen tetap bisa diubah seolah dibuat manusia. Saat diminta membuat poster, Cora tidak melukis gambarnya piksel demi piksel, melainkan merakitnya dari kotak teks, bentuk, foto, dan grafik yang sama seperti yang ditempatkan pengguna dengan tetikus.",
      "Canva mengatakan lebih dari 80 juta orang, termasuk dua dari tiga pengguna berbayar, telah memakai fitur AI-nya. Perusahaan itu juga mengatakan pengguna kini menerbitkan porsi desain mereka yang lebih tinggi, meski angka itu sendiri tidak menunjukkan apakah AI adalah penyebabnya. Penghematan dari Cora disebut akan memungkinkan perusahaan memberikannya kepada semua orang, termasuk lebih dari 200 juta pengguna gratisnya per bulan.",
      "Danny Wu, kepala produk AI Canva, mengatakan kepada TechCrunch bahwa Canva lahir sekitar 13 tahun lalu dari gagasan menjadi cara termudah membuat desain, dan Cora menyatukan pengalaman AI yang selama ini masih agak terpisah. Wu mengatakan Canva mulai membangun Cora delapan bulan lalu, bertujuan pertama-tama mencapai kecerdasan desain terbaik lalu membuatnya terjangkau untuk dijalankan dalam skala besar, berbeda dari pendekatan sebelumnya yang ia sebut kecerdasan menengah dan biaya menengah, yang ternyata mahal.",
      "Sementara itu, perusahaan ini menghadapi persaingan yang tumbuh dari chatbot AI serbaguna seperti Gemini, ChatGPT, dan Claude, yang bisa membuat poster dan presentasi. Pihak lain seperti Adobe, Figma, dan Gamma juga telah masuk ke wilayah Canva. Wu mengakui Canva belum berhasil membuat Canva AI bekerja sebaik mungkin, dan berharap Cora membantu orang menyadari bahwa mereka bisa mendesain apa pun di Canva.",
      "Canva meluncurkan Cora kepada pengguna paket gratis dan berbayar mulai pekan ini, dengan tingkatan Standard, Premium, dan Ultra untuk pemilihan model. Fast Company melaporkan peluncuran awalnya di Australia, Selandia Baru, Kanada, Amerika Serikat, dan Inggris. Pembuat setiap templat yang dipilih sebagai titik awal disebut mendapat bayaran.",
      "Bagi Canva, Cora adalah taruhan bahwa masa depan AI desain bukan model frontier yang paling mahal, melainkan model khusus yang cukup cerdas dan jauh lebih murah dijalankan. Perusahaan itu mengklaim pengujian internalnya menunjukkan Cora membuat desain dengan biaya serendah seperenam belas dari model frontier terkemuka, dan menempatkannya di tiga besar dalam berbagai uji kinerja dibandingkan model frontier dari OpenAI dan Google. Setelah tahun tersulitnya, angka-angka itulah yang kini harus dibuktikan Canva di hadapan lebih dari 250 juta penggunanya.",
    ],
  },
  {
    slug: "new-york-times-gugat-spacexai-soal-latihan-grok",
    judul: "The New York Times Gugat SpaceXAI, Tuduh Grok Dilatih dengan Jutaan Karyanya",
    dek: "Gugatan 41 halaman di pengadilan federal California Utara menuduh unit AI Elon Musk memakai jutaan karya berhak cipta Times tanpa izin, dan Grok mengulang artikel berbayar sehingga pembaca tidak perlu lagi mengunjungi situs surat kabar itu.",
    kategori: "AI",
    sumber: "TechCrunch",
    tanggal: "9 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/08/the-new-york-times-sues-spacexai-for-allegedly-training-grok-on-its-copyrighted-work/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/New_york_times_building.jpg/1280px-New_york_times_building.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "The New York Times mengajukan gugatan terhadap SpaceXAI milik Elon Musk pada Senin malam, 7 Desember 2026, menuduh pembuat chatbot Grok itu melatih AI-nya dengan karya berhak cipta dari surat kabar tersebut. Gugatan ini mengeskalasi pertempuran hukum industri penerbitan berita dengan perusahaan teknologi soal apakah chatbot AI boleh mengambil untung dari jurnalisme tanpa memberi kompensasi kepada media yang memproduksinya.",
      "Dalam gugatan setebal 41 halaman yang diajukan di pengadilan federal di California Utara, Times menuduh SpaceX Super Intelligence, anak perusahaan yang sepenuhnya dimiliki SpaceX, memakai jutaan salinan karya berhak ciptanya tanpa izin untuk melatih chatbot AI Grok. Unit itu sebelumnya dikenal sebagai SpaceXAI, nama yang dipakai TechCrunch dalam laporannya.",
      "Keberadaan teknologi AI generatif dan jurnalisme independen tidak saling meniadakan, bunyi gugatan itu. Sebaliknya, kemampuan chatbot AI menghadirkan jenis layanan mirip berita yang dipromosikan SpaceXAI untuk Grok dan yang dituntut pengguna bergantung pada penyalinan jurnalisme asli yang dibuat manusia.",
      "Penerbit itu berargumen bahwa pelanggaran yang dituduhkan melampaui pelatihan AI. Dengan mengambil dan mengulang artikel berbayar sebagai jawaban atas pertanyaan pengguna, Grok mengurangi insentif pembaca untuk mengunjungi situs Times, tuduh perusahaan itu. Dengan kata lain, chatbot itu dituduh bukan hanya belajar dari jurnalisme Times, tetapi juga menggantikannya di hadapan pembaca.",
      "Gugatan itu memuat beberapa contoh Grok yang diduga mengulang materi berhak cipta, termasuk teks lengkap artikel berbayar dari The Athletic tentang sengketa hukum pemain Philadelphia Phillies, Alec Bohm, dengan orang tuanya. Contoh-contoh semacam itu dipakai untuk menunjukkan bahwa keluaran Grok bisa menyerupai karya asli, bukan sekadar ringkasannya.",
      "Times, yang memperkenalkan paywall digitalnya pada 2011, mengakhiri kuartal ketiga dengan 13,76 juta pelanggan cetak dan digital, menghasilkan pendapatan langganan US$547,5 juta selama periode itu. Perusahaan itu mengatakan memiliki lebih dari 10 juta karya berhak cipta yang terdaftar. Angka-angka itu menunjukkan skala bisnis yang menurut Times dirugikan ketika karyanya dipakai tanpa lisensi.",
      "Jika perusahaan AI bisa begitu saja menyalin karya ini secara gratis, merampas pendapatan yang sangat dibutuhkan penerbit aslinya, organisasi berita tidak akan mampu melakukan investasi besar yang diperlukan untuk membuat dan menerbitkan artikel berita baru yang ekspresif dan asli, dan model bahasa besar pun pada akhirnya tidak akan memiliki karya baru yang mereka butuhkan untuk mendasari jawaban mereka, kata gugatan itu. Pada akhirnya, semua orang akan menderita.",
      "Juru bicara Times mengatakan kepada TheWrap bahwa SpaceXSI telah mencuri jutaan karya berhak cipta mereka tanpa izin atau kompensasi untuk mengoperasikan produk dan layanan AI komersial yang menggantikan jurnalisme Times. Seperti telah mereka tegaskan, ini ilegal dan bukan penggunaan wajar, tetapi SpaceXSI melanjutkan perbuatan salahnya, kata juru bicara itu, seraya menambahkan bahwa Times percaya pada penggunaan AI yang etis dan bertanggung jawab, tetapi keberatan atas pemakaian konten Times yang tidak berlisensi dan melanggar hukum.",
      "Times menuntut ganti rugi uang, perintah tetap terhadap pelanggaran yang dituduhkan, dan perintah pengadilan yang mewajibkan penghancuran model AI serta dataset pelatihan yang memuat materi berhak ciptanya. Tuntutan penghancuran model itu adalah yang paling berat, karena berarti bukan hanya membayar, melainkan juga membongkar sistem yang dibangun di atas data yang dipersoalkan.",
      "SpaceXAI belum menanggapi gugatan itu, dan perwakilan SpaceX tidak segera menjawab permintaan komentar. Latar belakang kepemilikannya sendiri baru berubah tahun ini: SpaceX mengakuisisi perusahaan AI Musk, xAI, pada Februari dalam kesepakatan yang dilaporkan menilai perusahaan itu sebesar US$250 miliar. Bisnis itu berganti nama menjadi SpaceXAI pada Juli dan lagi menjadi SpaceX Super Intelligence pada Oktober.",
      "Gugatan ini bukan yang pertama bagi Times. Surat kabar itu telah mengajukan gugatan serupa terhadap OpenAI, Microsoft, dan Perplexity, dan bulan lalu Times bersama tiga surat kabar lain menggugat Brave Software dalam gugatan terpisah. Polanya menunjukkan strategi yang konsisten: setiap perusahaan AI yang dianggap memakai jurnalisme Times tanpa membayar akan dibawa ke pengadilan.",
      "Pada saat yang sama, penerbit itu juga menunjukkan kesediaan bekerja sama dengan perusahaan AI, menandatangani perjanjian lisensi AI generatif pertamanya dengan Amazon pada Mei 2025, dengan syarat keuangan yang tidak diungkapkan. Kontras itu menjadi inti argumen Times: lisensi tersedia bagi yang mau membayar, sehingga pemakaian tanpa izin bukanlah keharusan teknologi, melainkan pilihan bisnis.",
      "Konteks hukumnya rumit. Untuk melatih model bahasa besar, model itu harus menelan data dalam jumlah ekstrem, dan laboratorium AI besar telah memakai dataset yang mencakup nyaris semua yang diunggah ke internet, termasuk karya berhak cipta. Anthropic pernah digugat karena melatih AI-nya dengan buku yang dibajak secara ilegal dari perpustakaan bayangan, tetapi hakim memutuskan pelatihan Anthropic adalah penggunaan wajar; perusahaan itu tetap diperintahkan membayar penyelesaian hak cipta US$1,5 miliar, tetapi hanya karena pembajakannya.",
      "Bagi industri berita, kasus Grok ini menguji dua hal sekaligus: apakah pelatihan dengan karya berhak cipta melanggar hukum, dan apakah chatbot yang mengulang artikel berbayar adalah pesaing yang tidak sah. Putusan atas keduanya akan menentukan apakah jurnalisme menjadi bahan baku gratis bagi AI, atau sumber daya yang harus dilisensikan seperti yang dilakukan Amazon. Untuk saat ini, SpaceXAI belum berkata apa-apa, dan Times telah menyatakan posisinya dengan jelas di pengadilan.",
    ],
  },
  {
    slug: "nvidia-kesepakatan-rahasia-beijing-bantu-lab-ai-tiongkok",
    judul: "Kesepakatan Rahasia Nvidia dengan Beijing Diduga Bantu Lab AI Tiongkok Kejar Ketertinggalan",
    dek: "Saat dicecar anggota parlemen AS pekan lalu, CEO Nvidia Jensen Huang menyebut kesepakatan itu bukan rahasia melainkan perjanjian non-publik. Laporan CBS News dan TechCrunch mengaitkannya dengan akuisisi Mellanox senilai US$6,9 miliar, dan dengan cara DeepSeek melatih model V3-nya.",
    kategori: "AI",
    sumber: "TechCrunch",
    tanggal: "8 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/07/nvidias-secret-deal-with-beijing-regulators-helped-chinese-ai-labs-catch-up/",
    gambar:
      "https://upload.wikimedia.org/wikipedia/commons/c/c4/Jensen_Huang_%28cropped%29.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Saat dicecar anggota parlemen Amerika Serikat pekan lalu, CEO Nvidia Jensen Huang menjelaskan bahwa kesepakatan tersembunyi antara perusahaannya dan pemerintah Tiongkok bukanlah sebuah rahasia, melainkan perjanjian non-publik. Kini perjanjian itu menjadi sorotan baru, karena diduga berkaitan dengan kemungkinan pelanggaran kontrol ekspor oleh perancang chip terbesar di dunia tersebut.",
      "Akar persoalannya bermula pada 2019, ketika Nvidia ingin membeli Mellanox, perusahaan Israel yang membuat peralatan jaringan supercepat untuk menghubungkan server GPU dalam sebuah standar bernama InfiniBand. Setelah bertahun-tahun memakai peralatan itu di produk-produknya, Nvidia memutuskan mengakuisisi Mellanox dalam kesepakatan senilai US$6,9 miliar.",
      "Regulator antimonopoli Tiongkok tidak akan menyetujui kesepakatan itu kecuali Nvidia menyetujui sejumlah ketentuan non-publik yang dirancang agar perusahaan-perusahaan Tiongkok tetap bisa mengakses teknologi tersebut. Salah satu ketentuan itu menyatakan teknologi kritis Mellanox tidak akan dipindahkan ke Amerika Serikat, tempat regulator AS mungkin bisa mencegah ekspor teknologi jaringannya ke luar negeri.",
      "Kesepakatan itu menjadi penting bagi DeepSeek, laboratorium AI Tiongkok yang pada 2024 membangun pesaing ChatGPT. Ketika model V3 mereka dirilis, momen itu menjadi tonggak besar dalam evolusi model berbobot terbuka, dan peneliti Andrej Karpathy menyebutnya sebagai model kelas frontier yang dilatih dengan anggaran yang sangat kecil.",
      "Kemampuan DeepSeek itu lahir dari keterbatasan. Laboratorium tersebut melatih modelnya dengan biaya kurang dari US$6 juta, memakai chip Nvidia H800, versi H100 yang disetujui untuk diekspor dengan tautan komunikasi yang lebih lambat. Bahkan chip yang sudah diperlemah itu pun dilarang diekspor ke Tiongkok sejak 2023.",
      "Dalam laporan teknis tentang cara mereka membangun DeepSeek V3, para peneliti menjelaskan bagaimana mereka mengonfigurasi sistem jaringan InfiniBand untuk mengimbangi kekurangan bandwidth antar-GPU pada chip H800. Untuk mengimbanginya, setiap node dilengkapi delapan NIC InfiniBand 400G CX7, yang meningkatkan kemampuan scale-out untuk mengurangi defisit bandwidth, tulis mereka.",
      "Rilis V3 pada akhir 2024 itu mengguncang asumsi industri AI. Selama ini laboratorium Barat menganggap model kelas frontier hanya bisa dibangun dengan chip paling canggih dan anggaran besar; DeepSeek menunjukkan model terbuka yang sebanding bisa dilatih dengan biaya kurang dari US$6 juta. Penilaian Karpathy itu banyak dikutip, dan memicu penilaian ulang di seluruh Silicon Valley tentang seberapa besar keunggulan perangkat keras Amerika sebenarnya.",
      "Dengan kata lain, teknologi Mellanox yang tidak dibatasi itu tampaknya memungkinkan laboratorium Tiongkok mengakali pembatasan penjualan chip Nvidia. CBS News pertama kali melaporkan kaitan antara kesepakatan Mellanox dan penggunaan teknologi InfiniBand oleh DeepSeek, sementara Nvidia belum menanggapi permintaan komentar dari TechCrunch.",
      "Namun kesepakatan Mellanox bukan satu-satunya celah dalam rezim kontrol ekspor chip Amerika. Hingga bulan lalu, laboratorium Tiongkok masih bisa mengakses chip AS paling canggih dari jarak jauh, lewat pusat data yang dibangun di Asia Tenggara, khususnya Malaysia. Laporan lain juga menyebut GPU Nvidia canggih mungkin dialihkan dari pembeli yang tampak sah ke pusat data di Tiongkok.",
      "Satu analisis terhadap model-model open-weight Tiongkok terdepan yang diterbitkan bulan lalu menemukan sebagian besar model itu memiliki ciri yang konsisten dengan setidaknya sebagian pelatihan memakai chip canggih Nvidia GB200. Temuan itu memperkuat dugaan bahwa pembatasan ekspor selama ini bocor dari banyak arah sekaligus.",
      "Sorotan terhadap Huang datang beruntun. Pada Kamis, 3 Desember, ia mengakui di bawah sumpah di hadapan Senat AS bahwa komputer berisi chip Nvidia telah diselundupkan ke Tiongkok, sebuah pengakuan yang menjadi berita utama Benedictech pada 6 Desember. Jaksa Agung AS Todd Blanche menilai Nvidia tidak melakukan kejahatan, menurut laporan TechCrunch pada 7 Desember.",
      "Sidang itu sendiri berlangsung lebih dari tiga jam, dengan senator dari kedua partai mengecam Huang. Sebelumnya, pada Kamis, 3 Desember, Huang sudah bersaksi di hadapan Komite Perbankan Senat, tempat ia mengakui penyelundupan chip Nvidia ke Tiongkok. Dua penampilan di Capitol Hill dalam sepekan itu menandai perubahan nada Washington terhadap Nvidia: dari mitra industri yang dibanggakan menjadi perusahaan yang diawasi ketat.",
      "Bagi Washington, pelajaran dari kasus ini bersifat teknis sekaligus politis. Kontrol ekspor yang menargetkan kinerja tiap GPU ternyata bisa diakali lewat jaringan: menggabungkan banyak chip yang lebih lemah menjadi satu klaster besar sangat bergantung pada teknologi interkoneksi, dan justru teknologi itulah yang dibiarkan mengalir lewat kesepakatan 2019.",
      "Bagi Nvidia, taruhannya tidak kecil: setiap pembatasan baru atas teknologi jaringan akan menyentuh lini produk yang selama ini dijual tanpa batasan serupa, dan sorotan Kongres terhadap kesepakatan 2019 itu menunjukkan betapa sulitnya memisahkan bisnis dan geopolitik.",
      "Yang belum terjawab adalah sejauh mana pemerintah AS akan bertindak. Nvidia belum memberikan komentar, dan belum ada dakwaan apa pun yang diumumkan. Namun dengan kesepakatan Mellanox kini terbuka, pertanyaan yang dihadapi Huang bukan lagi apakah perusahaannya melanggar aturan, melainkan apakah aturan itu sejak awal memang bisa ditegakkan.",
    ],
  },
  {
    slug: "tesla-spacex-batal-merger-gagal-sepakat-valuasi",
    judul: "Tesla dan SpaceX Batal Merger, Gagal Sepakat soal Valuasi",
    dek: "Dalam pengajuan terpisah ke SEC pada Senin, 7 Desember, kedua perusahaan Elon Musk itu menyatakan pembicaraan merger dihentikan karena tidak mencapai kesepakatan soal harga. Andai jadi, merger itu akan menjadi yang terbesar dalam sejarah, senilai sekitar US$3,4 triliun.",
    kategori: "Bisnis",
    sumber: "TechCrunch",
    tanggal: "8 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/CRS-9_mission_%2828348649546%29.jpg/1280px-CRS-9_mission_%2828348649546%29.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Tesla dan SpaceX membatalkan pembicaraan merger pada Senin, 7 Desember 2026, setelah kedua perusahaan yang dipimpin Elon Musk itu gagal mencapai kesepakatan mengenai valuasi. Dalam pengajuan terpisah ke regulator sekuritas AS, keduanya menyatakan pembicaraan dihentikan dan komite khusus yang dibentuk untuk menilai merger itu dibubarkan.",
      "Tesla menulis dalam pengajuannya ke Securities and Exchange Commission (SEC) bahwa komite khusus kedua perusahaan telah bernegosiasi mengenai ketentuan kombinasi bisnis yang potensial, namun tidak dapat mencapai kesepakatan mengenai ketentuan itu, termasuk antara lain soal valuasi. SpaceX menyampaikan pernyataan serupa, bahwa para pihak tidak dapat mencapai kesepakatan soal harga dan ketentuan lainnya.",
      "Komite khusus itu dibentuk pada Oktober lalu, dan Musk sendiri yang mengatakan komite tersebut dimaksudkan untuk mengeluarkannya dari pembicaraan antara dewan kedua perusahaan. Musk memang harus mengundurkan diri dari negosiasi karena konflik kepentingan: ia adalah CEO kedua perusahaan sekaligus, sehingga tidak bisa duduk di kedua sisi meja perundingan.",
      "Andai kesepakatan itu tercapai, merger tersebut akan menjadi yang terbesar dalam sejarah korporasi. SpaceX bernilai sekitar US$1,8 triliun, sementara Tesla sekitar US$1,62 triliun; gabungan keduanya akan membentuk perusahaan senilai sekitar US$3,4 triliun, terbesar ketiga di dunia setelah Apple dan Alphabet.",
      "Pasar langsung bereaksi. Saham Tesla anjlok sekitar 10 hingga 12 persen pada Senin pagi, ke kisaran US$367 per saham, sementara saham SpaceX turun sekitar 1 persen ke US$130,64. Penurunan Tesla mencerminkan kekecewaan investor yang selama ini mengharapkan merger itu benar-benar terjadi.",
      "Persoalan harga memang sejak awal menjadi batu sandungan. Analis Yorkville Ives, Dan Ives, menyebut batalnya merger ini sebagai sebuah kejutan, dan menilai Tesla harus dihargai di atas US$475 per saham agar kesepakatan itu layak. Angka itu berarti premi hampir 16 persen di atas harga penutupan Tesla pada Jumat, sekitar US$411, dan para investor serta penasihat meyakini premi sekitar 20 persen atau lebih dibutuhkan untuk mendapatkan dukungan yang cukup.",
      "Sulitnya menyepakati valuasi juga terlihat dari angka-angka kedua perusahaan. Tesla diperdagangkan pada 452 kali laba setahun terakhirnya, jauh di atas rata-rata S&P 500 yang berada di 23 kali laba. Sementara itu, margin operasi SpaceX pada kuartal III lebih dari tujuh kali lipat margin Tesla, yang pendapatannya pada kuartal itu sebesar US$28,05 miliar dan praktis tidak berubah dari tahun sebelumnya.",
      "Struktur kepemilikan Musk menambah rumit negosiasi. Ia hanya mengendalikan 20 persen hak suara Tesla, tetapi menguasai 80 persen suara SpaceX. Pemegang saham Tesla pun mungkin tidak menyetujui merger yang mereka anggap meremehkan nilai saham mereka, sementara investor SpaceX mempertanyakan apakah manfaat penggabungan sepadan dengan biaya raksasanya.",
      "Di balik angka-angka itu, merger ini sebenarnya soal arah masa depan kedua perusahaan. Musk memosisikan keduanya sebagai pemain besar AI: gabungan itu akan menyatukan bisnis AI, roket, semikonduktor, infrastruktur cloud, pusat data, dan telekomunikasi SpaceX dengan manufaktur otomotif, jaringan Supercharger, teknologi kendaraan otonom, robotika, dan energi Tesla.",
      "Bagi Tesla, merger itu bukan sekadar soal ukuran perusahaan. Rencana robot humanoid Optimus dan layanan robotaxi Tesla berjalan di atas daya komputasi AI, dan kesepakatan dengan SpaceX akan menempatkan lebih banyak daya komputasi itu di bawah satu atap. Tanpa merger, Tesla harus membangun atau membeli daya komputasi itu sendiri, di tengah persaingan merebut chip dan talenta AI yang semakin ketat.",
      "Musk sendiri sempat berupaya mendorong merger itu selesai sebelum Natal, menurut laporan CNBC. Namun Ives menilai harga selalu menjadi masalah, dan meski ia masih percaya kesepakatan itu bisa terjadi suatu hari nanti, untuk saat ini jelas batal. Analis RBC Capital, Tom Narayan, melihat sisi baiknya: hasil ini menunjukkan pemegang saham dan dewan Tesla yakin saham itu bernilai premi yang signifikan.",
      "Batalnya merger ini juga menjadi kelanjutan dari kabar pekan lalu, ketika pemegang saham Tesla menyetujui paket kompensasi senilai US$158,4 miliar untuk Musk, sementara Tesla menghentikan produksi Model S dan Model X. Musk mengarahkan Tesla ke babak baru kecerdasan buatan dan robotika, dan merger dengan SpaceX sedianya menjadi langkah terbesar dalam arah itu.",
      "SpaceX sendiri relatif tidak terguncang. Sahamnya hanya turun sekitar 1 persen, dan dalam pengajuannya perusahaan itu menyatakan akan terus fokus menjalankan strategi dan misi mandirinya. Dengan margin operasi kuartal III yang lebih dari tujuh kali lipat margin Tesla, SpaceX kemungkinan akan menjadi mitra senior dalam kesepakatan apa pun, dan Tesla menjadi mitra junior.",
      "Untuk saat ini, kedua perusahaan tetap berjalan sendiri-sendiri. SpaceX menyatakan akan terus fokus menjalankan strategi dan misi mandirinya, sementara Tesla harus membuktikan bahwa taruhan AI dan robotikanya bisa berdiri tanpa payung raksasa SpaceX. Pintu merger itu belum tertutup rapat, tetapi untuk pertama kalinya pasar tahu harganya: lebih dari US$475 per saham Tesla, atau tidak sama sekali.",
    ],
  },
  {
    slug: "doordash-bobol-data-273-juta-pengguna-termasuk-alamat-rumah",
    judul: "Data 273 Juta Pengguna DoorDash Bocor, Termasuk Alamat Rumah Mereka",
    dek: "Layanan pemberitahuan kebocoran Have I Been Pwned memuat 273,9 juta alamat email unik dari serangan November lalu. Data yang dicuri mencakup nama, email, nomor telepon, dan alamat pengantaran, yang bagi kebanyakan orang berarti alamat rumah.",
    kategori: "Keamanan",
    sumber: "TechCrunch",
    tanggal: "8 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Fast_Food_Delivery_Men_%2850175567776%29.jpg/1280px-Fast_Food_Delivery_Men_%2850175567776%29.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Kebocoran data DoorDash ternyata jauh lebih besar dari perkiraan semula. Layanan pemberitahuan kebocoran Have I Been Pwned (HIBP) memuat sekitar 273,9 juta alamat email unik dari serangan yang dialami perusahaan pesan-antar makanan itu pada November lalu, dan angka itu diumumkan pada Senin, 7 Desember 2026.",
      "Data yang dicuri mencakup nama, alamat email, nomor telepon, serta lokasi dan alamat pengantaran pelanggan. Bagi kebanyakan orang, alamat pengantaran itu adalah alamat rumah atau kantor mereka, sehingga kebocoran ini dinilai sangat sensitif: alamat rumah bukan informasi yang bisa diganti seperti kata sandi.",
      "Menurut HIBP, yang dijalankan peneliti keamanan Troy Hunt, layanan itu memperoleh salinan data curian dari serangan pada November tersebut. DoorDash pertama kali mengumumkan serangan itu lewat halaman pusat bantuan, dan menyebut penyerang menggunakan perkakas AI untuk mengakses informasi pengguna dengan mengeksploitasi kerentanan yang tidak dijelaskan secara rinci.",
      "Serangan itu berlangsung selama lebih dari sebulan. Menurut laporan sebelumnya, para penyerang telah mengintai sistem DoorDash sejak 22 Oktober hingga 25 November 2026. DoorDash menyatakan mendeteksi akses tak sah itu pada November, lalu memblokir penyerang dan memperbaiki sistem yang terdampak, sebelum mengungkapkannya ke publik sekitar 3-4 Desember.",
      "Kelompok yang menamakan diri The Cabal mengklaim bertanggung jawab atas serangan tersebut. Kelompok itu merilis sampel berisi 6,9 juta baris data konsumen dan mengklaim sampel itu bagian dari korpus lebih dari 300 juta baris. HIBP kemudian menerima koleksi 274 juta alamat email unik yang diduga berasal dari serangan itu.",
      "Have I Been Pwned memuat dataset itu pada 7 Desember, dan mencatat tanggal kebocoran pada Oktober 2026. Layanan itu memperoleh salinan data yang diduga berasal dari serangan tersebut setelah kelompok The Cabal merilis sampelnya. DoorDash sendiri belum mengonfirmasi angka HIBP, dan ketika ditanya apakah perusahaan itu membantah angka tersebut, seorang juru bicara tidak menjawab.",
      "Dari 273,9 juta alamat email itu, 56 persen sudah ada di basis data HIBP dari kebocoran-kebocoran sebelumnya, yang berarti sekitar 120 juta alamat merupakan tambahan baru bagi layanan tersebut. Angka itu menunjukkan betapa luasnya jangkauan serangan ini, bahkan di antara layanan yang sudah terbiasa mencatat kebocoran besar.",
      "Jumlah itu terlihat janggal jika dibandingkan dengan skala bisnis DoorDash, yang hanya memiliki sekitar 56 juta pelanggan reguler. Penjelasannya: angka HIBP menghitung alamat email unik, bukan jumlah korban perorangan, dan bisa mencakup akun lama atau tidak aktif. DoorDash sendiri belum mengonfirmasi jumlah korban dan hanya menyebut yang terdampak adalah sebagian pelanggan dan kurir yang disebut Dasher.",
      "Ada kabar baik yang terbatas: menurut DoorDash, kata sandi, data kartu pembayaran, nomor identitas yang dikeluarkan pemerintah, dan informasi surat izin mengemudi tidak ikut diakses. Data yang bocor sebagian besar adalah data kontak dan pengantaran, bukan kredensial keuangan.",
      "DoorDash menyatakan telah menutup akses tak sah dan memperbaiki sistem yang terdampak, tetapi perusahaan itu tidak menjelaskan kerentanan apa yang dieksploitasi atau bagaimana perkakas AI dipakai dalam serangan tersebut. Tanpa rincian itu, pengguna dan perusahaan lain sulit menilai apakah serangan serupa bisa menimpa mereka.",
      "Meski begitu, kombinasi nama, email, nomor telepon, dan alamat rumah membuat data ini sangat berguna bagi penipu. Pesan phishing yang menyebut nama dan alamat asli korban jauh lebih meyakinkan daripada pesan massal biasa, dan nomor telepon yang bocor bisa dipakai untuk membajak proses pemulihan akun di layanan lain.",
      "Risiko lain datang dari nomor telepon. Nomor telepon kini menjadi kanal pemulihan untuk belasan akun lain, dan nomor yang melekat pada nama membuat setiap pesan teks berikutnya lebih meyakinkan. Bagi korban, langkah paling praktis adalah mengaktifkan autentikasi dua faktor di akun-akun penting dan tidak mengklik tautan dari pesan yang mengaku dari DoorDash.",
      "Ini bukan kebocoran pertama DoorDash. Pada 2019, perusahaan itu mengungkapkan insiden yang mencuri 4,9 juta catatan milik pelanggan, pekerja, dan merchant, dan pengungkapannya dilakukan hampir setahun setelah kejadian. Kali ini skalanya lebih dari 50 kali lipat, tetapi datanya beredar hanya dalam hitungan minggu setelah serangan.",
      "Bagi pengguna, langkah yang disarankan adalah memeriksa alamat email mereka di Have I Been Pwned dan mewaspadai pesan yang tidak diminta: notifikasi pengantaran palsu, tawaran pengembalian dana, dan permintaan verifikasi akun. DoorDash menyatakan akses tak sah sudah ditutup dan sistem yang terdampak sudah diperbaiki, tetapi data yang sudah beredar tidak bisa ditarik kembali.",
      "Kasus ini juga menjadi penanda zaman: serangan berbantuan AI kini menjadi cara kerja yang nyata. TechCrunch mencatat perkakas penetrasi sumber terbuka yang memakai model AI untuk memburu kerentanan semakin umum tahun ini, dan DoorDash menjadi contoh paling besar sejauh ini tentang apa yang bisa dilakukan perkakas semacam itu ketika menemukan celah.",
    ],
  },
  {
    slug: "openai-anthropic-temukan-celah-kriptografi-internet",
    judul: "OpenAI dan Anthropic Akui Model AI Mereka Temukan Celah di Kriptografi Internet",
    dek: "Dalam pernyataan bersama pada 5 Desember, kedua lab AI itu mengonfirmasi model mereka yang belum dirilis menemukan kelemahan pada matematika yang melindungi internet — namun menegaskan temuan itu bukan ancaman langsung bagi publik. Migrasi ke kriptografi pascakuantum dipercepat ke paruh pertama 2027.",
    kategori: "Keamanan",
    sumber: "TechCrunch",
    tanggal: "7 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Padlock_with_chain.jpg/1280px-Padlock_with_chain.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "OpenAI dan Anthropic mengonfirmasi bahwa model kecerdasan buatan mereka yang belum dirilis menemukan kelemahan pada sebagian kriptografi yang melindungi internet. Dalam pernyataan bersama yang diterbitkan pada Sabtu, 5 Desember 2026, kedua perusahaan itu menyatakan para peneliti mereka secara terpisah menemukan kelemahan tersebut dalam beberapa bulan terakhir saat menguji model-model yang belum dirilis — dan menegaskan temuan itu bukan ancaman langsung bagi publik.",
      "Kelemahan itu, menurut kedua perusahaan, terletak pada matematika yang mendasarinya dan selalu ada. Artinya, kelemahan tersebut bukan celah baru yang diciptakan oleh AI, melainkan sifat matematis yang selama ini tidak disadari. Kedua perusahaan juga menegaskan temuan itu tidak memengaruhi standar kriptografi pascakuantum yang diterbitkan Institut Standar dan Teknologi Nasional (NIST) Amerika Serikat pada 2024, karena standar tersebut bertumpu pada prinsip matematika yang berbeda.",
      "Pernyataan bersama ini adalah penjelasan langsung pertama dari kedua perusahaan atas peringatan pemerintah Amerika Serikat awal pekan ini. Pada 2 Desember, Badan Keamanan Nasional (NSA) bersama lembaga keamanan lain merilis pernyataan yang merujuk pada kemajuan terbaru dalam Super Intelligence — istilah yang dipakai pemerintahan Trump untuk kecerdasan buatan — dan mendesak percepatan perpindahan ke teknologi yang tahan terhadap komputer kuantum. Pernyataan itu menyebut kemajuan tersebut tidak menghadirkan ancaman langsung dan meluas terhadap kriptografi yang ada.",
      "OpenAI dan Anthropic menyatakan mereka segera melaporkan temuan itu kepada pemerintah Amerika Serikat dan berkonsultasi erat dengan para pejabat mengenai apa yang boleh diungkapkan dan kapan. Kami sangat mendukung seruan pemerintah untuk mempercepat perpindahan ke kriptografi pascakuantum — standar baru itu bertumpu pada prinsip matematika berbeda yang tidak memiliki kelemahan yang sama, tulis kedua perusahaan dalam pernyataan tersebut.",
      "Kedua perusahaan juga mengumumkan percepatan jadwal migrasi sistem mereka sendiri ke kriptografi pascakuantum. Jika sebelumnya migrasi itu direncanakan selesai dalam beberapa tahun ke depan, kini targetnya dimajukan ke paruh pertama 2027, dengan sistem-sistem kritis diselesaikan lebih awal. Langkah ini sejalan dengan desakan NSA agar sistem keamanan nasional beralih ke algoritma pascakuantum sesegera mungkin.",
      "Pertemuan gugus tugas AI Gedung Putih pada Kamis, 3 Desember, juga sempat menyinggung temuan ini. Menurut laporan Semafor, para pejabat dalam pertemuan itu menyatakan kelemahan kriptografi yang baru terungkap tersebut saat ini bukan ancaman langsung. Pertemuan itu sendiri menghasilkan tenggat audit keamanan AI bagi enam lab terbesar — termasuk OpenAI dan Anthropic — sehingga dua kabar besar akhir pekan ini sebenarnya berasal dari ruangan yang sama.",
      "Meski begitu, banyak hal yang sengaja tidak diungkapkan. Kedua perusahaan tidak menyebut algoritma mana yang terdampak, dan menyatakan telah membatasi akses terhadap temuan tersebut, memperketat keamanan di sekitar model-model mereka yang paling canggih, serta tidak mempublikasikan metode maupun lini masa penemuan secara persis. Mereka juga menambahkan pengaman agar model AI mereka tidak membantu mengembangkan serangan baru terhadap kriptografi yang banyak digunakan.",
      "Temuan ini juga ditegaskan tidak berkaitan dengan makalah kriptografi lattice yang diterbitkan Anthropic pada awal Desember. Pada 30 November, Anthropic menyatakan sebuah model Claude yang belum dirilis mampu menyelesaikan persoalan matematika dalam ML-KEM dan ML-DSA — dua standar pascakuantum NIST — dan pengumuman itu memicu rangkaian respons dari lembaga pemerintah dan vendor teknologi besar.",
      "Pasar kripto ikut terguncang oleh kabar ini. Bitcoin jatuh ke kisaran US$41.000 pada Sabtu, turun dari level di atas US$59.000 sebelum peringatan pemerintah, dan diperdagangkan di sekitar US$43.900 pada Minggu. Penurunan itu mencerminkan kekhawatiran investor bahwa keamanan yang menopang aset digital — dan sebagian besar internet — ternyata lebih rapuh dari yang diperkirakan.",
      "NSA dalam pengumumannya pada 2 Desember juga memaparkan langkah-langkah yang dapat diikuti organisasi untuk mengatasi risiko ini. OpenAI dan Anthropic dalam pernyataan mereka mencatat bahwa lab-lab Amerika bukan satu-satunya yang melakukan riset semacam ini, dan bahwa organisasi dapat mengatasi risiko dengan mengikuti langkah-langkah yang telah digariskan NSA. Pesan itu ditujukan untuk meredam kepanikan: kerentanan ini sudah lama ada, dan jalur perbaikannya — standar pascakuantum NIST — sudah tersedia.",
      "Di luar pasar, perhatian kini tertuju pada tindak lanjut dari para pembuat peramban dan operator infrastruktur. Tim keamanan Chrome menyatakan mulai 15 Maret 2027 peramban itu berencana berhenti memercayai otoritas sertifikat yang memakai kunci ECDSA P-256, sementara Mozilla menyebut 52 persen jabat tangan TLS di Firefox sudah memakai pertukaran kunci hibrida yang menggabungkan kriptografi klasik dan pascakuantum. Angka-angka itu menunjukkan migrasi sebenarnya sudah berjalan — pengumuman akhir pekan ini hanya mempercepatnya.",
      "Bagi publik, pesan kuncinya tetap seperti yang disampaikan kedua perusahaan: belum ada ancaman langsung, tetapi jam terus berdetak. Organisasi yang belum memulai migrasi ke standar pascakuantum kini punya tenggat yang lebih jelas — paruh pertama 2027 — dan contoh dari dua lab AI terbesar bahwa penundaan bertahun-tahun bukan lagi pilihan.",
    ],
  },
  {
    slug: "youtube-coret-lagu-ai-penuh-dari-pembayaran-langganan",
    judul: "YouTube Coret Lagu yang Sepenuhnya Dibuat AI dari Pembayaran Langganan",
    dek: "Mulai bergulir sejak 4 Desember, lagu yang sepenuhnya dihasilkan AI tidak lagi mendapat bagian dari royalti langganan YouTube Premium dan YouTube Music. Lagu-lagu itu tetap bisa tayang dan memperoleh pendapatan iklan.",
    kategori: "Bisnis",
    sumber: "TechCrunch",
    tanggal: "7 Des 2026",
    urlSumber:
      "https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/YouTube_HQ_1.JPG/1280px-YouTube_HQ_1.JPG",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "YouTube mengumumkan pada Jumat, 4 Desember 2026, bahwa lagu yang sepenuhnya dibuat oleh kecerdasan buatan tidak lagi mendapat bagian dari pembayaran langganan. Perubahan itu diumumkan dalam tulisan blog oleh Waleed Diab, kepala global pengembangan bisnis musik rekaman YouTube, dan saat ini sedang digulirkan ke seluruh platform.",
      "Ketika penggemar membayar langganan musik di YouTube, uang itu seharusnya bermanfaat bagi orang-orang yang membuat musik, tulis Diab. Karena itu, lagu yang masuk kategori fully AI — sepenuhnya dihasilkan AI — dikeluarkan dari pembagian royalti langganan YouTube Premium dan YouTube Music. Lagu-lagu itu tetap bisa tayang di platform, dan menurut Diab masih bisa memperoleh pendapatan iklan dari layanan yang didukung iklan.",
      "Langkah ini adalah garis batas baru dalam perdebatan soal musik AI, tetapi bukan larangan. YouTube tidak menghapus lagu AI dan tidak melarang pengunggahannya; perusahaan itu hanya memutus aliran uang langganan ke lagu-lagu tersebut. Kepala eksekutif YouTube Neal Mohan menyampaikan pesan yang sama di media sosial: langganan seharusnya menguntungkan para pembuat musik, dan perusahaan menempatkan artis manusia di urutan pertama dalam rekomendasi.",
      "Bersamaan dengan perubahan pembayaran, YouTube mulai menggulirkan alat pendeteksi kemiripan suara nyanyian. Alat ini memindai platform untuk menemukan lagu hasil AI yang meniru suara nyanyian seorang artis. Artis yang terdaftar dalam program ini beserta perwakilannya dapat meminta penghapusan lagu yang meniru suara mereka — perluasan dari alat pendeteksi kemiripan wajah yang sudah dipakai untuk video.",
      "YouTube juga memperkenalkan label untuk menjelaskan peran AI dalam sebuah lagu. Sistem ini membagi lagu ke dalam tiga tingkat: Fully Gen AI untuk lagu yang seluruhnya dibuat AI, Partly Gen AI untuk lagu yang memadukan unsur AI dengan sentuhan manusia, dan No Gen AI untuk lagu yang dibuat dengan perangkat produksi standar, termasuk Auto-Tune. Hanya tingkat pertama — Fully Gen AI — yang kehilangan pembayaran langganan.",
      "Cara penentuan label ini bertumpu pada deklarasi dari mitra musik. YouTube meminta label dan distributor menyatakan, lagu demi lagu, apakah sebuah trek dibuat sepenuhnya, sebagian, atau tanpa AI generatif. Jika mitra tidak menyatakan apa pun, YouTube dapat menentukannya sendiri. Sistem ini berarti keputusan tentang siapa yang dibayar sebagian bergantung pada data yang diisi industri itu sendiri — dan pada sistem deteksi YouTube.",
      "Rekomendasi YouTube pun diubah: platform itu menyatakan rekomendasinya akan lebih mengutamakan musik berkualitas yang dibuat manusia dan mengurangi penyebaran lagu AI berkualitas rendah. Dengan kata lain, lagu AI tidak hanya kehilangan uang langganan, tetapi juga berpotensi kehilangan jangkauan.",
      "Pengumuman ini disampaikan Mohan melalui media sosial pada 4 Desember, bersamaan dengan tulisan blog Diab. Mohan menulis bahwa YouTube mulai menggulirkan teknologi yang membantu artis yang terdaftar beserta perwakilannya menemukan lagu hasil AI yang meniru suara nyanyian mereka. Perluasan ini menuntaskan rencana yang sudah dinyatakan YouTube sepanjang 2026 untuk membawa pendeteksi kemiripan ke ranah audio, setelah sebelumnya alat serupa hanya bekerja untuk wajah di video.",
      "Industri musik menyambut langkah ini. Michael Nash, wakil presiden eksekutif dan kepala digital Universal Music Group, menyebutnya langkah yang sangat berarti. Artis Daddy Yankee dan Jonathan Strauss, kepala eksekutif Create Music Group, juga menyampaikan dukungan. Mustafa Suleyman dari Microsoft AI menambahkan pada 6 Desember bahwa langkah itu melindungi penghasilan manusia — dan mempertanyakan di mana lagi prinsip yang sama seharusnya diterapkan.",
      "YouTube bukan satu-satunya platform yang bergerak. Tidal sudah mengecualikan lagu yang sepenuhnya dibuat AI dari royalti sejak Juni, dan pada 24 November mengumumkan larangan yang berlaku mulai 9 Desember: lagu-lagu itu akan dihapus dari katalog dan distributor tidak lagi dapat mengirimkannya. YouTube memilih langkah yang lebih lunak — memutus uang, bukan menghapus lagu — tetapi arahnya sama.",
      "Meski demikian, banyak hal yang belum dijelaskan. YouTube tidak merinci bagaimana perusahaan menentukan sebuah lagu sepenuhnya AI, tidak menyebut berapa banyak lagu yang terdampak, dan tidak memberi tanggal penyelesaian pengguliran. Tidak ada angka dalam pengumuman itu — tidak ada jumlah lagu, tidak ada perkiraan uang yang akan berpindah ke artis manusia.",
      "Ketidakjelasan itu adalah ujian sesungguhnya dari kebijakan ini. Jika definisi fully AI diserahkan pada label yang diisi sendiri oleh label dan distributor, atau pada sistem deteksi otomatis, keputusan tentang siapa yang dibayar akan bergantung pada sistem yang belum teruji. YouTube sendiri belum memberi angka apa pun — dan sampai angka itu ada, sulit menilai seberapa besar uang yang benar-benar berpindah. Untuk saat ini, yang pasti adalah pesannya: di YouTube, musik yang sepenuhnya dibuat mesin masih boleh didengar — tetapi tidak lagi dibayar dari uang langganan.",
    ],
  },
  {
    slug: "sbi-holdings-suntik-us270-juta-ke-ajaib",
    judul: "SBI Holdings Suntik US$270 Juta ke Ajaib, Raih 20 Persen Saham",
    dek: "Investasi raksasa keuangan Jepang itu menjadi salah satu penggalangan dana teknologi terbesar di Indonesia sejak 2022 dan berpotensi mengangkat valuasi Ajaib melampaui status unicorn yang diraih pada 2021.",
    kategori: "Startup",
    sumber: "Technologue.id",
    tanggal: "7 Des 2026",
    urlSumber:
      "https://technologue.id/ekosistem-startup-indonesia-2026",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Jakarta_Panorama.jpg/1280px-Jakarta_Panorama.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "SBI Holdings menyuntikkan dana US$270 juta ke Ajaib untuk memperoleh 20 persen saham perusahaan teknologi keuangan asal Indonesia itu. Transaksi yang diumumkan pekan ini menjadi salah satu penggalangan dana teknologi terbesar di Indonesia sejak 2022 dan berpotensi mendorong valuasi Ajaib melampaui capaian status unicorn yang diraih pada 2021.",
      "Kerja sama ini menggabungkan dua kekuatan yang saling melengkapi. Ajaib membawa basis pengguna ritel muda dan lisensi keuangan lokal, sementara SBI Holdings — raksasa jasa keuangan Jepang — membawa infrastruktur penyelesaian transaksi. Kombinasi itu diarahkan untuk memanfaatkan pertumbuhan aset digital domestik, yang telah mencatat 22,7 juta investor kripto terdaftar di bawah pengawasan regulator OJK.",
      "Selain mendukung ekspansi, kolaborasi itu membuka peluang transaksi kripto lintas negara, termasuk kemungkinan integrasi stablecoin berbasis yen. Jika terealisasi, pengguna di Indonesia dan Jepang bisa bertransaksi aset digital dengan penyelesaian yang lebih cepat dan murah — sebuah jembatan antara dua pasar yang selama ini berjalan terpisah.",
      "Ajaib sendiri adalah aplikasi investasi yang meraih status unicorn pada 2021, di masa ketika aplikasi investasi ritel tumbuh pesat di Indonesia. Masuknya SBI sebagai pemegang 20 persen saham menandai babak baru bagi perusahaan itu: dari startup yang tumbuh dari pasar ritel domestik menjadi bagian dari jaringan keuangan regional yang menghubungkan Indonesia dan Jepang.",
      "Investasi ini juga mencerminkan pergeseran yang lebih luas di ekosistem startup Indonesia: dari strategi pertumbuhan agresif menuju kepatuhan yang lebih kuat dan pembangunan infrastruktur jangka panjang. Setelah bertahun-tahun mengejar pengguna dengan bakar uang, perusahaan teknologi kini dinilai dari daya tahan, profitabilitas, dan kepatuhan terhadap regulasi.",
      "Pergeseran yang sama terlihat pada GoTo. Morgan Stanley mengambil 5,16 persen saham GoTo melalui transaksi di pasar negosiasi dengan harga Rp23 per saham, senilai US$4,9 juta. Perusahaan itu juga menghadapi perubahan struktur organisasi setelah Wakil Direktur Utama Catherine Hindra Sutjahyo mengundurkan diri pada 28 Agustus, setelah membangun ekosistem layanan on-demand perusahaan sejak 2017.",
      "Kinerja operasional GoTo sendiri menunjukkan perbaikan. Pada kuartal kedua, perusahaan membukukan laba bersih dan EBITDA yang disesuaikan sebesar Rp1 triliun, dan manajemen tetap menargetkan EBITDA yang disesuaikan hingga Rp3,4 triliun untuk setahun penuh. Tekanan di pasar modal — termasuk potensi keluarnya GoTo dari indeks MSCI — belum meredam perbaikan di dalam perusahaan.",
      "Di sektor kendaraan listrik, Electrum — perusahaan patungan TBS Energi Utama dan GoTo — mencatat EBITDA positif pada semester pertama 2026. Pendapatan perusahaan meningkat 184 persen, sedangkan kerugian bersih menyusut 83 persen dibandingkan periode sebelumnya, didukung perluasan jaringan penukaran baterai dan armada yang telah mencapai hampir 14.000 unit.",
      "Latar ekonomi makro turut menopang. Ekonomi Indonesia tumbuh 5,29 persen secara tahunan pada kuartal kedua 2026, dengan produk domestik bruto mencapai Rp6.552,1 triliun berdasarkan harga berlaku. Pada semester pertama 2026, ekonomi tumbuh 5,45 persen, dengan Pulau Jawa tetap menjadi pusat perekonomian lewat kontribusi 56,47 persen terhadap PDB nasional.",
      "SBI sendiri bukan pemain baru di Indonesia. Unit SBI Holdings dari Jepang juga tengah membahas investasi pada Durianpay, penyedia infrastruktur pembayaran B2B yang mencatat total volume pembayaran lebih dari US$5,5 miliar sepanjang 2025 dan membukukan laba penuh pertamanya. JULO, platform kredit digital berizin OJK, juga mendapatkan pendanaan baru dengan partisipasi Saratoga Investama Sedaya, setelah menyalurkan lebih dari US$1,7 miliar secara kumulatif hingga akhir 2025. Pola ini menunjukkan investor Jepang kini masuk ke infrastruktur keuangan Indonesia secara berlapis — bukan lewat satu perusahaan saja.",
      "Di tingkat regional, 500 Global menghentikan kendaraan investasi khusus Asia Tenggara dan memilih menyalurkan pendanaan startup regional melalui dana global utamanya. Perubahan strategi itu dilakukan untuk meningkatkan fleksibilitas modal di tengah terbatasnya peluang keluar bagi investor. Akibatnya, startup lokal harus bersaing langsung dengan perusahaan dari berbagai negara untuk memperoleh alokasi dana, sementara minat investor semakin terarah pada teknologi yang membutuhkan modal besar, kecerdasan buatan, dan infrastruktur digital.",
      "Kombinasi ketiga kabar ini — investasi SBI ke Ajaib, perbaikan kinerja GoTo, dan laba Electrum — menunjukkan ekosistem yang sedang berubah watak. Uang besar masih masuk, tetapi tidak lagi untuk membiayai pertumbuhan dengan segala cara: investor kini membayar untuk infrastruktur, kepatuhan, dan jalur menuju laba. Bagi startup Indonesia, pertanyaannya bukan lagi seberapa cepat mereka tumbuh, melainkan seberapa kuat fondasi yang mereka bangun.",
      "Bagi Ajaib, ujian berikutnya adalah menunaikan janji kemitraan ini: mengubah modal SBI menjadi produk lintas negara yang nyata, bukan sekadar pengumuman. Integrasi stablecoin berbasis yen, jika berjalan, akan menjadi bukti pertama bahwa investasi ini lebih dari sekadar suntikan dana — dan menjadi penanda bahwa startup Indonesia kini bersaing di panggung infrastruktur keuangan regional, bukan hanya memperebutkan pengguna di dalam negeri.",
    ],
  },
  {
    slug: "gedung-putih-tetapkan-tenggat-audit-keamanan-ai-enam-lab",
    judul:
      "Gedung Putih Tetapkan Tenggat Audit Keamanan AI untuk Enam Lab Terbesar",
    dek: "Enam perusahaan AI terbesar — SpaceX, Google, Meta, Nvidia, OpenAI, dan Anthropic — harus membentuk tim keamanan internal dan menunjuk auditor eksternal paling lambat 31 Desember 2026. Komite kepatuhan dewan menyusul pada 31 Januari 2027.",
    kategori: "AI",
    sumber: "Benzinga",
    tanggal: "6 Des 2026",
    urlSumber:
      "https://www.tradingview.com/news/benzinga:6e97d5676094b:0-trump-ai-task-force-sets-2-key-deadlines-for-big-tech-on-safety-and-compliance-updated/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/South_facade_of_the_White_House%2C_Washington_DC%2C_as_seen_from_the_Washington_Monument.jpg/1280px-South_facade_of_the_White_House%2C_Washington_DC%2C_as_seen_from_the_Washington_Monument.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Gedung Putih menetapkan tenggat pertama bagi enam perusahaan AI terbesar Amerika Serikat untuk membuktikan bahwa model-model mereka diawasi dengan benar. Dalam pertemuan pada Kamis, 3 Desember 2026, gugus tugas AI pemerintahan Trump menyepakati bahwa setiap perusahaan harus membentuk tim keamanan internal dan menunjuk auditor eksternal paling lambat 31 Desember 2026. Kesepakatan ini adalah langkah pertama yang memberi tanggal konkret pada pakta keamanan sukarela yang ditandatangani para pemimpin perusahaan itu pada September lalu.",
      "Enam perusahaan yang terikat kesepakatan ini adalah SpaceX, Google, Meta, Nvidia, OpenAI, dan Anthropic. Pertemuan dipimpin Direktur Intelijen Nasional Jay Clayton, yang mengetuai gugus tugas tersebut bersama empat wakil ketua. Menurut laporan Semafor yang pertama kali mengungkap tenggat ini, mengutip seorang pejabat pemerintahan, Gedung Putih kemudian mengonfirmasi pertemuan tersebut dan menyatakan perusahaan-perusahaan itu menegaskan kembali komitmen mereka pada kontrol keamanan internal, tim pemantau, audit eksternal, dan pengawasan dewan yang independen.",
      "Tenggat 31 Desember mencakup tiga hal: membentuk tim keamanan internal, menunjuk auditor eksternal untuk memantau keamanan model, dan mempublikasikan peta jalan beserta jadwal untuk kontrol teknis internal. Satu bulan kemudian, pada 31 Januari 2027, komite independen di dewan direksi masing-masing perusahaan harus bertemu untuk meninjau kepatuhan terhadap pakta, dan standar minimum untuk kontrol internal harus sudah diberlakukan.",
      "Paket ini merupakan kelanjutan dari White House Accord on Super Intelligence, dokumen sekitar 300 kata yang ditandatangani Presiden Donald Trump bersama para pemimpin enam perusahaan pada 29 September 2026. Pakta itu meminta setiap perusahaan menjalankan empat lapis pengamanan: kontrol internal yang mengawasi model, tim internal yang memeriksa apakah kontrol itu bekerja, auditor luar yang menilainya, dan komite dewan independen yang mengawasi prosesnya serta memastikan masalah diperbaiki. Namun pakta tersebut tidak menetapkan tanggal pelaksanaan — kekosongan yang baru diisi oleh pertemuan 3 Desember.",
      "Penting untuk dicatat bahwa kesepakatan ini tetap bersifat sukarela dan tidak mengikat secara hukum. Semafor dan Bloomberg sama-sama menekankan bahwa tidak ada denda atau sanksi bagi perusahaan yang melewatkan tenggat; konsekuensinya bersifat reputasional. Pemerintahan bertaruh bahwa perhatian presiden, posisi Clayton sebagai ketua, dan tekanan antar pesaing sudah cukup untuk membuat perusahaan bergerak — sebuah pendekatan yang menempatkan pengawasan publik, bukan penegakan hukum, sebagai alat utama.",
      "Sejumlah hal masih belum jelas. Semafor melaporkan bahwa definisi lengkap tentang ‘bidang kritis’ yang harus dipantau dalam kontrol internal belum dirumuskan, meski pakta itu sendiri menyebut keamanan siber, biosecurity, dan ancaman kimia sebagai bidang yang perlu diawasi selama model dilatih dan digunakan. Laporan itu juga tidak menjelaskan bagaimana auditor eksternal akan dipilih. Komunikasi dengan perusahaan-perusahaan tersebut akan berjalan melalui Frontier Model Forum, kelompok industri yang sudah ada, sehingga pemerintah tidak perlu membuka jalur terpisah ke setiap perusahaan.",
      "Gugus tugas itu sendiri masih muda. Clayton mengumumkan pembentukannya pada 4 Oktober 2026, pertemuan pertamanya digelar 15 Oktober, dan ia bekerja dalam jendela 120 hari untuk melaporkan risiko dan peluang AI. Dalam bulan yang sama, Gedung Putih juga mendorong perusahaan-perusahaan itu untuk mengungkapkan insiden keamanan. Pertemuan 3 Desember juga menyinggung temuan kerentanan kriptografi yang baru-baru ini diungkap, yang menurut para pejabat tidak menimbulkan ancaman langsung saat ini.",
      "Bagi industri, tenggat ini adalah ujian pertama apakah pengawasan sukarela bisa berjalan tanpa undang-undang. Para pendukungnya menilai jadwal yang jelas memberi investor, regulator, dan masyarakat sipil daftar periksa untuk menilai kepatuhan. Para pengkritiknya mencatat bahwa tanpa sanksi, perusahaan bisa saja memenuhi tenggat di atas kertas — membentuk tim dan menunjuk auditor — tanpa mengubah cara model-model paling kuat itu dibangun dan digunakan. Jawabannya baru terlihat pada 31 Desember, ketika perusahaan-perusahaan itu harus menunjukkan tim, auditor, dan peta jalan mereka.",
      "Di balik tenggat ini ada struktur gugus tugas yang dipimpin Clayton bersama empat wakil ketua: Ketua FTC Andrew Ferguson, kepala teknologi Pentagon Emil Michael, dan Direktur Office of Personnel Management Scott Kupor, bersama satu wakil ketua lainnya. Menurut firma hukum Crowell & Moring, gugus tugas ini wajib melaporkan risiko dan peluang AI dalam waktu 120 hari sejak dibentuk. Struktur itu menunjukkan pemerintahan Trump memilih jalur koordinasi industri — lewat Frontier Model Forum — ketimbang membentuk badan pengawas baru, sebuah pilihan yang mempercepat proses tetapi juga membatasi kewenangan pemerintah atas perusahaan-perusahaan yang diawasinya.",
      "Pakta itu sendiri menyisakan pintu bagi langkah yang lebih keras: teksnya menyatakan bahwa menulis langkah-langkah pengamanan itu ke dalam undang-undang mungkin masuk akal. Untuk saat ini, pemerintahan Trump memilih pendekatan sukarela, tetapi kalimat itu memberi sinyal bahwa tenggat 31 Desember bisa menjadi awal, bukan akhir, dari pengawasan terhadap lab-lab AI terbesar. Jika perusahaan-perusahaan itu melewatkan tenggat tanpa konsekuensi, tekanan untuk mengubah pakta sukarela menjadi aturan yang mengikat hampir pasti menguat."
    ],
  },
  {
    slug: "minimax-m4-model-ai-terbesar-tiongkok-chip-huawei",
    judul:
      "MiniMax M4, Model AI Terbesar Tiongkok, Berjalan di Atas Chip Huawei",
    dek: "MiniMax meluncurkan M4 dengan 2,74 triliun parameter yang dirancang untuk chip Huawei Ascend 950DT. Sahamnya melonjak hingga 42 persen dalam perdagangan intraday dan ditutup naik 17,19 persen di Hong Kong pada 4 Desember.",
    kategori: "AI",
    sumber: "TechRepublic",
    tanggal: "6 Des 2026",
    urlSumber:
      "https://www.techrepublic.com/article/news-minimax-m4-huawei-chips-apac-china/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Lujiazui_skyline_across_the_Huangpu_River_at_night_Shanghai_dllu.jpg/1280px-Lujiazui_skyline_across_the_Huangpu_River_at_night_Shanghai_dllu.jpg",
    kreditGambar: "Dllu / Wikimedia Commons",
    isi: [
      "Shanghai menjadi pusat perhatian industri AI pekan ini setelah MiniMax meluncurkan M4, model AI terbesar yang pernah dibuat Tiongkok, pada Rabu, 3 Desember 2026. Model ini memiliki 2,74 triliun parameter total, dengan 66 miliar parameter aktif untuk setiap token, serta jendela konteks satu juta token. Yang membuatnya berbeda bukan hanya ukurannya: M4 dirancang sejak awal untuk berjalan di atas chip buatan Tiongkok, terutama Huawei Ascend 950DT, di saat akses Tiongkok ke akselerator AI canggih Amerika semakin dibatasi.",
      "M4 adalah model mixture-of-experts yang multimodal secara native, penerus M3 yang dirilis MiniMax pada 1 Juni 2026. Menurut laporan teknis perusahaan, M4 memakai mekanisme perhatian jarang bernama MSA2 (MiniMax Sparse Attention 2) dan sistem MFlashKV untuk mengurangi ketergantungan pada memori bandwidth tinggi (HBM) — komponen chip AI yang langka dan mahal. MiniMax mengklaim pendekatan ini membuat M4 mencapai 1.589 token per detik per chip pada Ascend 950DT, dengan kecepatan 100 token per detik per pengguna.",
      "Perusahaan asal Shanghai itu juga mengklaim M4 di atas chip Huawei menghasilkan throughput tiga kali lipat dibanding Moonshot Kimi K3.1 yang berjalan di atas Nvidia GB300 pada kecepatan keluaran yang sama, serta melampaui setiap tolok ukur GB200 dalam perbandingannya. Angka-angka itu adalah klaim MiniMax sendiri dan belum diverifikasi secara independen oleh Bloomberg. Model ini juga dapat berjalan pada supernode domestik Zhenwu M890 milik T-Head, unit chip Alibaba.",
      "M4 adalah peningkatan besar pertama dari laboratorium Tiongkok sejak Amerika Serikat memperketat pembatasan akses ke akselerator AI canggih, dan peluncuran flagship pertama MiniMax sejak perusahaan itu melantai di Bursa Hong Kong pada Januari 2026, saat ia mengumpulkan HK$4,8 miliar atau sekitar US$614 juta. Meski digambarkan sebagai model open-weight, bobot modelnya sendiri belum dirilis; repositori MiniMax di GitHub menyatakan bobot akan dirilis setelah evaluasi keamanan internal dan pihak ketiga, yang diharapkan selesai dalam beberapa pekan ke depan.",
      "Pasar merespons dengan antusias. Saham MiniMax yang tercatat di Hong Kong naik sekitar 19 persen pada 3 Desember dan ditutup pada HK$132,60, lalu pada 4 Desember ditutup naik 17,19 persen lagi ke HK$155,40, setelah sempat melonjak hingga 42 persen dalam perdagangan intraday. Menurut data bursa yang dikutip Unite.AI, saham dibuka di HK$152,40 dan diperdagangkan dalam rentang HK$145,90 hingga HK$195,80, dengan nilai transaksi mencapai HK$14,23 miliar. Kenaikan itu berlawanan dengan pasar Hong Kong yang lebih luas, di mana Indeks Hang Seng turun 1,17 persen pada hari yang sama.",
      "MiniMax menawarkan M4 melalui API pengembang dan langganan M Plan, dengan harga US$0,80 per satu juta token input dan US$3,10 per satu juta token output, serta US$0,05 per satu juta token input yang disimpan dalam cache. Dalam evaluasi independen, M4 meraih skor 63,74 persen pada Vals Finance Index, tolok ukur keuangan dari evaluator Vals AI. Perusahaan juga mengungkapkan detail pelatihan: reinforcement learning memakai 20 persen dari komputasi pra-pelatihan untuk M4, dan porsinya direncanakan naik menjadi 50 persen pada versi berikutnya.",
      "Konteks bisnisnya juga penting. MiniMax melaporkan pendapatan semester pertama 2026 sebesar US$116,6 juta, naik 283,1 persen dibanding periode yang sama tahun sebelumnya. Pertumbuhan itu menunjukkan perusahaan yang baru go public ini bukan sekadar laboratorium riset, melainkan bisnis yang sudah menghasilkan pendapatan — meski angka pendapatannya masih jauh di bawah raksasa AI Amerika.",
      "Peluncuran M4 menandai babak baru dalam perlombaan AI Tiongkok: bukan lagi soal mengejar model Amerika dengan chip Amerika, melainkan membangun model yang memang dirancang untuk chip dalam negeri. Jika klaim efisiensinya terbukti di penggunaan nyata, pendekatan ini bisa mengurangi ketergantungan Tiongkok pada perangkat keras yang dibatasi ekspor. Namun seperti semua klaim kinerja model, ukurannya baru benar-benar teruji ketika bobotnya dirilis dan pihak independen dapat mengujinya sendiri.",
      "Sambutan terhadap M4 berbanding terbalik dengan pendahulunya. Saat MiniMax merilis M3 pada Juni 2026, model itu kesulitan bersaing dengan tawaran seperti Moonshot Kimi K3 hingga perusahaan memangkas harganya seminggu setelah peluncuran. Kini M4 disebut memimpin dua peringkat independen untuk model open-weight dan dinilai Bloomberg menunjukkan kemampuan tinggi di antara model sekelasnya dalam pengodean hingga tugas agen — meski Bloomberg juga menegaskan belum memverifikasi klaim kinerja itu secara independen. Kontras antara M3 dan M4 inilah yang membuat pasar bereaksi begitu kuat: bukan hanya model baru, melainkan bukti bahwa laboratorium Tiongkok bisa melompat jauh dalam satu generasi.",
      "Satu hal yang tidak diungkap MiniMax adalah chip apa yang dipakai untuk melatih M4 — laporan teknisnya tidak menyebutkannya. Perusahaan hanya mengatakan reinforcement learning dan evaluasi menyerap 30 hingga 40 persen dari seluruh komputasi riset dan pengembangannya. Ketidakjelasan ini penting karena M4 dipasarkan sebagai bukti kemandirian chip Tiongkok, tetapi tanpa rincian pelatihan, klaim itu masih bertumpu pada kata perusahaan. Seperti halnya klaim kinerja lainnya, jawaban akhirnya menunggu bobot model dirilis dan diuji pihak independen."
    ],
  },
  {
    slug: "jensen-huang-akui-chip-nvidia-diselundupkan-ke-tiongkok",
    judul:
      "Di Bawah Sumpah, Jensen Huang Akui Chip Nvidia Diselundupkan ke Tiongkok",
    dek: "CEO Nvidia itu mengakui di hadapan Senat AS bahwa komputer berisi chip Nvidia telah diselundupkan ke Tiongkok — pembalikan dari bantahannya selama ini. Megaspeed, yang diduga membeli chip senilai lebih dari US$4,6 miliar, kini diselidiki Departemen Kehakiman.",
    kategori: "Teknologi",
    sumber: "Associated Press",
    tanggal: "6 Des 2026",
    urlSumber:
      "https://www.wvlt.tv/2026/12/03/jensen-huang-will-testify-publicly-scrutiny-nvidia-deepens-capitol-hill/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Jensen_Huang_at_NVIDIA_GTC_in_Washington%2C_DC._On_2_December_2026_3.jpg/1280px-Jensen_Huang_at_NVIDIA_GTC_in_Washington%2C_DC._On_2_December_2026_3.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "CEO Nvidia Jensen Huang mengakui di bawah sumpah bahwa komputer yang berisi chip Nvidia telah diselundupkan ke Tiongkok. Pengakuan itu disampaikan dalam sidang Komite Perbankan Senat Amerika Serikat pada Kamis, 3 Desember 2026, dan menjadi pembalikan dari pernyataan-pernyataan Huang sebelumnya yang membantah adanya penyelundupan chip. ‘Regretfully, I do believe that computers are being smuggled with our chips in it,’ kata Huang kepada para senator — kalimat yang langsung menjadi berita utama di seluruh dunia.",
      "Sidang bertajuk ‘Protecting America’s AI Advantage: Oversight of U.S. Export Controls’ itu dipimpin Senator Tim Scott dari Partai Republik, yang membuka sidang dengan menyatakan keamanan nasional Amerika telah terancam. Selama lebih dari tiga jam, senator dari kedua partai mencecar Huang tentang hubungannya dengan seorang pengusaha Tiongkok, tentang Megaspeed — perusahaan cloud asal Singapura yang diduga mengalihkan chip — dan tentang apakah ia telah menyesatkan publik dan investor selama ini.",
      "Senator Elizabeth Warren dari Partai Demokrat, anggota senior komite tersebut, mengingatkan Huang bahwa pada Mei 2025 ia mengatakan ‘tidak ada bukti pengalihan chip’, dan pada wawancara Bloomberg November 2025 ia mengklaim telah ‘menelusuri setiap kekhawatiran’. ‘You seem to have lied about it to the public, to the federal government, and to your investors,’ kata Warren. Ia menambahkan, jika terbukti Huang melakukan pelanggaran, ‘you should be prosecuted to the full extent of the law.’",
      "Huang membantah telah berbohong, tetapi mengakui penyelundupan itu terjadi di luar kendali langsung perusahaannya. Menurutnya, Nvidia menjual chip kepada produsen komputer, yang kemudian menjual komputer itu ke pusat data dan penyedia layanan cloud, sehingga chip bisa berpindah tangan berkali-kali sebelum sampai ke tujuan akhirnya. ‘It’s somewhere down the road, from our customers’ customers’ customer,’ katanya, seraya menyebut ada ‘sources of leakages’ di sepanjang rantai pasok. Ia menegaskan Nvidia mematuhi seluruh hukum kontrol ekspor Amerika dan tidak dengan sengaja mengalihkan chip ke Tiongkok.",
      "Sorotan terbesar tertuju pada Megaspeed, perusahaan cloud Singapura yang menurut laporan membeli chip Nvidia senilai lebih dari US$4,6 miliar. Alice Huang, mantan eksekutif puncak Megaspeed yang dilaporkan terkait dengan intelijen Tiongkok, menjadi pusat perhatian sidang. Huang mengatakan Nvidia telah menyelidiki pengiriman ke Megaspeed, tetapi perusahaan itu menghalangi sebagian upaya tersebut, dan Nvidia kemudian memasukkan Megaspeed ke daftar larangan penjualan pada musim panas 2025. Departemen Kehakiman Amerika juga sedang menyelidiki kasus ini.",
      "Bukti yang memberatkan semakin sulit dibantah setelah laporan pada 1 Desember 2026 menyebut tiga perusahaan Tiongkok yang terkait dengan Alice Huang memiliki 400 server, dan 28 di antaranya dilengkapi chip Blackwell yang dilarang keras diekspor ke Tiongkok. Laporan lain menyebut chip Nvidia yang sejak 2023 dibatasi untuk penggunaan militer dipakai untuk meningkatkan sistem AI pada satelit Tiongkok yang dimiliki Iran. Dalam sidang itu Huang juga mengakui ia tidak memberitahu dewan direksi tentang hubungannya dengan Alice Huang, yang menurut kesaksiannya dimulai pada paruh kedua 2024 dan berakhir antara akhir 2025 dan awal 2026.",
      "Meski digempur dari kedua kubu politik, Huang tetap pada pendiriannya bahwa tidak ada bukti Megaspeed mengalihkan chip ke Tiongkok berdasarkan penyelidikan internal Nvidia, dan ia mengatakan ‘I should have been more careful’ soal pernyataan-pernyataannya di masa lalu. Nvidia kemudian mengeluarkan pernyataan yang membela kesaksian Huang dan menyebut ia telah memperjelas kepatuhan perusahaan terhadap hukum kontrol ekspor. Menurut perusahaan, Huang dan penasihat hukumnya Tim Teter telah menjawab total 25 jam pertanyaan kongres selama pekan itu.",
      "Pasar saham hampir tidak bereaksi: saham Nvidia turun 0,8 persen pada hari sidang. Namun dampak politiknya bisa lebih panjang. Senat sedang mempertimbangkan penyelidikan terhadap dewan direksi Nvidia, dan menurut laporan Le Monde, Menteri Perdagangan dijadwalkan bersaksi pada 17 Desember. Sidang ini juga memperlihatkan retakan langka di Washington: senator Republik ikut mengecam seorang eksekutif yang didukung Presiden Trump. Bagi industri chip, pesannya jelas — pengawasan terhadap ke mana chip canggih berakhir kini menjadi urusan keamanan nasional, bukan sekadar urusan dagang.",
      "Sidang Kamis itu bukan penampilan pertama Huang di Capitol Hill pekan itu. Dua hari sebelumnya, Selasa, ia menjalani wawancara tertutup maraton yang membuat para senator frustrasi, dan sehari sebelum sidang, penasihat hukum Nvidia Tim Teter memberikan kesaksian terpisah yang menurut laporan AP bertentangan dengan kesaksian Huang. Rangkaian itu menjelaskan mengapa suasana sidang begitu tegang: para senator merasa telah mendengar dua versi yang berbeda dari perusahaan yang sama. Senat kini mempertimbangkan penyelidikan terhadap dewan direksi Nvidia terkait hubungan Huang — sebuah langkah yang bisa memperpanjang skandal ini jauh melampaui satu sidang."
    ],
  },
  {
    slug: "google-rilis-gemini-4-live-dan-live-translate",
    judul:
      "Google Rilis Gemini 4 Live dan Live Translate, Suara AI Kini Beraksen Indonesia",
    dek: "Gemini 4 Live merespons dalam 0,39 detik, lebih dari tiga kali lebih cepat dari pendahulunya. Live Translate menerjemahkan 70 lebih bahasa hampir dua kali lebih cepat, dan pengguna Indonesia bisa memilih suara beraksen lokal bernama Pradipa.",
    kategori: "AI",
    sumber: "Telset.id",
    tanggal: "5 Des 2026",
    urlSumber:
      "https://telset.id/news/ai/google-rilis-gemini-4-live-respons-suara-tembus-039-detik",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Google_Gemini_Screenshot_%282026%29.png/1280px-Google_Gemini_Screenshot_%282026%29.png",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Google meluncurkan dua model kecerdasan buatan berbasis suara, Gemini 4 Live dan Gemini 4 Live Translate, pada Rabu, 2 Desember 2026. Keduanya dirancang untuk membuat percakapan dengan asisten AI terasa lebih alami: respons suara yang hampir tanpa jeda, serta penerjemahan percakapan langsung dalam lebih dari 70 bahasa. Bagi pengguna di Indonesia, ada kabar yang lebih dekat lagi — Gemini kini punya pilihan suara beraksen Indonesia.",
      "Gemini 4 Live adalah penerus Gemini 3.8 Live, model percakapan suara Google sebelumnya. Menurut Google, model baru ini menghasilkan audio pertama dalam 0,39 detik, lebih dari tiga kali lebih cepat dibanding pendahulunya yang membutuhkan waktu di atas satu detik. Kecepatan itu penting karena jeda adalah hal yang paling mengganggu dalam percakapan suara dengan AI: ketika jawaban datang hampir seketika, percakapan terasa seperti berbicara dengan manusia, bukan menunggu mesin berpikir.",
      "Kecepatan bukan satu-satunya peningkatan. Dalam pengujian Tau Voice v2, Gemini 4 Live meraih skor 79,6 persen, naik dari 65,1 persen pada Gemini 3.8 Live. Model ini juga menyediakan pengaturan tingkat penalaran yang bisa disesuaikan: permintaan sederhana dijawab dengan cepat, sementara tugas yang lebih rumit dan membutuhkan beberapa langkah diarahkan ke penalaran yang lebih dalam. Untuk tugas kompleks yang memanggil berbagai alat, model akan langsung merespons sebagai pengakuan sambil menyelesaikan pekerjaannya di latar belakang, sehingga pengguna tidak dibiarkan menunggu dalam diam. Kemampuan videonya pun ditingkatkan — model dapat berbicara secara proaktif ketika pemandangan di depan kamera berubah.",
      "Saudara kembarnya, Gemini 4 Live Translate, menangani penerjemahan percakapan secara langsung dari satu bahasa ke bahasa lain. Google memangkas waktu tunggu awal penerjemahan hampir separuh, dari 3,20 detik menjadi 1,83 detik, dalam lebih dari 70 bahasa. Dalam tolok ukur S2S AutoMQM yang mengukur kualitas terjemahan suara, model ini meraih skor 0,64 dari skala 0 sampai 1, naik dari 0,54 pada Gemini 3.5 Live Translate. Pengujian dilakukan pada 1.500 segmen ucapan yang mencakup 12 pasangan bahasa dari kumpulan data FLORAS, ACL 60/60, dan MCIF. Google juga menyebut kualitas suara terjemahan lebih alami, karakter suara pembicara asli lebih terjaga, dan penanganan gema ditingkatkan agar model tidak menerjemahkan suaranya sendiri.",
      "Yang paling menarik bagi pengguna Indonesia adalah pilihan suara beraksen lokal di aplikasi Gemini. Pengguna dapat memilih suara bernama Pradipa, yang dirancang dengan irama, intonasi, dan karakter pengucapan yang lebih dekat dengan kebiasaan berbicara di Indonesia. Aksen lokal lain yang tersedia mencakup Amerika Serikat, Inggris, India, Korea Selatan, dan Brasil. Sebelumnya, pada 16 November 2026, Google sudah memperkenalkan 66 pilihan suara regional baru di aplikasi Gemini untuk Android dan iOS. Bagi pengembang, Google menyediakan lebih dari 2.000 suara siap pakai melalui Google AI Studio dan Gemini Live API, beserta opsi replikasi suara kustom untuk proyek tingkat lanjut. Setiap aliran audio dari kedua model membawa watermark SynthID, penanda tak kasat mata bahwa audio tersebut dihasilkan AI.",
      "Peluncuran kedua model dimulai pada 2 Desember 2026 dengan ketersediaan yang berbeda di setiap layanan. Gemini 4 Live sudah tersedia di Gemini Live dalam aplikasi Gemini dan platform pengembang Antigravity, sementara Search Live akan mendapatkannya secara bertahap di seluruh dunia dalam beberapa minggu ke depan. Gemini 4 Live Translate hadir secara global di aplikasi Google Translate untuk Android dan iOS, dapat dipakai dengan headphone apa pun, serta di Google Meet untuk pelanggan Google AI yang memenuhi syarat. Kedua model juga menjadi otak di balik kacamata pintar hasil kerja sama Google dan Samsung — dikembangkan bersama Qualcomm, Gentle Monster, dan Warby Parker — yang sudah bisa dipesan dan mulai dijual di toko pada 10 Desember 2026, meski fitur terjemahan di kacamata itu pada awalnya hanya tersedia di Amerika Serikat dan Korea.",
      "Peluncuran ini melanjutkan rentetan pembaruan Gemini 4 yang dimulai Google pada Oktober 2026 dengan model teks Gemini 4 Argon, dan kini giliran model audio yang diperbarui. Langkah ini menegaskan bahwa suara menjadi medan persaingan berikutnya bagi asisten AI: setelah teks dan gambar, perusahaan teknologi berlomba membuat mesin yang bisa mendengar, memahami, dan menjawab secepat manusia berbicara. Google menanamkan kedua model ini di banyak tempat sekaligus — aplikasi konsumen, layanan rapat, API pengembang, hingga perangkat yang dipakai di wajah — sehingga teknologi yang sama bisa ditemui pengguna dalam berbagai situasi.",
      "Perlu dicatat bahwa semua angka dalam pengumuman ini berasal dari Google sendiri, dan hingga kini belum ada pengujian independen yang dipublikasikan atas kedua model tersebut. Meski begitu, arahnya jelas: perlombaan asisten suara kini bukan lagi soal siapa yang paling pintar menjawab, melainkan siapa yang paling cepat dan paling natural berbicara. Bagi pengguna Indonesia, dampaknya langsung terasa — rapat dengan mitra luar negeri bisa diterjemahkan di Google Meet, percakapan saat bepergian bisa diterjemahkan di telinga lewat Google Translate, dan Gemini akhirnya bisa berbicara dengan aksen yang terdengar familiar.",
    ],
  },
  {
    slug: "tsmc-tambah-investasi-us100-miliar-di-arizona",
    judul: "TSMC Tambah Investasi US$100 Miliar di Arizona, Total Rencana AS Jadi US$365 Miliar",
    dek: "TSMC mengumumkan tambahan investasi US$100 miliar untuk kampus chip-nya di Phoenix, Arizona, di atas komitmen US$265 miliar yang sudah diumumkan sebelumnya. Pengumuman disampaikan saat peletakan batu pertama pabrik wafer kelima, dihadiri pimpinan Apple, AMD, Broadcom, dan Qualcomm.",
    kategori: "Teknologi",
    sumber: "TechCrunch",
    tanggal: "5 Des 2026",
    urlSumber: "https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/",
    gambar: "https://techcrunch.com/wp-content/uploads/2026/12/TSMC-Wei-Getty.jpg?w=1024",
    kreditGambar: "Alex Wong / Getty Images via TechCrunch",
    isi: [
      "Taiwan Semiconductor Manufacturing Company (TSMC) kembali menaikkan taruhan di Amerika Serikat. Pada Jumat, 4 Desember 2026, perusahaan chip asal Taiwan itu mengumumkan investasi tambahan sebesar US$100 miliar untuk kampus manufaktur chip raksasanya di Arizona. Pengumuman disampaikan dalam upacara peletakan batu pertama pabrik wafer kelima di Phoenix. Tambahan ini berada di atas rencana investasi US$265 miliar yang sudah diumumkan sebelumnya, sehingga total rencana investasi TSMC di Amerika Serikat kini mencapai US$365 miliar menurut penjumlahan kedua angka tersebut.",
      "CEO TSMC C.C. Wei menyampaikan pengumuman itu di hadapan para pendukung dan tamu undangan. Menurut laporan TechCrunch, Wei berkelakar bahwa setiap kali bertemu pendukung, ia seolah harus menambah US$100 miliar, lalu menegaskan komitmennya membangun ekosistem manufaktur paling maju di Amerika Serikat. Para pembeli chip TSMC juga hadir di panggung, antara lain Tim Cook dari Apple, Lisa Su dari AMD, Hock Tan dari Broadcom, dan Cristiano Amon dari Qualcomm. TechCrunch mencatat, mengutip CNBC, CEO Nvidia Jensen Huang justru tidak terlihat hadir dalam acara tersebut.",
      "Skala angka ini menunjukkan betapa jauh proyek Phoenix berkembang dari rencana awalnya. TSMC memilih Phoenix pada 2020 sebagai lokasi manufaktur chip canggih pertamanya di Amerika Serikat. Investasi awalnya saat itu sebesar US$12 miliar. Menurut perusahaan, rencana tersebut kemudian membengkak menjadi US$265 miliar sebelum tambahan terbaru diumumkan. Dengan kata lain, proyek yang semula berupa satu situs manufaktur kini berubah menjadi salah satu komitmen industri terbesar dalam sejarah investasi semikonduktor di Amerika Serikat, setidaknya dari sisi nilai yang diumumkan perusahaan.",
      "SiliconANGLE melaporkan pabrik kelima itu dibangun di kampus seluas 2.000 acre di dekat Phoenix dan acaranya dihadiri Presiden Amerika Serikat Donald Trump bersama para pimpinan perusahaan teknologi tersebut. Mengutip Reuters, SiliconANGLE menyebut situs Phoenix direncanakan menampung 12 pabrik dan sebuah pusat riset. Mengutip CNBC, setidaknya dua pabrik di antaranya akan didedikasikan untuk komponen kemasan chip atau advanced packaging. Komponen ini penting karena memungkinkan beberapa die silikon digabungkan menjadi satu prosesor, sebuah kebutuhan yang makin menonjol pada chip AI dan komputasi berperforma tinggi.",
      "TSMC memang memproduksi beberapa jenis teknologi pengemasan. Interposer berfungsi seperti jaringan seukuran chip yang memungkinkan die silikon berbeda saling bertukar data. Teknologi CoWoS memungkinkan beberapa die ditumpuk satu di atas yang lain. TSMC juga membuat fan-out packaging, yang memakai kabel sangat kecil untuk menghubungkan modul-modul komputasi prosesor. Menurut SiliconANGLE, fan-out packaging berbiaya lebih rendah dibanding interposer sehingga populer di kalangan produsen ponsel. Kehadiran kapasitas pengemasan di Arizona berarti rantai produksi chip canggih di Amerika Serikat tidak hanya berhenti pada wafer, tetapi juga mencakup tahap perakitan lanjutannya.",
      "Dari sisi teknologi proses, siaran pers TSMC yang dikutip SiliconANGLE menyatakan kampus Phoenix akan mendukung node A14 yang akan datang, meskipun belum jelas berapa pabrik yang akan memakai teknologi tersebut. Kompleks itu juga akan membuat chip berbasis proses dua, tiga, dan empat nanometer yang lebih awal. Node A14 akan memakai kanal transistor berbentuk nanosheet yang ditumpuk vertikal, sehingga lebar kanal dapat disesuaikan. TSMC menyebut teknologi Nanoflex Pro sebagai salah satu pembeda A14, karena memungkinkan pelanggan menempatkan transistor dengan lebar kanal berbeda dalam satu chip yang sama untuk mengoptimalkan desain prosesor secara lebih rinci.",
      "Dampak ekonominya juga diklaim besar. Wei mengatakan kampus Phoenix diperkirakan menciptakan 40.000 pekerjaan konstruksi. Setelah semua pabrik beroperasi, situs tersebut akan mempekerjakan 18.000 pekerja, dan proyek ini diperkirakan menciptakan 20.000 pekerjaan tambahan secara tidak langsung di ekonomi lokal. Angka-angka itu adalah pernyataan Wei dalam acara tersebut, bukan hasil audit independen. Di acara yang sama, Cook mengatakan jumlah chip Apple yang diproduksi di pabrik Arizona akan melampaui 100 juta unit pada akhir tahun, sementara Lisa Su mengungkapkan AMD sejauh ini telah mengirim jutaan prosesor buatan Arizona.",
      "Meski begitu, pengumuman investasi tidak sama dengan kapasitas produksi yang sudah tersedia. Sumber yang dibaca tidak menyebutkan tanggal produksi, node proses, atau kapasitas wafer khusus untuk pabrik kelima yang baru dimulai pembangunannya, dan TSMC sendiri belum merinci berapa pabrik yang akan memakai A14. Yang jelas dari pengumuman ini adalah arahnya: permintaan chip canggih, terutama untuk AI, membuat pelanggan besar TSMC berkumpul di Phoenix dan perusahaan merasa perlu menambah komitmen modalnya lagi. Bagi industri global, Arizona kini bukan lagi proyek percontohan TSMC di Amerika Serikat, melainkan pusat gravitasi baru manufaktur chip canggih di luar Taiwan.",
    ],
  },
  {
    slug: "new-asia-forum-bali-himpun-minat-investasi-us194-miliar",
    judul: "New Asia Forum di Bali Himpun Minat Investasi US$194 Miliar, Antler Siapkan US$200 Juta untuk Startup Indonesia",
    dek: "Edisi perdana New Asia Forum di Nusa Dua, Bali, ditutup dengan minat investor atas pipeline proyek senilai US$194 miliar dan lebih dari 30 nota kesepahaman. Di antara pengumumannya, Antler berkomitmen US$200 juta untuk mendukung lebih dari 100 perusahaan di Indonesia.",
    kategori: "Bisnis",
    sumber: "BeritaJejaring",
    tanggal: "5 Des 2026",
    urlSumber: "https://beritajejaring.co.id/forum-asia-minat-investasi",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Pantai_Nusa_Dua_Bali.jpg/1280px-Pantai_Nusa_Dua_Bali.jpg",
    kreditGambar: "Anton Ardyanto / Wikimedia Commons",
    isi: [
      "Edisi perdana New Asia Forum di Nusa Dua, Bali, ditutup dengan angka yang besar: minat investor atas pipeline peluang investasi senilai US$194 miliar, atau sekitar Rp3.569,6 triliun menurut laporan BeritaJejaring. Forum yang berlangsung pada 3-4 Desember 2026 itu juga menghasilkan lebih dari 30 nota kesepahaman atau memorandum of understanding (MoU) yang ditandatangani selama dua hari. Kegiatan ini berada di bawah naungan Presiden Prabowo Subianto dan mempertemukan lebih dari 2.500 delegasi dari lebih dari 80 negara, yang mewakili aset kelolaan sekitar US$70 triliun.",
      "Sektor energi dan kelistrikan mendominasi ketertarikan investor. Penyelenggara menyebut permintaan investor meningkat pada pekan terakhir pendaftaran, sehingga program Capital Commit diperluas. Capital Commit adalah sesi tertutup tempat investor dan pemilik proyek membahas peluang secara langsung. Di antara proyek yang dibahas adalah kebutuhan investasi PLN untuk pembangkit listrik tenaga surya dengan kapasitas puncak 100 gigawatt. Angka pipeline US$194 miliar adalah nilai peluang proyek yang diminati investor, bukan dana yang sudah cair atau sudah pasti dibelanjakan, sehingga realisasinya tetap bergantung pada tindak lanjut masing-masing kesepakatan.",
      "Dalam pidatonya, Presiden Prabowo mengumumkan pelabuhan laut, bandara, jalan tol, dan jalur kereta api akan dibuka untuk investasi swasta. Ia menyatakan keyakinannya bahwa sektor swasta akan menjadi pihak yang paling efisien dan hemat biaya dalam pembangunan infrastruktur. Prabowo juga mengajak investor mengambil bagian dalam transformasi ekonomi Indonesia. Pernyataan itu memberi sinyal kebijakan yang jelas kepada peserta forum: pemerintah ingin modal swasta dan asing masuk lebih dalam ke proyek infrastruktur yang selama ini banyak bertumpu pada negara dan BUMN.",
      "Sejumlah kesepakatan yang diumumkan menunjukkan arah modal tersebut. Danantara Investment Management dan Stonepeak menandatangani MoU untuk menjajaki peluang investasi di Indonesia. Stonepeak adalah investor infrastruktur internasional dengan aset kelolaan sekitar US$98 miliar; sektor sasarannya mencakup infrastruktur digital, transisi energi, serta transportasi dan logistik. Perusahaan-perusahaan portofolio Stonepeak yang beroperasi di Indonesia diperkirakan akan menginvestasikan lebih dari US$5 miliar di Tanah Air. Bagi sektor teknologi, masuknya investor infrastruktur digital dalam daftar ini relevan karena pusat data, konektivitas, dan infrastruktur pendukung AI membutuhkan modal jangka panjang yang besar.",
      "Danantara Investment Management juga menandatangani MoU dengan 19 institusi untuk mengembangkan Indonesia Commodities Exchange (IDCX), yang dijadwalkan mulai berlaku pada 1 Januari 2027. Institusi tersebut mencakup pedagang komoditas internasional, bank dan BUMN Indonesia, produsen komoditas, serta penyedia jasa logistik. Selain itu, Danantara menandatangani MoU dengan State Oil Fund of the Republic of Azerbaijan (SOFAZ) untuk menjajaki peluang investasi bersama di Indonesia dan Azerbaijan. BPI Danantara juga menandatangani MoU dengan Future of Egypt for Sustainable Development untuk meningkatkan kerja sama di berbagai bidang kepentingan bersama.",
      "Di sektor kelistrikan, PT PLN (Persero) menandatangani perjanjian pinjaman dengan bank BUMN BNI dan BRI. PLN juga menyepakati perjanjian jual beli listrik untuk pembangkit listrik tenaga bayu Sulbagsel berkapasitas 70 MW dan 60 MW, serta proyek pembangkit listrik tenaga surya terapung Kedungombo berkapasitas 100 MW bersama ACWA Power. Kesepakatan lain datang dari Denera, yang menandatangani term sheet untuk mengakuisisi 49 persen saham PT Indo Green Power, pengembang proyek pengolahan sampah menjadi energi di Palembang. Rangkaian ini menegaskan energi bersih menjadi tema paling konkret dari forum tersebut.",
      "Bagi ekosistem startup, pengumuman yang paling langsung terasa datang dari Antler. Antler mengumumkan komitmen investasi US$2 miliar untuk mendukung lebih dari 1.000 perusahaan di Asia, termasuk US$200 juta untuk lebih dari 100 perusahaan di Indonesia. Komitmen ini penting karena pendanaan tahap awal adalah bahan bakar utama pembentukan perusahaan teknologi baru. Jika realisasinya berjalan, lebih dari seratus perusahaan Indonesia berpotensi mendapat dukungan modal dan jaringan dari program tersebut, meskipun rincian jadwal, sektor prioritas, dan skema investasinya tidak dirinci dalam pengumuman yang dibaca.",
      "Menteri Investasi sekaligus CEO Danantara Indonesia Rosan Perkasa Roeslani mengatakan minat atas pipeline US$194 miliar mencerminkan pengakuan yang tumbuh terhadap potensi investasi kawasan. Ia menyatakan Danantara akan berinvestasi berdampingan dengan setiap mitra yang memilih membangun di Indonesia dan akan melaporkan setiap kesepakatan saat bergerak ke tahap eksekusi. Dalam diskusi forum, para pembicara juga menekankan energi terjangkau sebagai syarat mengolah bahan mentah di dalam negeri, kepastian hukum dan kualitas pemerintahan sebagai hal yang pertama ditimbang investor, serta pentingnya modal jangkar lokal untuk memberi kepercayaan kepada investor global.",
      "Ujian sebenarnya dari New Asia Forum bukan besarnya angka yang diumumkan, melainkan berapa banyak MoU yang berubah menjadi proyek yang benar-benar dibangun. Penyelenggara menyatakan edisi kedua akan digelar pada 2027 dan kemajuan kesepakatan yang ditandatangani di Bali akan dilaporkan di sana. Format forum bahkan dirancang dengan sesi penutup yang melaporkan komitmen berdasarkan tonggak 30, 60, dan 90 hari. Dengan kata lain, publik punya tolok ukur untuk menilai: apakah pipeline US$194 miliar itu menjadi investasi nyata, termasuk US$200 juta Antler untuk perusahaan Indonesia, atau berhenti sebagai pengumuman forum.",
    ],
  },
  {
    slug: "musk-alihkan-tesla-ke-ai-dan-robotika",
    judul:
      "Musk Alihkan Tesla ke AI dan Robotika di Tengah Pembicaraan Merger dengan SpaceX",
    dek: "Pemegang saham Tesla menyetujui paket kompensasi US$158,4 miliar untuk Elon Musk, sementara pembicaraan merger Tesla–SpaceX yang berpotensi membentuk raksasa US$3,5 triliun terus berjalan. Tesla juga menghentikan produksi Model S dan Model X.",
    kategori: "Bisnis",
    sumber: "newestindonesia.co.id",
    tanggal: "4 Des 2026",
    urlSumber:
      "https://newestindonesia.co.id/teknologi/arah-baru-elon-musk-fokus-ai-dan-robotika-di-tengah-pembicaraan-merger-tesla-spacex/",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Elon_Musk_at_the_Tesla_ASM_and_Battery_Day.jpg/1280px-Elon_Musk_at_the_Tesla_ASM_and_Battery_Day.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Elon Musk mengarahkan Tesla ke babak baru: kecerdasan buatan dan robotika. Pemegang saham Tesla menyetujui paket kompensasi senilai US$158,4 miliar untuk Musk, sebuah angka yang menegaskan besarnya taruhan perusahaan pada kepemimpinannya di tengah perubahan strategi ini.",
      "Di saat yang sama, pembicaraan merger antara Tesla dan SpaceX terus berjalan. Jika terealisasi, penggabungan kedua perusahaan itu berpotensi membentuk raksasa bernilai US$3,5 triliun, menyatukan bisnis kendaraan listrik, energi, dan luar angkasa di bawah satu atap.",
      "Sebagai bagian dari pergeseran fokus tersebut, Tesla menghentikan produksi Model S dan Model X, dua model tertua dalam jajaran kendaraannya. Langkah ini menandai berakhirnya era sedan dan SUV premium Tesla dan menegaskan bahwa masa depan perusahaan kini bertumpu pada AI dan robotika.",
    ],
  },
  {
    slug: "pendapatan-openai-mandek-saham-ai-tersungkur",
    judul: "Pendapatan OpenAI Mandek di Bawah Target, Saham AI Tersungkur",
    dek: "WSJ melaporkan pendapatan OpenAI berjalan di laju tahunan US$50 miliar pada November, sekitar 20% di bawah target internal. Nasdaq futures turun 1,9%.",
    kategori: "AI",
    sumber: "investors.com",
    tanggal: "4 Des 2026",
    urlSumber:
      "https://www.investors.com/market-trend/stock-market-today/dow-jones-futures-nvidia-ceo-jensen-huang-crowdstrike-palo-alto-anthropic-jobs-report/",
    gambar:
      "https://www.investors.com/wp-content/uploads/2025/06/Stock-cybersecurityAI-genAI-01-adobe.jpg",
    kreditGambar: "Investor's Business Daily",
    isi: [
      "Wall Street Journal melaporkan pendapatan OpenAI berjalan di laju tahunan US$50 miliar pada November, sekitar 20 persen di bawah target internal perusahaan. Kabar itu mengguncang keyakinan pasar terhadap laju pertumbuhan bisnis kecerdasan buatan.",
      "Saham-saham AI ikut tersungkur menyusul laporan tersebut. Nasdaq futures turun 1,9 persen, mencerminkan kekhawatiran investor bahwa valuasi perusahaan AI telah berlari lebih cepat dari pendapatan yang benar-benar mereka hasilkan.",
      "Tekanan ini datang di tengah pertanyaan yang kian besar soal kapan investasi raksasa di bidang AI mulai menghasilkan imbal hasil yang sepadan. Untuk saat ini, pasar memilih berhati-hati.",
    ],
  },
  {
    slug: "raksasa-teknologi-serukan-migrasi-enkripsi-pascakuantum",
    judul:
      "Raksasa Teknologi Serukan Migrasi Enkripsi Pascakuantum, Saham Keamanan Siber Melonjak",
    dek: "Anthropic, OpenAI, Cloudflare, Amazon, Microsoft, Apple, Alphabet, dan Oracle mendukung percepatan adopsi standar kriptografi pascakuantum. Palo Alto naik 8%, CrowdStrike 7%, sementara Bitcoin anjlok ke sekitar US$53.000.",
    kategori: "Keamanan",
    sumber: "investors.com",
    tanggal: "4 Des 2026",
    urlSumber:
      "https://www.investors.com/news/technology/bitcoin-dives-cryptocurrency-stocks-tech-giants-government-post-quantum-encryption-artificial-intelligence/",
    gambar:
      "https://www.investors.com/wp-content/uploads/2019/09/stock-PaloAltoNetworks-06-shutter.jpg",
    kreditGambar: "Investor's Business Daily",
    isi: [
      "Delapan raksasa teknologi — Anthropic, OpenAI, Cloudflare, Amazon, Microsoft, Apple, Alphabet, dan Oracle — mendukung percepatan adopsi standar kriptografi pascakuantum. Seruan bersama ini muncul seiring kekhawatiran bahwa komputer kuantum kelak mampu memecahkan enkripsi yang selama ini melindungi data di internet.",
      "Pasar merespons positif. Saham Palo Alto naik 8 persen dan CrowdStrike naik 7 persen, seiring investor memburu perusahaan keamanan siber yang dinilai paling diuntungkan dari migrasi besar-besaran ke enkripsi baru ini.",
      "Di sisi lain, Bitcoin anjlok ke sekitar US$53.000. Mata uang kripto itu ikut tertekan di tengah guncangan pasar teknologi, berlawanan arah dengan saham-saham keamanan siber yang justru melesat.",
    ],
  },
  {
    slug: "warren-buffett-meninggal-dunia-96-tahun",
    judul: "Warren Buffett Meninggal Dunia di Usia 96 Tahun",
    dek: "Raja investasi dan sosok paling berpengaruh di dunia pasar modal itu tutup usia, menutup era enam dekade kepemimpinan Berkshire Hathaway.",
    kategori: "Bisnis",
    sumber: "Technologue.id",
    tanggal: "4 Des 2026",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit.jpg/1280px-Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Warren Buffett, raja investasi dan sosok paling berpengaruh di dunia pasar modal, meninggal dunia di usia 96 tahun. Kepergiannya menutup salah satu era paling panjang dan paling berpengaruh dalam sejarah keuangan modern.",
      "Selama enam dekade, Buffett memimpin Berkshire Hathaway dan membangun reputasi sebagai investor paling dihormati di dunia. Filosofi investasinya — membeli perusahaan bagus dengan harga wajar dan memegangnya dalam jangka panjang — menjadi pegangan jutaan investor di seluruh dunia.",
      "Warisan Buffett tidak hanya berupa kekayaan dan perusahaan, melainkan juga cara pandang tentang kesabaran, disiplin, dan integritas dalam berinvestasi. Dunia pasar modal kehilangan sosok yang sulit digantikan.",
    ],
  },
  {
    slug: "bandung-startup-pitching-day-2026",
    judul: "21 Startup Bandung Bertemu Investor di Bandung Startup Pitching Day 2026",
    dek: "APROS, Nera Fintech, Proteka, dan TB VECTOR meraih penghargaan dalam ajang yang mempertemukan 21 startup dengan puluhan investor, termasuk MDI Ventures dan Mandiri Capital.",
    kategori: "Startup",
    sumber: "cobisnis.com",
    tanggal: "4 Des 2026",
    urlSumber:
      "https://cobisnis.com/21-startup-unjuk-inovasi-di-bandung-startup-pitching-day/",
    gambar:
      "https://s3-id-jkt-1.kilatstorage.id/cobisnis/2026/12/fa0d5b2b-8cbd-408e-93a2-2db409a2f928.jpeg",
    kreditGambar: "Cobisnis",
    isi: [
      "Sebanyak 21 startup unjuk inovasi di Bandung Startup Pitching Day 2026, sebuah ajang yang mempertemukan para pendiri startup dengan puluhan investor. Di antara investor yang hadir terdapat MDI Ventures dan Mandiri Capital.",
      "Empat startup meraih penghargaan dalam ajang ini: APROS, Nera Fintech, Proteka, dan TB VECTOR. Penghargaan tersebut menjadi pengakuan atas inovasi yang mereka bawa ke hadapan para investor.",
      "Ajang seperti ini menjadi jembatan penting bagi ekosistem startup daerah. Bagi startup Bandung, bertemu langsung dengan investor adalah langkah awal untuk mendapatkan pendanaan dan memperluas jejaring.",
    ],
  },
  {
    slug: "ekonomi-digital-indonesia-tetap-tumbuh",
    judul:
      "Ekonomi Digital Indonesia Tetap Tumbuh: Astro Cari Pendanaan, Pusat Data Jakarta Ekspansi",
    dek: "NTT Data menambah investasi pusat data di Jakarta; pasar pusat data RI diprediksi naik dari US$2,81 miliar (2025) menjadi US$6,08 miliar (2031). Di sisi lain, Flip memangkas sekitar 15% karyawan.",
    kategori: "Ekonomi Digital",
    sumber: "technologue.id",
    tanggal: "4 Des 2026",
    urlSumber: "https://technologue.id/ekonomi-digital-indonesia-tumbuh",
    gambar:
      "https://technologue-bucket.s3.ap-southeast-3.amazonaws.com/wp-content/uploads/2026/12/ekonomi-digital-indonesia-tumbuh.jpg",
    kreditGambar: "Technologue.id",
    isi: [
      "Ekonomi digital Indonesia tetap menunjukkan denyut pertumbuhan. NTT Data menambah investasi pusat data di Jakarta, dan pasar pusat data Indonesia diprediksi naik dari US$2,81 miliar pada 2025 menjadi US$6,08 miliar pada 2031.",
      "Di sisi pendanaan, Astro dikabarkan tengah mencari pendanaan baru. Kabar ini menunjukkan bahwa startup layanan cepat di Indonesia masih menarik minat investor, meski iklim pendanaan global tidak lagi semudah beberapa tahun lalu.",
      "Namun tidak semua kabar baik. Flip memangkas sekitar 15 persen karyawannya, pengingat bahwa di balik pertumbuhan ekonomi digital, perusahaan-perusahaan teknologi masih harus menjaga efisiensi dan keberlanjutan bisnis mereka.",
    ],
  },
  {
    slug: "data-57-juta-akun-fore-coffee-bocor",
    judul: "Data 5,7 Juta Akun Fore Coffee Bocor",
    dek: "PT Fore Kopi Indonesia Tbk mengungkap insiden keamanan siber yang berdampak pada sekitar 5,7 juta akun pelanggan aplikasinya.",
    kategori: "Keamanan",
    sumber: "Technologue.id",
    tanggal: "3 Des 2026",
    urlSumber:
      "https://technologue.id/57-juta-akun-pelanggan-fore-coffee-terdampak-kebocoran-data",
    gambar:
      "https://technologue-bucket.s3.ap-southeast-3.amazonaws.com/wp-content/uploads/2026/10/IMG_20261028_225404_269-1.jpg",
    kreditGambar: "Technologue.id",
    isi: [
      "PT Fore Kopi Indonesia Tbk mengungkap insiden keamanan siber yang berdampak pada sekitar 5,7 juta akun pelanggan aplikasinya. Skala kebocoran ini menempatkannya di antara insiden data terbesar yang menimpa perusahaan konsumen Indonesia tahun ini.",
      "Perusahaan kopi yang telah melantai di bursa itu kini menghadapi pertanyaan tentang bagaimana data pelanggan dilindungi dan apa langkah pemulihan yang diambil setelah insiden terungkap.",
      "Kasus ini menjadi pengingat bahwa perusahaan ritel dan layanan konsumen — bukan hanya perusahaan teknologi — kini menjadi target serangan siber, dan data jutaan pelanggan menjadi taruhannya.",
    ],
  },
  {
    slug: "data-21-juta-pengguna-character-ai-dilelang",
    judul: "Data 21 Juta Pengguna Character.AI Dilelang Rp165 Miliar",
    dek: "Platform AI itu bangkrut dan data penggunanya dilelang; jadi pengingat soal tata kelola data startup AI.",
    kategori: "AI",
    sumber: "Technologue.id",
    tanggal: "4 Des 2026",
    gambar:
      "https://upload.wikimedia.org/wikipedia/commons/6/6f/Character.ai_conversation_with_Napoleon.png",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Platform Character.AI bangkrut, dan data 21 juta penggunanya dilelang seharga Rp165 miliar. Nasib platform AI yang pernah begitu populer itu berakhir di meja lelang, bersama data jutaan penggunanya.",
      "Lelang data pengguna ini menimbulkan pertanyaan serius tentang tata kelola data di startup AI. Ketika sebuah perusahaan runtuh, data pengguna menjadi aset yang diperjualbelikan — dan pengguna jarang memiliki kendali atas apa yang terjadi selanjutnya.",
      "Kasus Character.AI menjadi peringatan bagi industri: pertumbuhan pengguna yang pesat tidak menjamin keberlangsungan bisnis, dan perlindungan data harus dipikirkan sejak hari pertama, bukan setelah semuanya terlambat.",
    ],
  },
  {
    slug: "apple-tuduh-openai-curi-rahasia-dagang",
    judul: "Apple Tuduh OpenAI Curi 481 Rahasia Dagang",
    dek: "Perseteruan dua raksasa AI memanas ke ranah hukum.",
    kategori: "AI",
    sumber: "Technologue.id",
    tanggal: "4 Des 2026",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Aerial_view_of_Apple_Park_dllu.jpg/1280px-Aerial_view_of_Apple_Park_dllu.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Apple menuduh OpenAI mencuri 481 rahasia dagang. Tuduhan ini memanaskan perseteruan dua raksasa teknologi yang selama ini bersaing di bidang kecerdasan buatan.",
      "Perselisihan yang kini masuk ke ranah hukum itu menunjukkan betapa sengitnya perebutan keunggulan di industri AI. Rahasia dagang — mulai dari teknologi hingga cara kerja internal — menjadi garis depan persaingan antar perusahaan terbesar di dunia.",
      "Jika berlanjut, sengketa ini dapat memengaruhi peta persaingan AI global, termasuk bagaimana perusahaan-perusahaan teknologi melindungi pengetahuan mereka dari pesaing.",
    ],
  },
  {
    slug: "genari-startup-mahasiswa-undip-raih-penghargaan",
    judul: "GENARI, Startup Mahasiswa Undip, Raih Penghargaan UMKM Terbaik Nasional",
    dek: "Mengubah limbah jadi bahan bakar padat bioetanol; terjual 461 kemasan dalam tiga bulan ke lima provinsi.",
    kategori: "Startup",
    sumber: "cakrawala.media",
    tanggal: "3 Des 2026",
    urlSumber:
      "https://cakrawala.media/ubah-limbah-jadi-energi-genari-mahasiswa-undip-raih-penghargaan-nasional/",
    gambar:
      "https://cakrawala.media/wp-content/uploads/2026/12/browser-download-20261203T024306.043528065Z-9-08_Bayu_Trofi_dan_Produk_GENARI_Lanskap.jpg",
    kreditGambar: "Cakrawala Media",
    isi: [
      "GENARI, startup yang didirikan mahasiswa Universitas Diponegoro, meraih penghargaan UMKM Terbaik Nasional. Startup ini mengubah limbah menjadi bahan bakar padat bioetanol — mengubah masalah sampah menjadi produk energi.",
      "Produk GENARI terjual 461 kemasan dalam tiga bulan, menjangkau lima provinsi. Angka ini menunjukkan bahwa produk berbasis limbah bukan sekadar gagasan, melainkan bisnis yang sudah menemukan pembelinya.",
      "Penghargaan nasional ini menjadi bukti bahwa inovasi mahasiswa bisa menembus pasar nyata. GENARI menunjukkan jalan bagi startup kampus lain: mulai dari masalah di sekitar, bangun produknya, dan buktikan dengan penjualan.",
    ],
  },
  {
    slug: "kemnaker-itb-dukung-startup-digital",
    judul: "Kemnaker–ITB Dukung Startup Digital, Tiga Usaha Terima Pendanaan",
    dek: "Program YDEEP 2026–2027 bersama UNDP: pendanaan, inkubasi, dan jejaring untuk startup digital.",
    kategori: "Startup",
    sumber: "headline.co.id",
    tanggal: "3 Des 2026",
    urlSumber:
      "https://www.headline.co.id/164046/kemnaker-itb-dukung-startup-digital-tiga-usaha-terima-pendanaan/",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/b/bf/ITB_1.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Kementerian Ketenagakerjaan bersama Institut Teknologi Bandung mendukung startup digital melalui program YDEEP 2026–2027 yang dijalankan bersama UNDP. Program ini menyediakan pendanaan, inkubasi, dan jejaring bagi startup digital.",
      "Tiga usaha menerima pendanaan dalam program ini. Dukungan tersebut diharapkan membantu para pendiri muda mengembangkan usahanya dari tahap awal menuju pasar yang lebih luas.",
      "Kolaborasi pemerintah, kampus, dan lembaga internasional seperti ini menjadi salah satu jalur penting bagi lahirnya startup digital baru di Indonesia, terutama di luar pusat-pusat teknologi yang sudah mapan.",
    ],
  },
  {
    slug: "waymo-negosiasikan-penjualan-saham-karyawan",
    judul: "Waymo Negosiasikan Penjualan Saham Karyawan di Valuasi US$140 Miliar",
    dek: "Naik 11% dari US$126 miliar pada Februari.",
    kategori: "Startup",
    sumber: "WorldAttention",
    tanggal: "4 Des 2026",
    urlSumber: "https://worldattention.com/daily-briefing/2026-12-04",
    gambar:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Waymo_One_Jaguar_I-Pace_-_02.jpg/1280px-Waymo_One_Jaguar_I-Pace_-_02.jpg",
    kreditGambar: "Wikimedia Commons",
    isi: [
      "Waymo tengah menegosiasikan penjualan saham karyawan pada valuasi US$140 miliar. Angka ini naik 11 persen dari valuasi US$126 miliar pada Februari lalu.",
      "Kenaikan valuasi ini mencerminkan kepercayaan pasar terhadap bisnis kendaraan otonom Waymo. Di tengah persaingan mobil tanpa sopir yang kian ketat, Waymo berhasil mempertahankan posisinya sebagai salah satu pemain paling bernilai di sektor ini.",
      "Penjualan saham karyawan semacam ini juga menjadi cara bagi perusahaan untuk memberi likuiditas kepada para karyawannya, tanpa harus menunggu penawaran saham perdana.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelated(article: Article, count = 3): Article[] {
  const sameCategory = articles.filter(
    (a) => a.slug !== article.slug && a.kategori === article.kategori,
  );
  const others = articles.filter(
    (a) => a.slug !== article.slug && a.kategori !== article.kategori,
  );
  return [...sameCategory, ...others].slice(0, count);
}

export const categories = [
  "Startup",
  "AI",
  "Bisnis",
  "Keamanan",
  "Ekonomi Digital",
] as const;
