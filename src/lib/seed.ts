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

export const SEED_DATE = "Sabtu, 5 Desember 2026";

export const articles: Article[] = [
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
