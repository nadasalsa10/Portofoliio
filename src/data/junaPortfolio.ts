/**
 * Nada Salsabilah — Verified Portfolio Dataset structured identically to
 * the Juna Kortüm template flow (Hero → Work → More Sites → About → Services → Process → Voices → Awards → Footer / Write).
 */

export interface FeaturedWorkItem {
  id: string;
  name: string;
  url: string;
  tagline: string;
  meta: string;
  category: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  themeBg: string;
  themeAccent: string;
  themeSurface: string;
  themeText: string;
  doiUrl?: string;
}

export interface GallerySiteItem {
  id: string;
  title: string;
  role: string;
  year: string;
  url: string;
  summary: string;
  palette: [string, string, string];
  layoutType: 'dashboard' | 'editorial' | 'mobile' | 'booking' | 'api' | 'campus' | 'minimal' | 'portal' | 'system';
  headline: string;
  subline: string;
}

export interface ServiceRowItem {
  id: string;
  leftWord: string;
  rightWord: string;
  priceLabel: string;
  description: string;
  iconImage: string;
  fallbackSymbol: string;
}

export interface ProcessStepItem {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}

export interface VoiceItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  portrait: string;
  initials: string;
  toneBg: string;
}

export interface AwardRowItem {
  year: string;
  title: string;
  organization: string;
  project: string;
  href?: string;
}

export const NADA_INFO = {
  fullName: 'Nada Salsabilah',
  firstName: 'Nada',
  brand: 'Nada Salsabilah',
  heroLeft: 'Hello,',
  heroRight: 'I’m Nada',
  phoneHeadline: 'I design and\nbuild websites',
  phoneSubline: 'Palembang, Indonesia · S1 Sistem Informasi UMDP · IPK 3.55',
  heroNoteLine1: 'UI/UX design, dashboards & web development',
  heroNoteLine2: 'UMDP Semester 5 · Open for internship',
  email: 'naduyeu1005@gmail.com',
  phone: '089503215283',
  whatsappUrl: 'https://wa.me/6289503215283',
  linkedinUrl: 'https://www.linkedin.com/in/nada-salsabilah-98779743b',
  githubUrl: 'https://github.com/nadasalsa10',
  location: 'Palembang, Indonesia',
  university: 'Universitas Multi Data Palembang',
  gpa: '3.55 / 4.00',
  doiUrl: 'https://doi.org/10.35957/mdp-sc.v5i2.14942',
};

