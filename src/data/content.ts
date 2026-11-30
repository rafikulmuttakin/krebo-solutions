import {
  FaqItem,
  HeroGoalOption,
  PortfolioProject,
  ServiceItem,
} from '../types';

export const UI_COPY = {
  nav: {
    services: { id: 'Layanan & Biaya', en: 'Services & Quote' },
    demos: { id: 'Coba Demo', en: 'Live Demos' },
    portfolio: { id: 'Contoh Karya', en: 'Case Studies' },
    contact: { id: 'Konsultasi', en: 'Contact' },
    cta: { id: 'Chat WhatsApp', en: 'WhatsApp Us' },
  },
  hero: {
    badge: {
      id: 'Konsultasi Gratis • Bahasa Santai & Mudah Dipahami',
      en: 'Free Consultation • Plain Language, Zero Jargon',
    },
    title: {
      id: 'Solusi Teknologi Lengkap agar Bisnis Anda Lebih Rapi & Cepat Berkembang.',
      en: 'Complete Tech Solutions to Make Your Business Faster & Better Organized.',
    },
    subtitle: {
      id: 'Butuh Website, Aplikasi HP, AI Agent, Sistem Kasir, Jaringan Kantor, Server, atau Alat Pintar IoT? Tidak perlu pusing soal teknis—kami buatkan sampai tim Anda mahir memakainya.',
      en: 'Need a Website, Mobile App, AI Agent, POS System, Office Network, Cloud Server, or Smart IoT? Skip the tech headaches—we build it ready for your team.',
    },
    primaryBtn: { id: 'Konsultasi Gratis via WhatsApp', en: 'Free Consultation via WhatsApp' },
    secondaryBtn: { id: 'Hitung Perkiraan Biaya', en: 'Estimate Budget' },
  },
};

