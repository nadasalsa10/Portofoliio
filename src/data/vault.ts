/**
 * ============================================================================
 * DATA RESMI PORTOFOLIO — NADA SALSABILAH
 * Sumber: CV Resmi Nada Salsabilah (S1 Sistem Informasi · Semester 5 · UMDP)
 * Tanpa foto karakter fiksi — seluruh slot media berlabel jelas & siap diisi foto asli.
 * ============================================================================
 */

export interface StudentProfile {
  name: string;
  fullName: string;
  headline: string;
  university: string;
  universityShort: string;
  major: string;
  semester: string;
  gpa: string;
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  availability: string;
  objective: string;
  languages: string[];
  photoUrl: string | null;
}

export interface DisciplineCard {
  id: 'uiux' | 'dashboard' | 'webdev' | 'leadership';
  code: string;
  tag: string;
  title: string;
  subtitle: string;
  color: string;
  metalHex: number;
  experience: string;
  engraving: string;
  slotLabel: string;
  description: string;
  stack: string[];
}

export interface EducationItem {
  number: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpa: string;
  badge: string;
  summary: string;
}

export interface ExperienceItem {
  number: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
}

export interface PublicationItem {
  authors: string;
  year: string;
  title: string;
  venue: string;
  doiUrl: string;
  doiLabel: string;
}

export interface PortfolioProject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  context: string;
  role: string;
  period: string;
  category: 'Kerja Praktik' | 'Booking App' | 'Mobile UI';
  metricValue: string;
  metricUnit: string;
  summary: string;
  description: string;
  imageUrl: string | null;
  slotPosition: string;
  slotDescription: string;
  accent: string;
  stack: string[];
  highlights: string[];
  relatedDoi?: string;
}