export const FEATURED_WORKS: FeaturedWorkItem[] = [
  {
    id: 'xentra',
    name: 'Xentra Stock',
    url: 'xentra.warehouse',
    tagline: 'Warehouse stock management dashboard',
    meta: 'Kerja Praktik UI/UX, 2026',
    category: 'Kerja Praktik',
    period: 'Sep – Nov 2026',
    role: 'UI/UX Designer · CV Xentra Mesin Laundry Palembang',
    description:
      'Merancang Sistem Informasi Manajemen Stok Gudang end-to-end — dashboard metrik real-time, peringatan low-stock berkode warna, master data Excel/CSV, stock-in/out otomatis, laporan PDF, hingga tampilan monitoring owner.',
    highlights: [
      'Dashboard metrik stok utama dengan alert low-stock berkode warna & log aktivitas terbaru',
      'Halaman master data barang lengkap dengan pencarian, filter kategori, impor & ekspor Excel/CSV',
      'Formulir stock-in & stock-out otomatis yang memperbarui jumlah persediaan dan mencatat transaksi',
      'Laporan riwayat stok ekspor Excel/PDF serta monitoring khusus owner dengan grafik tren bulanan',
    ],
    stack: ['Figma', 'Dashboard Design', 'User Flow', 'Design Docs'],
    themeBg: '#fff6f9',
    themeAccent: '#9d2b5b',
    themeSurface: '#fce8f0',
    themeText: '#2c0e1d',
  },
  {
    id: 'alquran-akbar',
    name: 'Al-Qur’an Akbar',
    url: 'alquranakbar.id',
    tagline: 'Religious tourism & online QRIS ticketing',
    meta: 'UI/UX & MDP Publication, 2026',
    category: 'Booking App',
    period: 'Okt 2025 – Jan 2026',
    role: 'UI/UX Designer · Proyek Mata Kuliah & Jurnal MDP 5(2)',
    description:
      'Aplikasi & website informasi pariwisata religi serta pemesanan tiket online Museum Al-Qur’an Akbar Palembang — dari onboarding, login multi-kanal, peta lokasi, hingga checkout QRIS. Terbit di MDP Student Conference 2026.',
    highlights: [
      'End-to-end flow: onboarding, login (Email, Google, Facebook), registrasi & lupa kata sandi',
      'Beranda informasi museum, jenis tiket, pemilih tanggal kunjungan, dan peta lokasi terintegrasi',
      'Alur booking lengkap: form pengunjung, review pesanan, pembayaran QRIS, dan konfirmasi tiket',
      'Dipublikasikan pada MDP Student Conference Vol. 5(2) (DOI: 10.35957/mdp-sc.v5i2.14942)',
    ],
    stack: ['Figma', 'Booking Flow', 'QRIS UI', 'Research Paper'],
    themeBg: '#1c2b27',
    themeAccent: '#d9a45b',
    themeSurface: '#263b35',
    themeText: '#f7f2e8',
    doiUrl: 'https://doi.org/10.35957/mdp-sc.v5i2.14942',
  },
  {
    id: 'nusaleka',
    name: 'NUSALEKA',
    url: 'nusaleka.app',
    tagline: 'Indonesian folklore & legends mobile app',
    meta: 'Mobile UI Design, 2026',
    category: 'Mobile UI',
    period: 'Okt – Nov 2026',
    role: 'UI/UX Designer · Proyek Tim Aplikasi Mobile',
    description:
      'Aplikasi mobile untuk membaca dan menjelajahi cerita rakyat serta legenda Nusantara melalui 8 layar UI terstruktur — dilengkapi pencarian kata kunci, filter berdasarkan daerah, dan halaman favorit tersimpan.',
    highlights: [
      '8 layar mobile UI: autentikasi sign-in/registrasi, home discovery, katalog legenda, dan reader detail',
      'Tampilan bacaan panjang yang nyaman (contoh: legenda Malin Kundang) dengan tipografi editorial',
      'Sistem pencarian kata kunci, filter wilayah Nusantara, dan bookmark cerita favorit pribadi',
    ],
    stack: ['Figma', 'Mobile UI', '8 Screens', 'Prototyping'],
    themeBg: '#fdf6ee',
    themeAccent: '#b8503c',
    themeSurface: '#f6e7d7',
    themeText: '#2c1c15',
  },
  {
    id: 'sendrata',
    name: 'Sendrata UMDP',
    url: 'sendrata.umdp.ac.id',
    tagline: 'Campus arts & creative direction hub',
    meta: 'Creative Lead, 2025–2026',
    category: 'Leadership',
    period: 'Agu 2025 – Agu 2026',
    role: 'Creative Lead · UKM Sendrata Universitas Multi Data Palembang',
    description:
      'Arahan kreatif, identitas visual kampanye acara, dan dokumentasi komunikasi digital untuk UKM Sendrata Universitas Multi Data Palembang bersama tim lintas fungsi.',
    highlights: [
      'Memimpin arahan visual & materi publikasi kegiatan seni mahasiswa UMDP',
      'Mengatur pembagian tugas tim desain lintas divisi agar pengiriman selalu tepat waktu',
      'Membangun template visual yang konsisten menggunakan Figma dan Canva',
    ],
    stack: ['Creative Lead', 'Figma', 'Canva', 'Teamwork'],
    themeBg: '#2b1322',
    themeAccent: '#f29bc0',
    themeSurface: '#401c33',
    themeText: '#fff5f9',
  },
];

