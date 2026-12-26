/**
 * Nada Salsabilah — Verified Portfolio Dataset structured identically to
 * the Juna Kortüm template flow (Hero → Work → More Sites → About → Services → Process → Voices → Awards → Footer / Write).
 */

export interface ProjectMockupScreen {
  id: string;
  labelEn: string;
  labelId: string;
  path: string;
  src: string;
  isLandscape?: boolean;
}

export const XENTRA_MOCKUP_SCREENS: ProjectMockupScreen[] = [
  {
    id: 'dashboard',
    labelEn: 'Dashboard',
    labelId: 'Dashboard',
    path: 'xentra.warehouse/dashboard',
    src: '/images/projects/xentra/dashboard.png',
  },
  {
    id: 'login',
    labelEn: 'Login Page',
    labelId: 'Halaman Login',
    path: 'xentra.warehouse/login',
    src: '/images/projects/xentra/login.jpg',
    isLandscape: true,
  },
];

export const AL_AKBAR_MOBILE_SCREENS: ProjectMockupScreen[] = [
  {
    id: 'onboarding',
    labelEn: 'Onboarding',
    labelId: 'Onboarding',
    path: 'alquranakbar.id/welcome',
    src: '/images/projects/al-akbar/onboarding.png',
  },
  {
    id: 'beranda',
    labelEn: 'Home',
    labelId: 'Beranda',
    path: 'alquranakbar.id/home',
    src: '/images/projects/al-akbar/beranda.png',
  },
  {
    id: 'detail-pesanan',
    labelEn: 'Order Detail',
    labelId: 'Detail Pesanan',
    path: 'alquranakbar.id/order',
    src: '/images/projects/al-akbar/detail-pesanan.png',
  },
  {
    id: 'pembayaran',
    labelEn: 'QRIS Payment',
    labelId: 'Pembayaran',
    path: 'alquranakbar.id/payment',
    src: '/images/projects/al-akbar/pembayaran.png',
  },
];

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
  image: string;
  palette: [string, string, string];
  layoutType:
    | 'ardoise'
    | 'tierra'
    | 'liore'
    | 'sorel'
    | 'slatehouse'
    | 'gateless'
    | 'florilegium'
    | 'livia'
    | 'halftime';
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
    name: 'CV Xentra Laundry Palembang',
    url: 'xentra.warehouse',
    tagline: 'Manajemen Stock',
    meta: 'KP Expo 2026',
    category: 'KP Expo 2026',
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
    name: 'Museum Al-Qur’an Akbar Palembang',
    url: 'alquranakbar.id',
    tagline: 'Pariwisata Religi Berbasis Informasi dan Tiket Online',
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
  // Row 0, Col 0 (Left-Top — Sorel monochrome art direction style)
  {
    id: 'g-sendrata-stage',
    title: 'Sendrata',
    role: 'Creative Lead',
    year: '2025',
    url: 'sendrata.umdp.ac.id',
    summary: 'Arahan visual pementasan seni & publikasi digital UKM Sendrata Universitas Multi Data Palembang.',
    image: '/images/juna/more_monochrome_art.jpg',
    palette: ['#141416', '#ffffff', '#d4d4d8'],
    layoutType: 'sorel',
    headline: 'Art direction.\nDigital craft.',
    subline: 'UKM SENDRATA · UMDP',
  },
  // Row 0, Col 1 (Center-Top — Tierra warm architectural studio style)
  {
    id: 'g-design-systems',
    title: 'Tierra UI',
    role: 'Design System',
    year: '2026',
    url: 'systems.nadasalsa.dev',
    summary: 'Eksplorasi sistem desain arsitektural, tipografi editorial, dan dokumentasi komponen Figma.',
    image: '/images/juna/glass_creative.jpg',
    palette: ['#3d2a21', '#fff8f2', '#e8d8cc'],
    layoutType: 'tierra',
    headline: 'Design house.',
    subline: 'COMPONENTS · TOKENS · FIGMA',
  },
  // Row 0, Col 2 (Right-Top — Florilegium sunlit hills SaaS hero style)
  {
    id: 'g-xentra-saas',
    title: 'Xentra Cloud',
    role: 'Warehouse SaaS',
    year: '2026',
    url: 'xentra.warehouse',
    summary: 'Dashboard manajemen stok gudang CV Xentra Palembang dengan alert low-stock & laporan Excel/PDF.',
    image: '/images/projects/xentra/dashboard.png',
    palette: ['#18362a', '#ffffff', '#e4f0e8'],
    layoutType: 'florilegium',
    headline: 'Track every item\nbefore it runs low',
    subline: 'CV Xentra Mesin Laundry · Kerja Praktik',
  },
  // Row 1, Col 0 (Left-Mid — Slatehouse crisp white agency split-screen style)
  {
    id: 'g-xentra-studio',
    title: 'Xentra Flow',
    role: 'Dashboard UI',
    year: '2026',
    url: 'flow.xentra.warehouse',
    summary: 'Perancangan alur stock-in/out otomatis, master data CSV, dan tampilan monitoring owner.',
    image: '/images/projects/xentra/login.jpg',
    palette: ['#faf8f7', '#181415', '#7c6f72'],
    layoutType: 'slatehouse',
    headline: 'Clarity that\nscales daily.',
    subline: 'User flows, dashboards & clean handoff specs.',
  },
  // Row 1, Col 1 (THE FULL-BLEED CENTERPIECE #5 — Ardoise twilight architecture style!)
  {
    id: 'g-alquran-akbar',
    title: 'Al-Qur’an Akbar',
    role: 'Tourism & QRIS',
    year: '2026',
    url: 'alquranakbar.id',
    summary: 'Website pariwisata religi & tiket online QRIS Museum Al-Qur’an Akbar Palembang — terbit di MDP Student Conference 5(2).',
    image: '/images/juna/more_center_hero.jpg',
    palette: ['#1d1c22', '#ffffff', '#dcd8e2'],
    layoutType: 'ardoise',
    headline: 'Al-Akbar',
    subline: 'We craft digital journeys for Palembang’s religious heritage.',
  },
  // Row 1, Col 2 (Right-Mid — Livia & Tomas airy watercolor Nusantara folklore style)
  {
    id: 'g-nusaleka',
    title: 'Nusaleka',
    role: 'Folklore App',
    year: '2026',
    url: 'nusaleka.app',
    summary: '8 layar aplikasi mobile cerita rakyat Nusantara dengan pencarian, filter daerah, dan favorit tersimpan.',
    image: '/images/juna/more_watercolor_nusantara.jpg',
    palette: ['#f8f5ef', '#2c3d4f', '#5c6d7e'],
    layoutType: 'livia',
    headline: 'Nusaleka',
    subline: 'INDONESIAN FOLKLORE & LEGENDS · 8 SCREENS',
  },
  // Row 2, Col 0 (Left-Bottom — Gateless warm sunlit portal style)
  {
    id: 'g-rest-portal',
    title: 'API Studio',
    role: 'REST & NoSQL',
    year: '2026',
    url: 'api.nadasalsa.dev',
    summary: 'Integrasi RESTful API, basis data NoSQL, autentikasi JWT, dan pengujian endpoint Postman.',
    image: '/images/juna/glass_webapi.jpg',
    palette: ['#d8cfc6', '#ffffff', '#f4ece4'],
    layoutType: 'gateless',
    headline: 'A cleaner\npoint of view.',
    subline: 'RESTFUL API · JWT · POSTMAN',
  },
  // Row 2, Col 1 (Center-Bottom — Lioré London dark luxury editorial split style)
  {
    id: 'g-mdp-journal',
    title: 'MDP Vol. 5(2)',
    role: 'Publication',
    year: '2026',
    url: 'doi.org/10.35957',
    summary: 'Publikasi ilmiah MDP Student Conference 2026 studi kasus pariwisata religi & tiket online Palembang.',
    image: '/images/juna/voice_1.jpg',
    palette: ['#151214', '#fff5f8', '#c4b4ba'],
    layoutType: 'liore',
    headline: 'Research is\nno accident,\nit is craft.',
    subline: 'MDP STUDENT CONFERENCE · 2026',
  },
  // Row 2, Col 2 (Right-Bottom — Half Time bright minimalist editorial tech style)
  {
    id: 'g-design-docs',
    title: 'Spec Kit',
    role: 'Design Docs',
    year: '2026',
    url: 'specs.nadasalsa.dev',
    summary: 'Dokumentasi antarmuka, diagram alur draw.io, dan spesifikasi komponen siap dikembangkan.',
    image: '/images/juna/glass_dashboard.jpg',
    palette: ['#f9f6f7', '#2b1220', '#7e5a6b'],
    layoutType: 'halftime',
    headline: 'Built in Figma.\nShipped in code.',
    subline: 'DESIGN DOCUMENTATION · UMDP',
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
