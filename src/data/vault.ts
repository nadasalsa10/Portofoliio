/**
 * ============================================================================
 * DATA PORTOFOLIO RESMI MAHASISWA
 * Universitas Multi Data Palembang (UMDP) — Program Studi Sistem Informasi
 *
 * Seluruh data profil, foto, keahlian, proyek, organisasi, dan kontak
 * dipusatkan di file ini agar mudah diperbarui begitu data asli mahasiswa dikirim.
 * ============================================================================
 */

export interface StudentProfile {
  name: string;
  fullName: string;
  university: string;
  universityShort: string;
  major: string;
  semester: string;
  location: string;
  availability: string;
  bioShort: string;
  bioFormal: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  photoUrl: string | null; // Isi dengan path foto mahasiswa nanti, misal '/images/student-photo.jpg'
}

export interface DisciplineCard {
  id: 'systems' | 'frontend' | 'database' | 'uiux';
  tag: string;
  title: string;
  subtitle: string;
  color: string;
  metalHex: number;
  accentBg: string;
  experience: string;
  engraving: string;
  description: string;
  image: string;
  stack: string[];
}

export interface JourneyChapter {
  roman: string;
  semesterLabel: string;
  label: string;
  heading: string;
  italicWord: string;
  copy: string;
  milestone: string;
  image: string;
  tint: string;
}

export interface ProfileHighlight {
  id: number;
  code: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
  pinX: number;
  pinY: number;
}

export type ProjectCategory =
  | 'SEMUA'
  | 'SISTEM INFORMASI'
  | 'WEB APP'
  | 'UI/UX'
  | 'DATA & BASIS DATA';

export interface PortfolioProject {
  id: string;
  code: string;
  title: string;
  courseOrContext: string;
  role: string;
  year: string;
  category: Exclude<ProjectCategory, 'SEMUA'>;
  metricValue: string;
  metricUnit: string;
  quote: string;
  description: string;
  image: string;
  accent: string;
  stack: string[];
  highlights: string[];
}

export interface AcademicPillarCard {
  id: string;
  eyebrow: string;
  title: string;
  period: string;
  subtitle: string;
  featured?: boolean;
  badge?: string;
  cta: string;
  items: string[];
}

export const STUDENT_PROFILE: StudentProfile = {
  name: 'NADA',
  fullName: 'Nada',
  university: 'Universitas Multi Data Palembang',
  universityShort: 'UMDP',
  major: 'S1 Sistem Informasi',
  semester: 'Semester 5',
  location: 'Palembang, Sumatera Selatan',
  availability: 'Terbuka untuk Magang / PKL & Kolaborasi Proyek',
  bioShort:
    'Mahasiswa aktif Semester 5 Program Studi Sistem Informasi di Universitas Multi Data Palembang yang berfokus pada analisis sistem, pengembangan web, manajemen basis data, dan perancangan antarmuka UI/UX.',
  bioFormal:
    'Menggabungkan pemahaman proses bisnis, pemodelan sistem informasi, dan rekayasa antarmuka web modern untuk membangun solusi digital yang terstruktur, fungsional, dan mudah digunakan.',
  email: 'nada.si@mhs.mdp.ac.id',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  instagramUrl: 'https://instagram.com',
  photoUrl: null,
};

export const PORTFOLIO_TICKER = [
  'UNIVERSITAS MULTI DATA PALEMBANG',
  'PROGRAM STUDI SISTEM INFORMASI',
  'MAHASISWA AKTIF SEMESTER 5',
  'ANALISIS & PERANCANGAN SISTEM',
  'PENGEMBANGAN APLIKASI WEB',
  'MANAJEMEN BASIS DATA',
  'PERANCANGAN UI/UX',
  'SIAP MAGANG & KOLABORASI',
];