export const MORE_SITES: GallerySiteItem[] = [
  {
    id: 'g-xentra-owner',
    title: 'Xentra Owner View',
    role: 'Analytics & Audit Log',
    year: '2026',
    url: 'owner.xentra.warehouse',
    summary: 'Tampilan read-only khusus pemilik CV Xentra dengan tren stok bulanan dan audit log.',
    palette: ['#4d1330', '#9d2b5b', '#ffd1e5'],
    layoutType: 'dashboard',
    headline: 'Monthly Stock Trends',
    subline: 'Owner Read-Only Audit',
  },
  {
    id: 'g-qris-flow',
    title: 'QRIS Ticket Checkout',
    role: 'Payment Experience',
    year: '2026',
    url: 'pay.alquranakbar.id',
    summary: 'Layar pembayaran QRIS cepat dan tiket digital instan untuk Museum Al-Qur’an Akbar.',
    palette: ['#18312b', '#2d5c50', '#f0cf8c'],
    layoutType: 'booking',
    headline: 'Instant QRIS Pass',
    subline: 'Museum Al-Qur’an Akbar',
  },
  {
    id: 'g-nusaleka-reader',
    title: 'Malin Kundang Reader',
    role: 'Long-form Mobile UI',
    year: '2026',
    url: 'read.nusaleka.app',
    summary: 'Pengalaman baca cerita rakyat panjang dengan filter provinsi & daftar favorit.',
    palette: ['#f9efe5', '#b8503c', '#3b241c'],
    layoutType: 'mobile',
    headline: 'Legenda Nusantara',
    subline: 'Sumatera Barat · Favorit',
  },
  {
    id: 'g-rest-postman',
    title: 'RESTful API & JWT Lab',
    role: 'Backend & API Testing',
    year: '2026',
    url: 'api.nadasalsa.dev',
    summary: 'Arsitektur endpoint RESTful API dengan NoSQL database, JWT auth, dan koleksi Postman.',
    palette: ['#26142e', '#7e3b94', '#f7b2d9'],
    layoutType: 'api',
    headline: 'JWT Auth · NoSQL',
    subline: 'Postman Tested Endpoints',
  },
  {
    id: 'g-mdp-paper',
    title: 'MDP Conference 5(2)',
    role: 'Scientific Publication',
    year: '2026',
    url: 'doi.org/10.35957',
    summary: 'Publikasi ilmiah pengembangan website pariwisata religi & tiket online Palembang.',
    palette: ['#fff6fa', '#b33069', '#380f23'],
    layoutType: 'editorial',
    headline: 'Pariwisata Religi',
    subline: 'MDP Student Conference',
  },
  {
    id: 'g-sendrata-stage',
    title: 'UKM Sendrata Showcase',
    role: 'Creative Lead · UMDP',
    year: '2025',
    url: 'sendrata.umdp.ac.id',
    summary: 'Identitas visual pementasan seni & publikasi digital UKM Sendrata Palembang.',
    palette: ['#381026', '#d64c89', '#ffe1ef'],
    layoutType: 'campus',
    headline: 'Seni & Ekspresi',
    subline: 'UKM Sendrata UMDP',
  },
  {
    id: 'g-wireframe-kit',
    title: 'User Flow & draw.io',
    role: 'Information Architecture',
    year: '2026',
    url: 'flows.nadasalsa.dev',
    summary: 'Diagram alur pengguna, pemetaan sistem informasi, dan wireframe low-to-high fidelity.',
    palette: ['#f6e7ef', '#8d2455', '#2a0c1b'],
    layoutType: 'system',
    headline: 'End-to-End Flows',
    subline: 'draw.io · Figma Systems',
  },
  {
    id: 'g-xentra-csv',
    title: 'Master Data & Export',
    role: 'Enterprise Table UI',
    year: '2026',
    url: 'data.xentra.warehouse',
    summary: 'Tabel master barang gudang dengan filter cepat, impor CSV/Excel, dan laporan PDF.',
    palette: ['#2c1322', '#c85086', '#ffeaf3'],
    layoutType: 'portal',
    headline: 'Excel & PDF Engine',
    subline: 'Zero-Error Stock Entry',
  },
  {
    id: 'g-design-docs',
    title: 'Design Documentation',
    role: 'Handoff & Specs',
    year: '2026',
    url: 'specs.nadasalsa.dev',
    summary: 'Dokumentasi komponen, spesifikasi interaktif, dan laporan akademik terstruktur.',
    palette: ['#fef3f7', '#a62c63', '#361022'],
    layoutType: 'minimal',
    headline: 'Clean Specs',
    subline: 'Ready for Developers',
  },
];

export const ABOUT_PARAGRAPHS = [
  'I’m a 5th-semester Information Systems student at Universitas Multi Data Palembang (GPA 3.55/4.00) focusing on UI/UX design and web development.',
  'I design clear dashboards, mobile booking flows, and interactive prototypes in Figma — and bridge them cleanly with RESTful APIs, NoSQL databases, and developer-ready documentation.',
];