export interface SkillGroup {
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface GallerySlot {
  id: string;
  positionLabel: string;
  title: string;
  caption: string;
  period: string;
  imageUrl: string | null;
}

export const STUDENT_PROFILE: StudentProfile = {
  name: 'Nada Salsabilah',
  fullName: 'Nada Salsabilah',
  headline: 'UI/UX Designer & Web Developer',
  university: 'Universitas Multi Data Palembang',
  universityShort: 'UMDP',
  major: 'S1 Sistem Informasi',
  semester: 'Semester 5 (2024 – Sekarang)',
  gpa: '3.55 / 4.00',
  location: 'Palembang, Sumatera Selatan',
  email: 'naduyeu1005@gmail.com',
  phone: '089503215283',
  whatsappUrl: 'https://wa.me/6289503215283',
  linkedinUrl: 'https://www.linkedin.com/in/nada-salsabilah-98779743b',
  linkedinLabel: 'linkedin.com/in/nada-salsabilah-98779743b',
  githubUrl: 'https://github.com/nadasalsa10',
  githubLabel: 'github.com/nadasalsa10',
  availability: 'Terbuka untuk Magang UI/UX Design & Kolaborasi Web',
  objective:
    'Mahasiswa Sistem Informasi Semester 5 di Universitas Multi Data Palembang dengan fokus pada perancangan UI/UX dan pengembangan web. Berpengalaman merancang admin dashboard, alur pemesanan (booking flow), serta prototipe interaktif melalui proyek akademik dan Kerja Praktik.',
  languages: ['Bahasa Indonesia (Native)', 'English (Intermediate)'],
  photoUrl: null,
};

export const PORTFOLIO_TICKER = [
  'Nada Salsabilah',
  'UI/UX Designer & Web Developer',
  'S1 Sistem Informasi · Semester 5 · UMDP',
  'IPK 3.55 / 4.00',
  'Figma · Canva · draw.io',
  'RESTful API · NoSQL · JWT · Postman',
  'Creative Lead · UKM Sendrata UMDP',
  'Publikasi MDP Student Conference 2026',
];

export const CORE_DISCIPLINES: DisciplineCard[] = [
  {
    id: 'uiux',
    code: '01',
    tag: 'UI/UX Design',
    title: 'UI/UX & Prototyping',
    subtitle: 'User Flow, Wireframe & Figma',
    color: '#9D5C63',
    metalHex: 0xc99399,
    experience: 'Desktop & Mobile Prototypes',
    engraving: 'Figma · User Flow · Wireframing',
    slotLabel: 'Slot Mockup UI/UX & Figma',
    description:
      'Merancang pengalaman pengguna menyeluruh mulai dari pemetaan user flow, wireframe terstruktur, dokumentasi desain, hingga prototipe interaktif desktop & mobile di Figma.',
    stack: ['Figma', 'User Flow', 'Wireframing', 'Prototyping'],
  },
  {
    id: 'dashboard',
    code: '02',
    tag: 'Product UI',
    title: 'Dashboard & Mobile UI',
    subtitle: 'Admin Systems & Booking Flows',
    color: '#B8926A',
    metalHex: 0xd4b08a,
    experience: 'Kerja Praktik & Proyek Tim',
    engraving: 'Dashboard · Mobile UI · QRIS Flow',
    slotLabel: 'Slot Tampilan Dashboard & Mobile',
    description:
      'Berpengalaman merancang dashboard manajemen stok gudang, sistem pemesanan tiket dengan QRIS, serta 8 layar aplikasi mobile interaktif yang ramah pengguna.',
    stack: ['Dashboard Design', 'Mobile UI Design', 'Design Docs'],
  },
  {
    id: 'webdev',
    code: '03',
    tag: 'Web Development',
    title: 'Web & API Integration',
    subtitle: 'RESTful API, NoSQL & JWT',
    color: '#678276',
    metalHex: 0x8fad9f,
    experience: 'Backend & API Testing',
    engraving: 'REST API · NoSQL · JWT · Postman',
    slotLabel: 'Slot Dokumentasi Web & API',
    description:
      'Memahami pengembangan web mencakup RESTful API, basis data NoSQL, autentikasi JWT, serta pengujian endpoint terstruktur menggunakan Postman.',
    stack: ['RESTful API', 'NoSQL Database', 'JWT Auth', 'Postman'],
  },
  {
    id: 'leadership',
    code: '04',
    tag: 'Leadership & Riset',
    title: 'Creative Lead & Riset',
    subtitle: 'UKM Sendrata & Publikasi 2026',
    color: '#8C6D82',
    metalHex: 0xb595ab,
    experience: 'MDP Student Conference 2026',
    engraving: 'UKM Sendrata · Canva · draw.io',
    slotLabel: 'Slot Publikasi & Kepemimpinan',
    description:
      'Aktif sebagai Creative Lead UKM Sendrata UMDP sekaligus penulis publikasi ilmiah MDP Student Conference 5(2) untuk studi kasus pariwisata religi Palembang.',
    stack: ['Creative Lead', 'Cross-functional Team', 'Academic Writing'],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    number: '01',
    institution: 'Universitas Multi Data Palembang',
    degree: 'S1 Sistem Informasi (Bachelor of Information Systems)',
    period: '2024 – Sekarang · Semester 5',
    location: 'Palembang, Sumatera Selatan',
    gpa: 'IPK 3.55 / 4.00',
    badge: 'Mahasiswa Aktif',
    summary:
      'Berfokus pada perancangan antarmuka (UI/UX), sistem informasi manajemen, pengembangan web berbasis API & NoSQL, serta penulisan karya ilmiah terapan.',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    number: '01',
    organization: 'CV Xentra Mesin Laundry Palembang',
    role: 'UI/UX Designer — Kerja Praktik',
    period: 'September 2026 – November 2026',
    location: 'Palembang',
    type: 'Kerja Praktik',
    summary:
      'Merancang Sistem Informasi Manajemen Stok Gudang: dashboard metrik stok, peringatan low-stock berkode warna, master data Excel/CSV, form stock-in/out otomatis, laporan PDF, dan tampilan monitoring owner.',
  },
  {
    number: '02',
    organization: 'UKM Sendrata — Universitas Multi Data Palembang',
    role: 'Creative Lead',
    period: 'Agustus 2025 – Agustus 2026',
    location: 'UMDP, Palembang',
    type: 'Organisasi',
    summary:
      'Memimpin arahan visual kreatif organisasi kemahasiswaan, mengoordinasikan distribusi tugas tim lintas fungsi, serta menjaga konsistensi materi komunikasi acara.',
  },
  {
    number: '03',
    organization: 'Proyek Mata Kuliah UI/UX (Tim)',
    role: 'UI/UX Designer — Museum Al-Qur’an Akbar App',
    period: 'Oktober 2025 – Januari 2026',
    location: 'UMDP, Palembang',
    type: 'Proyek Akademik',
    summary:
      'Merancang end-to-end user flow pemesanan tiket museum mulai dari onboarding, login multi-kanal, info & peta lokasi, hingga checkout QRIS — dilanjutkan menjadi publikasi ilmiah MDP Student Conference 2026.',
  },
  {
    number: '04',
    organization: 'Proyek Tim Mobile UI',
    role: 'UI/UX Designer — NUSALEKA Mobile App',
    period: 'Oktober 2026 – November 2026',
    location: 'UMDP, Palembang',
    type: 'Proyek Tim',
    summary:
      'Merancang 8 layar aplikasi mobile cerita rakyat Nusantara dengan fitur pencarian kata kunci, filter daerah, katalog legenda (seperti Malin Kundang), dan halaman favorit tersimpan.',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    authors: 'Salsabilah, N., Syalsabila, A., Almunawaroh, Y., Lutfyah, R., & Widi, A.',
    year: '2026',
    title:
      'Pengembangan Website Pariwisata Religi Berbasis Informasi dan Tiket Online (Studi Kasus: Museum Al-Qur’an Akbar Palembang)',
    venue: 'MDP Student Conference, Vol. 5(2)',
    doiUrl: 'https://doi.org/10.35957/mdp-sc.v5i2.14942',
    doiLabel: 'doi.org/10.35957/mdp-sc.v5i2.14942',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'xentra-warehouse',
    code: '01',
    title: 'Warehouse Stock Management Information System',
    shortTitle: 'CV Xentra Warehouse',
    context: 'Kerja Praktik · CV Xentra Mesin Laundry Palembang',
    role: 'UI/UX Designer',
    period: 'September 2026 – November 2026',
    category: 'Kerja Praktik',
    metricValue: '5 Modul Utama',
    metricUnit: 'Dashboard · Master Data · Laporan',
    summary:
      'Sistem informasi manajemen stok gudang dengan metrik real-time, alert stok menipis berkode warna, transaksi stok otomatis, ekspor Excel/PDF, dan monitoring owner.',
    description:
      'Merancang antarmuka penuh untuk Sistem Informasi Manajemen Stok Gudang di CV Xentra Mesin Laundry Palembang selama program Kerja Praktik — mencakup operasional admin gudang hingga pemantauan tren bulanan untuk pemilik usaha.',
    imageUrl: null,
    slotPosition: 'Slot Proyek 01 · Mockup Dashboard',
    slotDescription: 'Tampilan Dashboard & Master Data CV Xentra',
    accent: '#9D5C63',
    stack: ['Figma', 'Dashboard Design', 'User Flow', 'Excel/CSV & PDF Report'],
    highlights: [
      'Merancang dashboard dengan metrik stok utama, peringatan low-stock berkode warna, dan log aktivitas stok terbaru.',
      'Merancang halaman master data barang dengan fitur pencarian, filter kategori, serta impor & ekspor Excel/CSV.',
      'Merancang formulir stock-in dan stock-out yang memperbarui jumlah stok secara otomatis dan mencatat setiap transaksi.',
      'Merancang halaman riwayat stok & pelaporan dengan dukungan ekspor ke Excel dan PDF.',
      'Merancang tampilan monitoring khusus owner (read-only) dilengkapi grafik tren bulanan dan audit log.',
    ],
  },
  {
    id: 'museum-alquran-akbar',
    code: '02',
    title: 'Museum Al-Qur’an Akbar Ticket Booking App',
    shortTitle: 'Museum Al-Qur’an Akbar',
    context: 'Proyek Mata Kuliah UI/UX · Publikasi MDP 2026',
    role: 'UI/UX Designer',
    period: 'Oktober 2025 – Januari 2026',
    category: 'Booking App',
    metricValue: 'End-to-End QRIS',
    metricUnit: 'Booking Flow · Terbit Jurnal 2026',
    summary:
      'Aplikasi pemesanan tiket wisata religi Museum Al-Qur’an Akbar Palembang — dari onboarding, login multi-metode, pemilihan tanggal & peta lokasi, hingga pembayaran QRIS.',
    description:
      'Merancang alur pengalaman pengguna ujung-ke-ujung untuk digitalisasi informasi dan pemesanan tiket Museum Al-Qur’an Akbar Palembang. Proyek ini juga dipublikasikan pada MDP Student Conference Vol. 5(2) tahun 2026.',
    imageUrl: null,
    slotPosition: 'Slot Proyek 02 · Mockup Booking App',
    slotDescription: 'Alur Pemesanan Tiket & Layar QRIS Museum Al-Qur’an Akbar',
    accent: '#678276',
    stack: ['Figma', 'Mobile & Web UI', 'Wireframing', 'QRIS Booking Flow'],
    highlights: [
      'Merancang end-to-end user flow mencakup onboarding, login (Email, Google, Facebook), registrasi, dan lupa kata sandi.',
      'Merancang layar beranda berisi informasi museum, jenis tiket, pemilihan tanggal kunjungan, dan peta lokasi.',
      'Merancang alur pemesanan lengkap: formulir data pengunjung, tinjauan pesanan (booking review), pembayaran QRIS, dan layar konfirmasi pembayaran.',
      'Menjadi studi kasus penelitian yang terbit di MDP Student Conference 5(2) (DOI: 10.35957/mdp-sc.v5i2.14942).',
    ],
    relatedDoi: 'https://doi.org/10.35957/mdp-sc.v5i2.14942',
  },
  {
    id: 'nusaleka-app',
    code: '03',
    title: 'NUSALEKA — Indonesian Folklore & Legends App',
    shortTitle: 'NUSALEKA App',
    context: 'Proyek Tim · Perancangan Aplikasi Mobile',
    role: 'UI/UX Designer',
    period: 'Oktober 2026 – November 2026',
    category: 'Mobile UI',
    metricValue: '8 Layar Mobile',
    metricUnit: 'Catalog · Filter Daerah · Favorit',
    summary:
      'Aplikasi mobile cerita rakyat & legenda Nusantara dengan 8 layar UI mencakup autentikasi, katalog daerah, tampilan bacaan panjang (Malin Kundang), dan halaman favorit.',
    description:
      'Merancang pengalaman eksplorasi dan membaca cerita rakyat Indonesia yang modern dan mudah diakses melalui struktur pencarian kata kunci, filter berdasarkan wilayah, serta penyimpanan favorit pribadi.',
    imageUrl: null,
    slotPosition: 'Slot Proyek 03 · Mockup Mobile UI',
    slotDescription: 'Cuplikan 8 Layar Aplikasi Mobile NUSALEKA',
    accent: '#B8926A',
    stack: ['Figma', 'Mobile UI Design', 'Prototyping', 'Information Architecture'],
    highlights: [
      'Merancang 8 layar UI mobile mencakup autentikasi pengguna (sign-in & registrasi), home discovery, katalog legenda, dan tampilan detail bacaan panjang (contoh: Malin Kundang).',
      'Menyusun alur penemuan cerita dan personalisasi dilengkapi pencarian kata kunci, filter berdasarkan daerah, serta halaman favorit tersimpan untuk meningkatkan aksesibilitas konten.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: '01',
    title: 'Core Competencies',
    subtitle: 'UI/UX & Product Architecture',
    items: [
      'UI/UX Design',
      'Dashboard Design',
      'Mobile UI Design',
      'User Flow',
      'Wireframing',
      'Prototyping',
      'Design Documentation',
    ],
  },
  {
    code: '02',
    title: 'Design & Tools',
    subtitle: 'Prototyping & Visual Diagrams',
    items: ['Figma (Desktop & Mobile Prototypes)', 'Canva', 'draw.io'],
  },
  {
    code: '03',
    title: 'Web Development',
    subtitle: 'API, Database & Testing',
    items: ['RESTful API', 'NoSQL Database', 'JWT Authentication', 'Postman API Testing'],
  },
  {
    code: '04',
    title: 'Collaboration & Languages',
    subtitle: 'Teamwork & Communication',
    items: [
      'Cross-functional Teamwork',
      'Task Distribution',
      'Academic Report Writing',
      'Bahasa Indonesia (Native)',
      'English (Intermediate)',
    ],
  },
];

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'g1',
    positionLabel: 'Dokumentasi 01',
    title: 'Kerja Praktik · CV Xentra',
    caption: 'Foto kegiatan atau tampilan akhir dashboard stok gudang',
    period: 'Sep – Nov 2026',
    imageUrl: null,
  },
  {
    id: 'g2',
    positionLabel: 'Dokumentasi 02',
    title: 'Museum Al-Qur’an Akbar',
    caption: 'Foto presentasi proyek atau cuplikan prototipe booking app',
    period: 'Okt 2025 – Jan 2026',
    imageUrl: null,
  },
  {
    id: 'g3',
    positionLabel: 'Dokumentasi 03',
    title: 'NUSALEKA Mobile UI',
    caption: 'Showcase layar Figma atau proses wireframing aplikasi',
    period: 'Okt – Nov 2026',
    imageUrl: null,
  },
  {
    id: 'g4',
    positionLabel: 'Dokumentasi 04',
    title: 'UKM Sendrata · UMDP',
    caption: 'Foto kegiatan Creative Lead atau dokumentasi acara kampus',
    period: 'Agu 2025 – Agu 2026',
    imageUrl: null,
  },
];

export const INQUIRY_TOPICS = [
  'Magang UI/UX Design',
  'Kolaborasi Proyek Web',
  'Diskusi Riset / Publikasi',
  'Tawaran Kerja / Freelance',
];