export const CORE_DISCIPLINES: DisciplineCard[] = [
  {
    id: 'systems',
    tag: '01 · ANALISIS SISTEM',
    title: 'Analisis & Desain Sistem',
    subtitle: 'Proses Bisnis & UML',
    color: '#c8a24e',
    metalHex: 0xc8a24e,
    accentBg: 'linear-gradient(155deg, #241d12 0%, #130f0b 58%, #090807 100%)',
    experience: 'Fokus Inti Sistem Informasi',
    engraving: 'BPMN · UML · REQUIREMENT',
    description:
      'Memetakan alur proses bisnis, merumuskan kebutuhan pengguna, serta menyusun dokumentasi perancangan sistem (Use Case, Activity, Class Diagram) sebelum tahap implementasi.',
    image: '/images/realm/card-architect.jpg',
    stack: ['UML Modeling', 'System Analysis', 'Flowchart & BPMN'],
  },
  {
    id: 'frontend',
    tag: '02 · PENGEMBANGAN WEB',
    title: 'Pengembangan Web',
    subtitle: 'Frontend & Aplikasi Modern',
    color: '#8a9099',
    metalHex: 0x8a9099,
    accentBg: 'linear-gradient(155deg, #1a1c20 0%, #101113 58%, #070708 100%)',
    experience: 'Proyek Kuliah & Mandiri',
    engraving: 'HTML · CSS · REACT · TS',
    description:
      'Membangun antarmuka dan aplikasi web responsif berbasis komponen modern dengan struktur kode yang rapi, terukur, serta nyaman diakses dari perangkat desktop maupun mobile.',
    image: '/images/realm/card-runesmith.jpg',
    stack: ['HTML / CSS / JS', 'React & TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'database',
    tag: '03 · BASIS DATA',
    title: 'Basis Data & Analitik',
    subtitle: 'ERD, SQL & Pengolahan Data',
    color: '#9e2e38',
    metalHex: 0x9e2e38,
    accentBg: 'linear-gradient(155deg, #271013 0%, #14090b 58%, #090506 100%)',
    experience: 'Manajemen Data Terstruktur',
    engraving: 'ERD · MYSQL · VISUALISASI',
    description:
      'Merancang skema basis data relasional yang ternormalisasi, menyusun kueri SQL untuk kebutuhan pelaporan, serta menyajikan informasi bisnis dalam bentuk dashboard yang jelas.',
    image: '/images/realm/guardian-left.jpg',
    stack: ['MySQL / PostgreSQL', 'ERD & Normalisasi', 'Data Dashboard'],
  },
  {
    id: 'uiux',
    tag: '04 · DESAIN UI/UX',
    title: 'Perancangan UI/UX',
    subtitle: 'Wireframe, Sistem & Prototipe',
    color: '#527a6a',
    metalHex: 0x527a6a,
    accentBg: 'linear-gradient(155deg, #11201b 0%, #0b1411 58%, #060908 100%)',
    experience: 'User-Centered Design',
    engraving: 'FIGMA · PROTOTYPE · USABILITY',
    description:
      'Menerjemahkan kebutuhan sistem menjadi alur pengguna, wireframe, sistem desain konsisten, dan prototipe interaktif yang mengutamakan kejelasan navigasi serta aksesibilitas.',
    image: '/images/realm/card-alchemist.jpg',
    stack: ['Figma', 'Wireframing', 'Design System'],
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    roman: 'SEMESTER I',
    semesterLabel: 'SEMESTER 01',
    label: 'FONDASI KOMPUTASI',
    heading: 'Membangun dasar logika &',
    italicWord: 'algoritma',
    copy: 'Mengawali perjalanan di Program Studi Sistem Informasi Universitas Multi Data Palembang dengan penguatan logika pemrograman, pengantar teknologi informasi, dan konsep dasar sistem.',
    milestone: 'DASAR PEMROGRAMAN & PENGANTAR SISTEM INFORMASI',
    image: '/images/realm/hero-backdrop.jpg',
    tint: 'radial-gradient(ellipse at 50% 44%, rgba(200, 162, 78, 0.16), rgba(5, 4, 4, 0.88) 76%)',
  },
  {
    roman: 'SEMESTER II',
    semesterLabel: 'SEMESTER 02',
    label: 'DATA & STRUKTUR',
    heading: 'Merancang data secara',
    italicWord: 'terstruktur',
    copy: 'Mendalami struktur data, pemodelan Entity Relationship Diagram (ERD), basis data relasional, serta dasar pembangunan halaman web sebagai jembatan antara data dan pengguna.',
    milestone: 'BASIS DATA RELASIONAL & DASAR PENGEMBANGAN WEB',
    image: '/images/realm/card-architect.jpg',
    tint: 'radial-gradient(ellipse at 50% 44%, rgba(217, 122, 52, 0.16), rgba(5, 4, 4, 0.89) 76%)',
  },
  {
    roman: 'SEMESTER III',
    semesterLabel: 'SEMESTER 03',
    label: 'ANALISIS & PERANCANGAN',
    heading: 'Memahami alur proses',
    italicWord: 'bisnis',
    copy: 'Mempelajari analisis kebutuhan sistem, pemodelan UML, manajemen proses bisnis, serta prinsip interaksi manusia dan komputer untuk merancang sistem yang tepat sasaran.',
    milestone: 'ANALISIS SISTEM, UML & INTERAKSI MANUSIA-KOMPUTER',
    image: '/images/realm/arena-board-bg.jpg',
    tint: 'radial-gradient(ellipse at 50% 44%, rgba(82, 122, 106, 0.2), rgba(5, 4, 4, 0.89) 76%)',
  },
  {
    roman: 'SEMESTER IV',
    semesterLabel: 'SEMESTER 04',
    label: 'IMPLEMENTASI APLIKASI',
    heading: 'Mewujudkan solusi digital',
    italicWord: 'nyata',
    copy: 'Mengintegrasikan perancangan antarmuka, pengembangan aplikasi web, pengelolaan basis data, serta kolaborasi tim dalam proyek mata kuliah berbasis studi kasus nyata.',
    milestone: 'PROYEK PENGEMBANGAN WEB & INTEGRASI BASIS DATA',
    image: '/images/realm/card-runesmith.jpg',
    tint: 'radial-gradient(ellipse at 50% 44%, rgba(122, 33, 41, 0.22), rgba(5, 4, 4, 0.89) 76%)',
  },
  {
    roman: 'SEMESTER V',
    semesterLabel: 'SEMESTER 05',
    label: 'TAHAP SAAT INI · UMDP',
    heading: 'Melangkah menuju standar',
    italicWord: 'profesional',
    copy: 'Saat ini aktif menempuh Semester 5 di Universitas Multi Data Palembang — memperdalam arsitektur sistem informasi, kualitas UI/UX, serta membuka peluang magang dan kolaborasi industri.',
    milestone: 'MAHASISWA AKTIF SEMESTER 5 · SIAP MAGANG & PROYEK',
    image: '/images/realm/contact-mist-bg.jpg',
    tint: 'radial-gradient(ellipse at 50% 44%, rgba(200, 162, 78, 0.14), rgba(5, 4, 4, 0.91) 76%)',
  },
];

export const PROFILE_HIGHLIGHTS: ProfileHighlight[] = [
  {
    id: 1,
    code: '01',
    title: 'Identitas Akademik Resmi',
    summary: 'S1 Sistem Informasi · Universitas Multi Data Palembang (UMDP).',
    detail:
      'Mahasiswa aktif Semester 5 berdomisili di Palembang dengan fokus menyeimbangkan pemahaman kebutuhan bisnis organisasi dan implementasi teknis perangkat lunak.',
    metric: 'Semester 5 · Aktif',
    pinX: 12,
    pinY: 14,
  },
  {
    id: 2,
    code: '02',
    title: 'Analisis & Dokumentasi Sistem',
    summary: 'Terbiasa menyusun analisis kebutuhan, diagram alur, dan arsitektur data.',
    detail:
      'Mampu menerjemahkan permasalahan operasional menjadi spesifikasi fitur, diagram UML, dan rancangan basis data yang jelas bagi tim pengembang maupun pemangku kepentingan.',
    metric: 'UML · ERD · BPMN',
    pinX: 12,
    pinY: 86,
  },
  {
    id: 3,
    code: '03',
    title: 'Pengembangan Web & UI/UX',
    summary: 'Merancang dan membangun antarmuka web yang bersih, responsif, dan terstruktur.',
    detail:
      'Menguasai alur desain dari wireframe hingga implementasi kode modern berbasis komponen dengan perhatian pada hierarki visual, keterbacaan, dan pengalaman pengguna.',
    metric: 'Web & UI/UX Craft',
    pinX: 88,
    pinY: 14,
  },
  {
    id: 4,
    code: '04',
    title: 'Kolaborasi & Kesiapan Industri',
    summary: 'Terbuka untuk program magang (PKL), proyek tim, dan riset terapan.',
    detail:
      'Terbiasa bekerja secara terstruktur dengan Git, dokumentasi rapi, komunikasi yang jelas, serta siap berkontribusi pada proyek nyata di lingkungan perusahaan maupun kampus.',
    metric: 'Siap Magang 2026',
    pinX: 88,
    pinY: 86,
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'SEMUA',
  'SISTEM INFORMASI',
  'WEB APP',
  'UI/UX',
  'DATA & BASIS DATA',
];

/**
 * Slot proyek terstruktur (placeholder resmi mahasiswa SI UMDP).
 * Siap diganti langsung dengan daftar proyek asli & screenshot begitu dikirim.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proyek-si-manajemen',
    code: '01',
    title: 'Sistem Informasi Manajemen Operasional',
    courseOrContext: 'Proyek Mata Kuliah · Analisis & Perancangan Sistem',
    role: 'System Analyst & Frontend Developer',
    year: '2025',
    category: 'SISTEM INFORMASI',
    metricValue: '01',
    metricUnit: 'PROYEK TERSTRUKTUR · SIAP DIISI DATA ASLI',
    quote:
      '“Perancangan alur bisnis, pemodelan UML, dan implementasi antarmuka sistem informasi untuk mempercepat pencatatan data serta pelaporan operasional.”',
    description:
      'Slot studi kasus proyek Sistem Informasi (siap diperbarui dengan judul, deskripsi, dan dokumentasi proyek asli mahasiswa). Menampilkan proses mulai dari identifikasi masalah, pemodelan diagram, hingga antarmuka aplikasi.',
    image: '/images/realm/card-architect.jpg',
    accent: '#c8a24e',
    stack: ['UML / BPMN', 'Web App', 'MySQL', 'UI Design'],
    highlights: [
      'Menyusun analisis kebutuhan fungsional, Use Case Diagram, dan ERD secara terstruktur.',
      'Merancang alur transaksi dan halaman dashboard yang mudah dipahami pengguna.',
      'Slot siap diisi tangkapan layar aplikasi dan tautan repositori GitHub proyek asli.',
    ],
  },
  {
    id: 'proyek-web-portofolio',
    code: '02',
    title: 'Website Portofolio Interaktif 3D',
    courseOrContext: 'Proyek Mandiri · Pengembangan Web Modern',
    role: 'UI/UX Designer & Frontend Developer',
    year: '2026',
    category: 'WEB APP',
    metricValue: '60',
    metricUnit: 'FPS · REACT + THREE.JS + THREEUI',
    quote:
      '“Website portofolio mahasiswa resmi dengan gerbang buku 3D interaktif, shader kabut WebGL real-time, kartu 3D Three.js, dan sistem token desain terstruktur.”',
    description:
      'Dibangun menggunakan React 19, TypeScript, Tailwind CSS, Three.js, dan Lenis dengan pemisahan layer data terpusat agar seluruh profil, keahlian, dan karya mahasiswa mudah dikelola.',
    image: '/3d-assets/books/bestsellers/assets/eafc13621b9605d30356b7d4396072b2593a46e0c47c96d17ba60ca03d98f925.jpg',
    accent: '#9e2e38',
    stack: ['React 19', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    highlights: [
      'Mengintegrasikan komponen buku 3D interaktif dengan kursor kunci sebagai gerbang masuk.',
      'Menerapkan sistem design token 3 lapis dan keterbacaan kontras tinggi di seluruh halaman.',
      'Responsif dan lulus verifikasi kompilasi TypeScript serta audit browser tanpa error.',
    ],
  },
  {
    id: 'proyek-basis-data',
    code: '03',
    title: 'Perancangan Basis Data & Dashboard Inventaris',
    courseOrContext: 'Proyek Mata Kuliah · Manajemen Basis Data',
    role: 'Database Designer & Developer',
    year: '2025',
    category: 'DATA & BASIS DATA',
    metricValue: '3NF',
    metricUnit: 'NORMALISASI ERD · SLOT PROYEK BASIS DATA',
    quote:
      '“Perancangan skema basis data relasional ternormalisasi hingga 3NF beserta kueri pelaporan stok dan ringkasan data berbasis web.”',
    description:
      'Slot studi kasus proyek basis data & pengolahan data mahasiswa Sistem Informasi UMDP (siap diisi detail proyek asli, jumlah tabel, kueri unggulan, dan hasil tampilan dashboard).',
    image: '/images/realm/card-runesmith.jpg',
    accent: '#8a9099',
    stack: ['MySQL', 'ERD', 'SQL Queries', 'Dashboard UI'],
    highlights: [
      'Merancang relasi entitas bebas redundansi dengan integritas referensial yang rapi.',
      'Menyusun kueri agregasi untuk ringkasan laporan harian dan bulanan.',
      'Siap diperbarui dengan detail proyek basis data asli mahasiswa.',
    ],
  },
  {
    id: 'proyek-uiux-layanan',
    code: '04',
    title: 'Studi Kasus Desain UI/UX Aplikasi Layanan',
    courseOrContext: 'Proyek Mata Kuliah · Interaksi Manusia & Komputer',
    role: 'UI/UX Designer',
    year: '2025',
    category: 'UI/UX',
    metricValue: 'UI/UX',
    metricUnit: 'WIREFRAME TO PROTOTYPE · SLOT DESAIN',
    quote:
      '“Eksplorasi riset pengguna, penyusunan user flow, wireframe, hingga prototipe interaktif dengan fokus pada kemudahan navigasi dan kejelasan informasi.”',
    description:
      'Slot studi kasus desain UI/UX mahasiswa (siap dilengkapi dengan tautan Figma, hasil user testing, dan cuplikan layar prototipe asli begitu dikirim).',
    image: '/images/realm/card-alchemist.jpg',
    accent: '#527a6a',
    stack: ['Figma', 'User Flow', 'Wireframing', 'Prototyping'],
    highlights: [
      'Menyusun pemetaan masalah pengguna dan alur layar utama secara sistematis.',
      'Menerapkan komponen desain yang konsisten beserta panduan tipografi dan warna.',
      'Siap dihubungkan ke tautan prototipe Figma asli mahasiswa.',
    ],
  },
];

export const ACADEMIC_PILLARS: AcademicPillarCard[] = [
  {
    id: 'pendidikan',
    eyebrow: '01 · PENDIDIKAN FORMAL',
    title: 'Universitas Multi Data Palembang',
    period: '2024 — SEKARANG',
    subtitle: 'S1 Sistem Informasi · Semester 5 (Aktif)',
    cta: 'LIHAT FOKUS STUDI',
    items: [
      'Program Studi S1 Sistem Informasi — Universitas Multi Data Palembang (UMDP)',
      'Mata kuliah inti: Analisis & Perancangan Sistem, Basis Data, Pemrograman Web, IMK',
      'Fokus pengembangan solusi sistem informasi yang rapi dan berorientasi pengguna',
      'Slot IPK / prestasi akademik siap ditambahkan sesuai data resmi mahasiswa',
    ],
  },
  {
    id: 'organisasi',
    eyebrow: '02 · ORGANISASI & AKTIVITAS',
    title: 'Organisasi & Kepanitiaan',
    period: 'KAMPUS & TIM',
    subtitle: 'Kolaborasi Mahasiswa & Pengembangan Diri',
    featured: true,
    badge: 'AKTIF BERKONTRIBUSI',
    cta: 'AJAK KOLABORASI',
    items: [
      'Slot pengalaman himpunan mahasiswa (HIMSI) / organisasi kemahasiswaan UMDP',
      'Slot pengalaman kepanitiaan acara teknologi, seminar, atau kompetisi kampus',
      'Terbiasa berkolaborasi lintas divisi dalam dokumentasi, desain, dan teknis',
      'Siap diperbarui langsung dengan jabatan dan daftar kegiatan resmi mahasiswa',
    ],
  },
  {
    id: 'sertifikasi',
    eyebrow: '03 · SERTIFIKASI & PELATIHAN',
    title: 'Sertifikat & Kompetensi',
    period: 'BERKELANJUTAN',
    subtitle: 'Pelatihan Teknis, Seminar & Workshop TI',
    cta: 'HUBUNGI UNTUK CV',
    items: [
      'Slot sertifikasi pengembangan web, basis data, atau UI/UX design',
      'Slot keikutsertaan workshop / bootcamp / kompetisi tingkat mahasiswa',
      'Komitmen belajar berkelanjutan mengikuti perkembangan industri digital',
      'Seluruh kredensial & tautan sertifikat siap dimasukkan begitu data dikirim',
    ],
  },
];

export const INQUIRY_TOPICS = [
  'Program Magang / PKL',
  'Kolaborasi Proyek',
  'Riset & Akademik',
  'Freelance / Tim Digital',
];