export const HERO_GOALS: HeroGoalOption[] = [
  {
    id: 'website',
    shortLabel: { id: '🌐 Website & Toko', en: '🌐 Website & Store' },
    headline: {
      id: 'Usaha tampil terpercaya & bisa terima order 24 jam',
      en: 'Look credible online & accept orders 24/7',
    },
    benefits: [
      { id: 'Tampilan rapi di HP maupun laptop pelanggan', en: 'Clean layout on phones and laptops' },
      { id: 'Katalog produk & tombol pesan langsung ke WhatsApp', en: 'Product catalog with instant WhatsApp checkout' },
      { id: 'Halaman admin mudah untuk ubah harga & lihat laporan', en: 'Simple admin panel for prices & daily reports' },
    ],
    timeline: { id: '1 – 3 Minggu Siap Pakai', en: '1 – 3 Weeks Ready' },
    demoTab: 'website',
  },
  {
    id: 'ai',
    shortLabel: { id: '🤖 AI Agent', en: '🤖 AI Agent' },
    headline: {
      id: 'AI Agent cerdas yang bantu kerja, balas pesan & proses data otomatis',
      en: 'Smart AI Agent that automates tasks, messages & data workflows',
    },
    benefits: [
      { id: 'Aktif 24 jam di Website, WhatsApp, Telegram, maupun sistem internal', en: 'Active 24/7 across Web, WhatsApp, Telegram & internal tools' },
      { id: 'Bisa membaca dokumen/katalog usaha untuk jawab tanya & ringkas laporan', en: 'Reads business docs/catalogs to answer queries & summarize data' },
      { id: 'Jalankan tugas otomatis (catat order, booking jadwal, hingga input data)', en: 'Executes automated tasks like logging orders, bookings & data entry' },
    ],
    timeline: { id: '1 – 3 Minggu Siap Pakai', en: '1 – 3 Weeks Ready' },
    demoTab: 'ai',
  },
  {
    id: 'mobile',
    shortLabel: { id: '📱 Aplikasi HP', en: '📱 Mobile App' },
    headline: {
      id: 'Aplikasi Android/iOS khusus untuk pelanggan atau tim lapangan',
      en: 'Dedicated Android/iOS app for customers or field teams',
    },
    benefits: [
      { id: 'Pelanggan pesan ulang atau cek poin lebih praktis', en: 'Easier repeat ordering & loyalty tracking' },
      { id: 'Tim lapangan bisa absen GPS & kirim foto laporan langsung', en: 'Field crew checks in via GPS & uploads photo proof' },
      { id: 'Notifikasi langsung muncul di HP saat ada transaksi baru', en: 'Instant push alerts on new orders' },
    ],
    timeline: { id: '3 – 6 Minggu Siap Pakai', en: '3 – 6 Weeks Ready' },
    demoTab: 'mobile',
  },
  {
    id: 'business',
    shortLabel: { id: '🏪 Kasir & Bisnis', en: '🏪 POS & Business' },
    headline: {
      id: 'Kasir cepat, stok terpantau & pembukuan tanpa selisih',
      en: 'Fast checkout, live stock & error-free bookkeeping',
    },
    benefits: [
      { id: 'Cetak struk Bluetooth cepat & support QRIS / Tunai', en: 'Fast thermal receipts with QRIS & Cash support' },
      { id: 'Stok berkurang otomatis & laporan omzet masuk ke HP pemilik', en: 'Auto stock deduction & daily profit summary' },
      { id: 'Cocok untuk toko, warkop, klinik, hingga administrasi sekolah', en: 'Built for retail, cafes, clinics & school billing' },
    ],
    timeline: { id: '2 – 4 Minggu Siap Pakai', en: '2 – 4 Weeks Ready' },
    demoTab: 'business',
  },
  {
    id: 'network',
    shortLabel: { id: '📡 Jaringan & Server', en: '📡 Network & Server' },
    headline: {
      id: 'Internet kantor stabil anti-putus & server aman ter-backup',
      en: 'Reliable fail-safe office WiFi & backed-up cloud servers',
    },
    benefits: [
      { id: 'Jalur internet cadangan otomatis aktif jika provider utama gangguan', en: 'Automatic backup internet when main ISP drops' },
      { id: 'WiFi tamu dipisah dari jaringan kasir/kantor agar tidak lemot', en: 'Guest WiFi isolated from office & POS bandwidth' },
      { id: 'Server aplikasi cepat dengan backup otomatis setiap hari', en: 'Fast app server with daily encrypted backups' },
    ],
    timeline: { id: '3 – 10 Hari Siap Pakai', en: '3 – 10 Days Ready' },
    demoTab: 'infra',
  },
  {
    id: 'iot',
    shortLabel: { id: '⚙️ Alat Pintar IoT', en: '⚙️ Smart IoT' },
    headline: {
      id: 'Pantau suhu, kebun, parkir, atau kartu akses langsung dari HP',
      en: 'Monitor farms, parking gates, or RFID cards straight from your phone',
    },
    benefits: [
      { id: 'Alat menyalakan pompa, kipas, atau palang parkir otomatis', en: 'Automatically runs pumps, fans, or parking gates' },
      { id: 'Peringatan langsung ke WhatsApp/HP jika ada kondisi darurat', en: 'Instant phone alerts if thresholds are exceeded' },
      { id: 'Dikirim rapi siap colok & dipandu sampai menyala sempurna', en: 'Delivered plug-and-play with full setup guidance' },
    ],
    timeline: { id: '2 – 5 Minggu Siap Pakai', en: '2 – 5 Weeks Ready' },
    demoTab: 'iot',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website',
    title: { id: 'Website & Portal Usaha', en: 'Business Website & Portal' },
    plainBenefit: {
      id: 'Tampil meyakinkan di Google, katalog rapi, dan laporan mudah dicek dari HP.',
      en: 'Look trustworthy on Google with clean catalogs and mobile-friendly reports.',
    },
    examples: { id: 'Company profile, toko online, portal order mitra', en: 'Company profile, web store, B2B portal' },
    priceJuta: [2.5, 8],
    weeks: [1, 3],
  },
  {
    id: 'mobile',
    title: { id: 'Aplikasi Mobile (Android/iOS)', en: 'Mobile App (Android/iOS)' },
    plainBenefit: {
      id: 'Aplikasi ringan untuk pelanggan pesan ulang atau tim lapangan lapor tugas.',
      en: 'Fast mobile apps for customer ordering or field crew reporting.',
    },
    examples: { id: 'Aplikasi pelanggan, kurir, teknisi, absen GPS', en: 'Customer app, courier, field crew, GPS attendance' },
    priceJuta: [5, 15],
    weeks: [3, 6],
  },
  {
    id: 'ai',
    title: { id: 'AI Agent & Otomasi Cerdas', en: 'AI Agent & Smart Automation' },
    plainBenefit: {
      id: 'AI serba bisa: layani pesan 24/7, olah dokumen, catat order & bantu operasional otomatis.',
      en: 'All-around AI Agent: handle 24/7 chats, read docs, log orders & automate workflows.',
    },
    examples: { id: 'AI CS multi-channel, baca dokumen, rekap & workflow otomatis', en: 'Omnichannel AI, doc reader, automated workflows' },
    priceJuta: [3, 10],
    weeks: [1, 4],
  },
  {
    id: 'business',
    title: { id: 'Sistem Kasir (POS) & Pembukuan', en: 'POS Cashier & Business Ops' },
    plainBenefit: {
      id: 'Hitung belanja otomatis, cetak struk, pantau stok & laporan laba harian.',
      en: 'Fast receipt checkout, live stock control & daily profit reports.',
    },
    examples: { id: 'Kasir toko/warkop, tagihan SPP sekolah, gudang', en: 'Retail/cafe POS, school billing, warehouse' },
    priceJuta: [3.5, 12],
    weeks: [2, 5],
  },
  {
    id: 'network',
    title: { id: 'Jaringan Kantor & VPN Cabang', en: 'Office Network & Branch VPN' },
    plainBenefit: {
      id: 'WiFi lancar, internet cadangan otomatis & sambungan aman antar cabang.',
      en: 'Fast WiFi, automatic ISP failover & secure multi-branch links.',
    },
    examples: { id: 'MikroTik, pemisahan WiFi tamu & staf, VPN kantor', en: 'MikroTik, guest/staff VLAN, office VPN' },
    priceJuta: [2, 7],
    weeks: [1, 2],
  },
  {
    id: 'server',
    title: { id: 'Server Cloud & Backup Otomatis', en: 'Cloud Server & Auto-Backup' },
    plainBenefit: {
      id: 'Website & aplikasi tetap kencang saat ramai plus cadangan data tiap hari.',
      en: 'Keep apps fast under heavy traffic with daily automated backups.',
    },
    examples: { id: 'Setup VPS aman, domain SSL, monitoring alert', en: 'Hardened VPS, SSL domains, health alerts' },
    priceJuta: [1.5, 6],
    weeks: [1, 2],
  },
  {
    id: 'iot',
    title: { id: 'Alat Pintar (IoT) & Sensor', en: 'Smart IoT Hardware & Sensors' },
    plainBenefit: {
      id: 'Alat otomatis yang bisa dipantau dan dikendalikan jarak jauh lewat HP.',
      en: 'Automated field hardware controlled remotely from your phone.',
    },
    examples: { id: 'Siram kebun otomatis, parkir QR, sensor suhu, RFID', en: 'Auto irrigation, QR parking, climate sensors, RFID' },
    priceJuta: [3, 12],
    weeks: [2, 5],
  },
  {
    id: 'custom',
    title: { id: 'Integrasi Khusus & Lainnya', en: 'Custom Integrations & Other' },
    plainBenefit: {
      id: 'Sambungkan aplikasi lama Anda ke QRIS, WhatsApp, atau perbaikan sistem.',
      en: 'Connect existing tools to QRIS payments, WhatsApp, or upgrade legacy apps.',
    },
    examples: { id: 'Payment gateway QRIS, perbaiki web/server lemot', en: 'QRIS automation, speed/security rescue' },
    priceJuta: [2, 8],
    weeks: [1, 3],
  },
];