export const SERVICES_LIST: ServiceRowItem[] = [
  {
    id: 'uiux',
    leftWord: 'UI/UX',
    rightWord: 'Design',
    priceLabel: 'Figma · Prototypes',
    description: 'User flows, wireframes, desktop & mobile prototypes built clearly from research to handoff',
    iconImage: '/images/juna/glass_uiux.jpg',
    fallbackSymbol: '◈',
  },
  {
    id: 'dashboard',
    leftWord: 'Dashboard',
    rightWord: 'Systems',
    priceLabel: 'Web & Mobile UI',
    description: 'Inventory dashboards, QRIS booking flows, and data-heavy tables that stay calm and legible',
    iconImage: '/images/juna/glass_dashboard.jpg',
    fallbackSymbol: '⊞',
  },
  {
    id: 'webapi',
    leftWord: 'Web &',
    rightWord: 'API Dev',
    priceLabel: 'REST · NoSQL · JWT',
    description: 'Connecting clean frontend interfaces with RESTful APIs, JWT authentication, and Postman testing',
    iconImage: '/images/juna/glass_webapi.jpg',
    fallbackSymbol: '</>',
  },
  {
    id: 'creative',
    leftWord: 'Creative',
    rightWord: 'Direction',
    priceLabel: 'Canva · draw.io',
    description: 'Visual identity, design documentation, academic reporting, and cross-functional team coordination',
    iconImage: '/images/juna/glass_creative.jpg',
    fallbackSymbol: '✦',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    timeframe: 'Phase one · Discovery',
    title: 'First we map',
    description:
      'Understanding business workflows, user pain points, and system requirements — translating goals into clear user flows in draw.io and Figma.',
    side: 'left',
  },
  {
    number: '02',
    timeframe: 'Phase two · Structure',
    title: 'Then the flows',
    description:
      'Structuring information architecture, low-fidelity wireframes, and edge cases — from low-stock alerts to multi-step QRIS checkout.',
    side: 'right',
  },
  {
    number: '03',
    timeframe: 'Phase three · Craft',
    title: 'Then the look',
    description:
      'Crafting clean, responsive desktop and mobile interfaces with reusable components, interactive Figma prototypes, and clear design specs.',
    side: 'left',
  },
  {
    number: '04',
    timeframe: 'Phase four · Delivery',
    title: 'Then it’s live',
    description:
      'Collaborating closely on web implementation, testing RESTful API & JWT endpoints in Postman, and documenting everything cleanly.',
    side: 'right',
  },
];

export const VOICES_LIST: VoiceItem[] = [
  {
    id: 'v1',
    name: 'Tim Proyek Museum Al-Qur’an Akbar',
    role: 'MDP Student Conference 5(2) · Co-authors',
    quote:
      'Nada merapikan seluruh alur pemesanan tiket hingga pembayaran QRIS dengan sangat jelas, sehingga prototipe maupun naskah publikasi kami siap dipresentasikan tepat waktu.',
    portrait: '/images/juna/voice_1.jpg',
    initials: 'MA',
    toneBg: '#a83c6b',
  },
  {
    id: 'v2',
    name: 'Operasional Gudang CV Xentra',
    role: 'Kerja Praktik · Palembang',
    quote:
      'Dashboard stok dengan peringatan low-stock berkode warna dan tampilan monitoring owner membuat pencatatan barang masuk-keluar jauh lebih mudah dipahami.',
    portrait: '/images/juna/voice_2.jpg',
    initials: 'CX',
    toneBg: '#832550',
  },
  {
    id: 'v3',
    name: 'Pengurus UKM Sendrata UMDP',
    role: 'Organisasi Kemahasiswaan · 2025–2026',
    quote:
      'Sebagai Creative Lead, Nada mampu menjaga konsistensi visual setiap acara kampus sekaligus membagi tugas tim secara terstruktur dan suportif.',
    portrait: '/images/juna/voice_3.jpg',
    initials: 'US',
    toneBg: '#9a3160',
  },
];

export const AWARDS_LIST: AwardRowItem[] = [
  {
    year: '2026',
    title: 'MDP Student Conference 5(2)',
    organization: 'DOI 10.35957/mdp-sc',
    project: 'Museum Al-Qur’an Akbar',
    href: 'https://doi.org/10.35957/mdp-sc.v5i2.14942',
  },
  {
    year: '2026',
    title: 'Kerja Praktik UI/UX Designer',
    organization: 'CV Xentra Mesin Laundry',
    project: 'Warehouse Stock System',
  },
  {
    year: '2026',
    title: 'S1 Sistem Informasi · IPK 3.55',
    organization: 'Univ. Multi Data Palembang',
    project: 'Semester 5 Aktif',
  },
  {
    year: '2025',
    title: 'Creative Lead',
    organization: 'UKM Sendrata UMDP',
    project: 'Visual & Event Direction',
  },
];