export const PORTFOLIO_DATA: PortfolioProject[] = [
  {
    id: 'biz-portal',
    category: 'website_biz',
    categoryLabel: { id: 'Website & Bisnis', en: 'Website & Business' },
    title: { id: 'Portal Order Mitra & Dashboard Penjualan Harian', en: 'Partner Order Portal & Daily Sales Dashboard' },
    summary: {
      id: 'Mitra toko pesan barang langsung dari web, invoice otomatis terbit, dan pemilik melihat omzet dari HP.',
      en: 'Retail partners order directly online with instant invoices and live mobile profit reports.',
    },
    problem: {
      id: 'Order lewat chat panjang sering salah hitung harga grosir dan admin habis waktu merekap ke Excel.',
      en: 'Manual chat ordering caused pricing errors and hours of daily spreadsheet work.',
    },
    solution: {
      id: 'Portal web super ringan dengan harga otomatis sesuai jumlah beli, cetak faktur PDF, dan rekap harian.',
      en: 'Built a lightweight order portal with automated bulk pricing, PDF invoices, and live analytics.',
    },
    resultBadge: { id: 'Proses order 75% lebih cepat', en: '75% faster order processing' },
    impact: [
      { id: 'Waktu rekap harian turun dari 3 jam jadi 5 menit', en: 'Daily admin recap cut from 3 hrs to 5 mins' },
      { id: 'Nol salah hitung harga & stok barang', en: 'Zero pricing & stock mismatch' },
    ],
    simType: 'website',
  },
  {
    id: 'ai-wa-cs',
    category: 'ai',
    categoryLabel: { id: 'AI Agent', en: 'AI Agent' },
    title: { id: 'AI Agent Pintar 24 Jam (Layanan, Data & Booking Otomatis)', en: '24/7 Smart AI Agent (Support, Data & Auto-Booking)' },
    summary: {
      id: 'AI Agent yang memahami dokumen, katalog & aturan usaha untuk melayani chat, cek data, dan mencatat order otomatis.',
      en: 'AI Agent trained on your docs, catalog & rules to answer inquiries, check data, and log orders.',
    },
    problem: {
      id: 'Banyak permintaan pelanggan & tugas admin menumpuk di luar jam kerja atau saat tim sedang sibuk.',
      en: 'Customer requests and admin tasks piled up after hours or during peak workloads.',
    },
    solution: {
      id: 'AI Agent terhubung ke database & berbagai channel (Web, WhatsApp, Telegram, internal) untuk merespons dan memproses tugas otomatis.',
      en: 'Connected an AI Agent to business databases and channels (Web, WhatsApp, Telegram, internal) to handle tasks automatically.',
    },
    resultBadge: { id: 'Respon cepat < 3 detik 24/7', en: 'Sub-3s responses 24/7' },
    impact: [
      { id: 'Konversi & kecepatan layanan naik hingga +40%', en: 'Up to +40% lift in response & conversion' },
      { id: 'Mengurangi 80% pekerjaan berulang tim & admin', en: '80% fewer repetitive admin & team tasks' },
    ],
    simType: 'ai',
  },
  {
    id: 'pos-rfid',
    category: 'website_biz',
    categoryLabel: { id: 'Bisnis & Kasir', en: 'Business & POS' },
    title: { id: 'Kasir Cepat Bluetooth & Pembayaran Kartu RFID', en: 'Fast Bluetooth POS & Cashless RFID Card System' },
    summary: {
      id: 'Kasir warkop/toko & pembayaran tagihan santri cukup tap kartu atau scan QRIS, struk langsung tercetak.',
      en: 'Retail POS & tuition/canteen payments via card tap or QRIS with instant thermal receipts.',
    },
    problem: {
      id: 'Pencatatan manual bikin antrean kasir lama dan sering terjadi selisih uang di akhir hari.',
      en: 'Manual ledgers slowed down queues and caused end-of-day cash discrepancies.',
    },
    solution: {
      id: 'Aplikasi kasir yang terhubung printer thermal, kartu RFID/QRIS, dan notifikasi otomatis ke WhatsApp.',
      en: 'POS software linked with thermal printers, RFID/QRIS readers, and automatic WhatsApp alerts.',
    },
    resultBadge: { id: 'Antrean 3x lebih cepat', en: '3x faster checkout' },
    impact: [
      { id: 'Tutup kas harian selesai dalam 1 kali klik', en: 'Daily cash close finished in 1 click' },
      { id: 'Seluruh transaksi tercatat rapi 100% transparan', en: '100% transparent digital transaction log' },
    ],
    simType: 'pos_pesantren',
  },
  {
    id: 'mobile-field',
    category: 'mobile',
    categoryLabel: { id: 'Aplikasi Mobile', en: 'Mobile App' },
    title: { id: 'Aplikasi Tim Lapangan, Absen GPS & Bukti Kerja', en: 'Field Crew App, GPS Check-in & Photo Proof' },
    summary: {
      id: 'Karyawan/teknisi cukup buka aplikasi HP untuk absen lokasi, foto hasil kerja, dan tanda tangan klien.',
      en: 'Technicians & staff check in by GPS, snap work photos, and capture client sign-offs in one app.',
    },
    problem: {
      id: 'Kantor kesulitan memantau kunjungan luar kota dan laporan kertas sering hilang atau terlambat.',
      en: 'Management lacked real-time field visibility and paper reports arrived late.',
    },
    solution: {
      id: 'Aplikasi Android ringan yang tetap jalan meski sinyal lemah dan otomatis mengirim laporan saat online.',
      en: 'Offline-capable mobile app that auto-syncs verified GPS check-ins and photos to the office.',
    },
    resultBadge: { id: 'Laporan selesai di hari sama', en: 'Same-day verified reports' },
    impact: [
      { id: 'Tanpa input ulang kertas di kantor', en: 'Zero paper form re-entry' },
      { id: 'Pemilik langsung tahu progres tiap tugas', en: 'Live visibility on every field job' },
    ],
    simType: 'mobile',
  },
  {
    id: 'net-server-failover',
    category: 'infra',
    categoryLabel: { id: 'Jaringan & Server', en: 'Network & Server' },
    title: { id: 'Jaringan Multi-Cabang Anti-Putus & Server Cloud Aman', en: 'Fail-Safe Multi-Branch Network & Cloud Server' },
    summary: {
      id: 'Menyatukan 4 cabang dengan 2 jalur internet cadangan otomatis plus server aplikasi dengan backup harian.',
      en: 'Connected 4 branches with auto-backup ISP failover plus an application server with daily snapshots.',
    },
    problem: {
      id: 'Saat satu provider internet gangguan, kasir ikut mati total dan WiFi pengunjung membuat staf lemot.',
      en: 'Single-ISP dropouts halted store checkouts while guest WiFi slowed down internal operations.',
    },
    solution: {
      id: 'Pengaturan router dual-ISP otomatis, pemisahan jalur WiFi tamu vs kasir, VPN cabang, dan backup server cloud.',
      en: 'Dual-ISP auto-failover router, separate guest/staff WiFi lanes, branch VPN, and cloud backups.',
    },
    resultBadge: { id: 'Uptime 99.9% anti-gangguan', en: '99.9% uptime stability' },
    impact: [
      { id: 'Pindah jalur otomatis < 2 detik saat internet utama mati', en: 'Sub-2s automatic failover on outages' },
      { id: 'Data usaha aman dengan cadangan otomatis tiap malam', en: 'Zero data loss with nightly backups' },
    ],
    simType: 'network',
  },
  {
    id: 'iot-smart-parking',
    category: 'iot',
    categoryLabel: { id: 'Alat Pintar IoT', en: 'Smart IoT' },
    title: { id: 'Parkir Otomatis QR & Monitor Sensor via HP', en: 'Smart QR Parking Gate & Live Mobile Monitor' },
    summary: {
      id: 'Palang parkir terbuka otomatis dengan scan QR, menghitung tarif otomatis, dan menampilkan slot kosong.',
      en: 'Opens parking gates via QR scan, calculates fees automatically, and shows available spots live.',
    },
    problem: {
      id: 'Pengunjung antre mencari parkir kosong dan karcis kertas rawan selisih hitungan pemasukan.',
      en: 'Drivers queued for open bays while paper tickets caused revenue leakage.',
    },
    solution: {
      id: 'Sensor slot parkir + scanner QR + alat penggerak palang otomatis yang terhubung ke layar kasir & HP.',
      en: 'Bay sensors + QR scanner + automated gate controller synced live to cashier & mobile screens.',
    },
    resultBadge: { id: 'Antrean gerbang turun 70%', en: '70% shorter gate queues' },
    impact: [
      { id: 'Pemasukan parkir tercatat 100% otomatis', en: '100% digitally tracked parking income' },
      { id: 'Pengemudi langsung tahu jumlah slot kosong', en: 'Real-time open bay visibility' },
    ],
    simType: 'iot_parking',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: { id: 'Ngobrol Santai (Gratis)', en: 'Free Friendly Chat' },
    desc: {
      id: 'Ceritakan masalah bisnis Anda dengan bahasa sehari-hari. Kami bantu pilih solusi paling pas & hemat.',
      en: 'Tell us your business bottlenecks in plain words. We help pick the most practical solution.',
    },
  },
  {
    num: '02',
    title: { id: 'Lihat Rancangan & Biaya', en: 'Clear Plan & Quote' },
    desc: {
      id: 'Anda lihat gambaran tampilannya beserta rincian biaya & waktu yang transparan sebelum pengerjaan dimulai.',
      en: 'Review visual previews, transparent pricing, and timeline before any work begins.',
    },
  },
  {
    num: '03',
    title: { id: 'Dibuat & Dicoba Bersama', en: 'Build & Test Together' },
    desc: {
      id: 'Progres bisa dipantau berkala dan langsung Anda uji coba supaya hasilnya benar-benar nyaman dipakai.',
      en: 'Track steady progress and test early previews so everything feels effortless to use.',
    },
  },
  {
    num: '04',
    title: { id: 'Siap Pakai & Dibimbing', en: 'Launch & Team Training' },
    desc: {
      id: 'Sistem kami pasang sampai jalan, tim Anda diajari cara pakainya, dan ada garansi pendampingan.',
      en: 'We deploy everything cleanly, train your staff, and back it up with ongoing support.',
    },
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'f1',
    question: {
      id: 'Saya kurang paham istilah IT, apakah tetap bisa konsultasi?',
      en: 'I do not know technical IT terms—can I still consult?',
    },
    answer: {
      id: 'Tentu saja! Anda cukup ceritakan kendala usaha Anda (misal: "saya mau kasir yang laporannya masuk HP" atau "saya mau WhatsApp dibalas otomatis"). Kami yang urus sisi teknisnya dari awal sampai beres.',
      en: 'Of course! Just tell us what you want to achieve in everyday words and we handle all technical details end-to-end.',
    },
  },
  {
    id: 'f2',
    question: {
      id: 'Apakah bisa pesan satu layanan dulu lalu ditambah nanti?',
      en: 'Can I start with one module now and expand later?',
    },
    answer: {
      id: 'Bisa banget. Anda dapat mulai dari Website atau AI Agent saja terlebih dahulu, lalu di kemudian hari disambungkan dengan Aplikasi HP, Kasir, Server, atau Alat IoT tanpa harus bongkar ulang dari nol.',
      en: 'Yes! Start with a single module like a Website or AI Agent, then seamlessly add Mobile Apps, POS, Cloud, or IoT later.',
    },
  },
  {
    id: 'f3',
    question: {
      id: 'Bagaimana sistem pembayaran dan kepemilikan aksesnya?',
      en: 'How do payments and account ownership work?',
    },
    answer: {
      id: 'Pembayaran bisa bertahap (DP setelah sepakat, pelunasan saat sistem siap pakai). Semua domain, server, dan source code diserahkan penuh menjadi milik Anda.',
      en: 'Payments are milestone-based, and 100% of domains, servers, and source code are handed over to you.',
    },
  },
  {
    id: 'f4',
    question: {
      id: 'Apakah ada garansi & bantuan kalau nanti butuh panduan?',
      en: 'Is there warranty and support after launch?',
    },
    answer: {
      id: 'Setiap proyek sudah termasuk panduan pemakaian singkat untuk tim Anda serta garansi perbaikan gratis dan bantuan langsung via WhatsApp.',
      en: 'Every delivery includes concise team training guides, free bug-fix warranty, and direct WhatsApp assistance.',
    },
  },
];
