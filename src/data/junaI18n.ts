import {
  FEATURED_WORKS,
  MORE_SITES,
  NADA_INFO,
  type AwardRowItem,
  type FeaturedWorkItem,
  type GallerySiteItem,
  type ProcessStepItem,
  type ServiceRowItem,
  type VoiceItem,
} from './junaPortfolio';

export type Lang = 'en' | 'id';

export interface FolderCopyItem {
  id: string;
  count: string;
  label: string;
  itemsLine: string;
  accent: string;
  accentSoft: string;
  icon: 'folder' | 'layers' | 'code';
  cards: [string, string, string];
  targetHref: string;
}

export interface PortfolioCopy {
  nav: {
    work: string;
    services: string;
    tools: string;
    about: string;
    contact: string;
    light: string;
    pink: string;
  };
  hero: {
    left: string;
    right: string;
    phoneHeadline: string;
    phoneSubline: string;
    note1: string;
    note2: string;
    cta: string;
    readCaseStudy: string;
  };
  folders: {
    eyebrow: string;
    hint: string;
    items: FolderCopyItem[];
  };
  featuredWorks: FeaturedWorkItem[];
  more: {
    heading: string;
    viewCursor: string;
    sites: GallerySiteItem[];
  };
  about: {
    label: string;
    paragraphs: string[];
  };
  services: {
    label: string;
    items: ServiceRowItem[];
  };
  process: {
    heading: string;
    steps: ProcessStepItem[];
  };
  voices: VoiceItem[];
  awards: {
    heading: string;
    items: AwardRowItem[];
  };
  footer: {
    ask: string;
    cta: string;
    availability: string;
    phoneTitle: string;
    phoneSub: string;
  };
  write: {
    hi: string;
    namePlaceholder: string;
    from: string;
    orgPlaceholder: string;
    need: string;
    needOptions: string[];
    start: string;
    timelineOptions: string[];
    writeBack: string;
    emailPlaceholder: string;
    submit: string;
    helper: string;
    backToWork: string;
    sentTitle: string;
    sentBody: (name: string, need: string, timeline: string, email: string) => string;
    writeAnother: string;
    backPortfolio: string;
    phoneHello: string;
  };
  modal: {
    openDoi: string;
    discuss: string;
    close: string;
  };
}

const EN_MORE_SITES: GallerySiteItem[] = [
  {
    ...MORE_SITES[0],
    title: 'Sendrata',
    role: 'Creative Lead',
    headline: 'Art direction.\nDigital craft.',
    subline: 'UKM SENDRATA · UMDP',
    summary: 'Visual direction and campus showcase identity for UKM Sendrata at Universitas Multi Data Palembang.',
  },
  {
    ...MORE_SITES[1],
    title: 'Tierra UI',
    role: 'Design System',
    headline: 'Design house.',
    subline: 'TOKENS · COMPONENTS',
    summary: 'Modular Figma design system exploration focusing on clean spacing, typography, and reusable components.',
  },
  {
    ...MORE_SITES[2],
    title: 'Xentra Cloud',
    role: 'Warehouse SaaS',
    headline: 'Track stock\nbefore it runs low',
    subline: 'CV XENTRA · PALEMBANG',
    summary: 'Warehouse stock management dashboard with low-stock alerts, automatic logs, and Excel/PDF reporting.',
  },
  {
    ...MORE_SITES[3],
    title: 'Xentra Flow',
    role: 'Dashboard UI',
    headline: 'Clarity that\nscales daily.',
    subline: 'Clean stock-in/out flows & owner monitoring.',
    summary: 'End-to-end inventory workflow design covering master data search, CSV sync, and owner analytics.',
  },
  {
    ...MORE_SITES[4],
    title: 'Al-Qur’an Akbar',
    role: 'Tourism & QRIS',
    headline: 'Al-Akbar',
    subline: 'Digital tourism & QRIS ticketing for Palembang.',
    summary: 'Online tourism & QRIS ticket booking website for Museum Al-Qur’an Akbar — published at MDP Student Conference 5(2).',
  },
  {
    ...MORE_SITES[5],
    title: 'Nusaleka',
    role: 'Folklore App',
    headline: 'Nusaleka',
    subline: 'INDONESIAN FOLKLORE · 8 SCREENS',
    summary: 'Mobile folklore reading app across 8 structured UI screens with regional filters and saved favorites.',
  },
  {
    ...MORE_SITES[6],
    title: 'API Studio',
    role: 'REST & NoSQL',
    headline: 'A cleaner\npoint of view.',
    subline: 'RESTFUL API · JWT · POSTMAN',
    summary: 'Web backend integration utilizing RESTful APIs, NoSQL databases, JWT authentication, and Postman tests.',
  },
  {
    ...MORE_SITES[7],
    title: 'MDP Vol. 5(2)',
    role: 'Publication',
    headline: 'Research is\nno accident,\nit is craft.',
    subline: 'MDP CONFERENCE · 2026',
    summary: 'Peer-reviewed student conference paper on digital religious tourism and online QRIS ticketing in Palembang.',
  },
  {
    ...MORE_SITES[8],
    title: 'Spec Kit',
    role: 'Design Docs',
    headline: 'Built in Figma.\nReady for code.',
    subline: 'DESIGN SPECS · UMDP',
    summary: 'Structured wireframes, draw.io user flows, and developer-ready UI documentation.',
  },
];

const ID_MORE_SITES: GallerySiteItem[] = [
  {
    ...MORE_SITES[0],
    title: 'Sendrata',
    role: 'Creative Lead',
    headline: 'Arahan seni.\nKarya digital.',
    subline: 'UKM SENDRATA · UMDP',
    summary: 'Arahan visual dan identitas acara seni untuk UKM Sendrata Universitas Multi Data Palembang.',
  },
  {
    ...MORE_SITES[1],
    title: 'Tierra UI',
    role: 'Design System',
    headline: 'Sistem desain.',
    subline: 'KOMPONEN · FIGMA',
    summary: 'Eksplorasi sistem desain modular di Figma dengan fokus kerapian tipografi dan komponen terpakai ulang.',
  },
  {
    ...MORE_SITES[2],
    title: 'Xentra Cloud',
    role: 'Sistem Gudang',
    headline: 'Pantau stok\nsebelum menipis',
    subline: 'CV XENTRA · PALEMBANG',
    summary: 'Dashboard stok gudang dengan peringatan low-stock berkode warna, log otomatis, dan ekspor Excel/PDF.',
  },
  {
    ...MORE_SITES[3],
    title: 'Xentra Flow',
    role: 'Dashboard UI',
    headline: 'Alur rapi,\nkerja cepat.',
    subline: 'Form stock-in/out otomatis & monitoring owner.',
    summary: 'Perancangan alur operasional gudang mencakup master data barang, sinkronisasi CSV, dan tren bulanan.',
  },
  {
    ...MORE_SITES[4],
    title: 'Al-Qur’an Akbar',
    role: 'Wisata & QRIS',
    headline: 'Al-Akbar',
    subline: 'Pariwisata religi & tiket QRIS online Palembang.',
    summary: 'Website informasi & pemesanan tiket QRIS Museum Al-Qur’an Akbar — terbit di MDP Student Conference 5(2).',
  },
  {
    ...MORE_SITES[5],
    title: 'Nusaleka',
    role: 'Aplikasi Mobile',
    headline: 'Nusaleka',
    subline: 'CERITA RAKYAT NUSANTARA · 8 LAYAR',
    summary: 'Aplikasi baca cerita rakyat Indonesia dalam 8 layar UI mobile dengan filter daerah dan favorit tersimpan.',
  },
  {
    ...MORE_SITES[6],
    title: 'API Studio',
    role: 'REST & NoSQL',
    headline: 'Struktur web\nlebih bersih.',
    subline: 'RESTFUL API · JWT · POSTMAN',
    summary: 'Pengembangan web berbasis RESTful API, basis data NoSQL, autentikasi JWT, dan pengujian Postman.',
  },
  {
    ...MORE_SITES[7],
    title: 'MDP Vol. 5(2)',
    role: 'Publikasi Ilmiah',
    headline: 'Riset rapi\nmelahirkan\nkarya nyata.',
    subline: 'MDP CONFERENCE · 2026',
    summary: 'Publikasi ilmiah MDP Student Conference 2026 untuk studi kasus pariwisata religi & tiket online Palembang.',
  },
  {
    ...MORE_SITES[8],
    title: 'Spec Kit',
    role: 'Dokumentasi UI',
    headline: 'Rapi di Figma.\nSiap dikode.',
    subline: 'DOKUMENTASI DESAIN · UMDP',
    summary: 'Wireframe terstruktur, diagram user flow draw.io, dan spesifikasi komponen siap implementasi.',
  },
];

const EN_COPY: PortfolioCopy = {
  nav: {
    work: 'Work',
    services: 'Services',
    tools: 'Tools',
    about: 'About',
    contact: 'Contact',
    light: 'Light',
    pink: 'Pink',
  },
  hero: {
    left: 'Hello,',
    right: 'I’m Nada',
    phoneHeadline: 'I design and\nbuild websites',
    phoneSubline: 'Palembang, Indonesia · Information Systems UMDP · GPA 3.55',
    note1: 'UI/UX design, dashboards & web development',
    note2: 'UMDP Semester 5 · Open for internship',
    cta: 'See the work',
    readCaseStudy: 'Read case study',
  },
  folders: {
    eyebrow: 'WORK SUMMARY',
    hint: 'Hover or click a folder for a quick preview.',
    items: [
      {
        id: 'proyek',
        count: '4',
        label: 'Projects',
        itemsLine: 'Xentra · Al-Qur’an Akbar · NUSALEKA · +1',
        accent: '#e14b8e',
        accentSoft: 'rgba(225, 75, 142, 0.24)',
        icon: 'folder',
        cards: ['XENTRA WAREHOUSE', 'AL-QUR’AN AKBAR', 'NUSALEKA APP'],
        targetHref: '#work',
      },
      {
        id: 'keahlian',
        count: '4',
        label: 'Skill Areas',
        itemsLine: 'UI/UX · Dashboard · Web API · Creative',
        accent: '#8b5cf6',
        accentSoft: 'rgba(139, 92, 246, 0.24)',
        icon: 'layers',
        cards: ['UI/UX DESIGN', 'DASHBOARD UI', 'WEB & API DEV'],
        targetHref: '#services',
      },
      {
        id: 'teknologi',
        count: '20',
        label: 'Tech & Tools',
        itemsLine: 'Figma · Canva · draw.io · REST API · NoSQL',
        accent: '#14b8a6',
        accentSoft: 'rgba(20, 184, 166, 0.24)',
        icon: 'code',
        cards: ['FIGMA & PROTOTYPE', 'REST API & NOSQL', 'JWT & POSTMAN'],
        targetHref: '#tools',
      },
    ],
  },
  featuredWorks: [
    {
      ...FEATURED_WORKS[0],
      tagline: 'Warehouse stock management dashboard',
      meta: 'Internship UI/UX, 2026',
      category: 'Internship',
      role: 'UI/UX Designer · CV Xentra Mesin Laundry',
      description:
        'End-to-end Warehouse Stock Management Information System featuring live stock metrics, low-stock alerts, CSV master data, stock-in/out logs, PDF reports, and an owner monitoring view.',
      highlights: [
        'Key stock metrics dashboard with color-coded low-stock alerts and activity logs',
        'Item master data page with search, category filters, and Excel/CSV import-export',
        'Automated stock-in and stock-out forms that update inventory counts in real time',
        'Excel/PDF reporting and a read-only owner view with monthly trend charts',
      ],
    },
    {
      ...FEATURED_WORKS[1],
      tagline: 'Religious tourism & online QRIS ticketing',
      meta: 'UI/UX & MDP Publication, 2026',
      category: 'Booking App',
      role: 'UI/UX Designer · MDP Journal Vol. 5(2)',
      description:
        'Digital tourism guide and online ticket booking flow for Museum Al-Qur’an Akbar Palembang — from onboarding and map info to QRIS checkout. Published at MDP Student Conference 2026.',
      highlights: [
        'End-to-end flow: onboarding, multi-method login, registration, and password reset',
        'Home screen with museum info, ticket tiers, visit date picker, and location map',
        'Complete booking review, QRIS payment flow, and instant confirmation screen',
        'Published in MDP Student Conference Vol. 5(2) (DOI: 10.35957/mdp-sc.v5i2.14942)',
      ],
    },
    {
      ...FEATURED_WORKS[2],
      tagline: 'Indonesian folklore & legends mobile app',
      meta: 'Mobile UI Design, 2026',
      category: 'Mobile UI',
      role: 'UI/UX Designer · Mobile Group Project',
      description:
        'Mobile app for reading Indonesian folklore and regional legends across 8 structured UI screens — with keyword search, regional filtering, long-form reading, and saved favorites.',
      highlights: [
        '8 mobile screens covering sign-in, home discovery, legend catalog, and reader detail',
        'Clean long-form reading experience designed for classic tales like Malin Kundang',
        'Keyword search, regional filters, and personal favorites bookmarking',
      ],
    },
    {
      ...FEATURED_WORKS[3],
      tagline: 'Campus arts & creative direction hub',
      meta: 'Creative Lead, 2025–2026',
      category: 'Leadership',
      role: 'Creative Lead · UKM Sendrata UMDP',
      description:
        'Visual direction, event identity systems, and cross-functional design coordination for UKM Sendrata at Universitas Multi Data Palembang.',
      highlights: [
        'Directed visual identity and campaign materials for campus arts events',
        'Coordinated cross-functional task distribution across student design teams',
        'Standardized reusable visual templates in Figma and Canva',
      ],
    },
  ],
  more: {
    heading: 'More works I built',
    viewCursor: 'View',
    sites: EN_MORE_SITES,
  },
  about: {
    label: 'About me',
    paragraphs: [
      'I’m a 5th-semester Information Systems student at Universitas Multi Data Palembang (GPA 3.55/4.00) focusing on UI/UX design and web development.',
      'I design calm dashboards, intuitive booking flows, and Figma prototypes — then bridge them cleanly with RESTful APIs, NoSQL databases, and clear documentation.',
    ],
  },
  services: {
    label: 'What I do',
    items: [
      {
        id: 'uiux',
        leftWord: 'UI/UX',
        rightWord: 'Design',
        priceLabel: 'Figma · Prototypes',
        description: 'User flows, wireframes, and interactive prototypes from research to handoff.',
        iconImage: '/images/juna/glass_uiux.jpg',
        fallbackSymbol: '◈',
      },
      {
        id: 'dashboard',
        leftWord: 'Dashboard',
        rightWord: 'Systems',
        priceLabel: 'Web & Mobile UI',
        description: 'Inventory dashboards, QRIS booking flows, and structured interfaces built for clarity.',
        iconImage: '/images/juna/glass_dashboard.jpg',
        fallbackSymbol: '⊞',
      },
      {
        id: 'webapi',
        leftWord: 'Web &',
        rightWord: 'API Dev',
        priceLabel: 'REST · NoSQL · JWT',
        description: 'Clean web interfaces connected to RESTful APIs, JWT auth, and Postman testing.',
        iconImage: '/images/juna/glass_webapi.jpg',
        fallbackSymbol: '</>',
      },
      {
        id: 'creative',
        leftWord: 'Creative',
        rightWord: 'Direction',
        priceLabel: 'Canva · draw.io',
        description: 'Visual identity, design documentation, academic writing, and team coordination.',
        iconImage: '/images/juna/glass_creative.jpg',
        fallbackSymbol: '✦',
      },
    ],
  },
  process: {
    heading: 'How a project goes',
    steps: [
      {
        number: '01',
        timeframe: 'Phase one · Discovery',
        title: 'First we map',
        description:
          'Understanding user needs and system goals, then translating them into clear user flows in draw.io and Figma.',
        side: 'left',
      },
      {
        number: '02',
        timeframe: 'Phase two · Structure',
        title: 'Then the flows',
        description:
          'Structuring wireframes and edge cases early — from low-stock warnings to multi-step QRIS checkout.',
        side: 'right',
      },
      {
        number: '03',
        timeframe: 'Phase three · Craft',
        title: 'Then the look',
        description:
          'Crafting clean desktop and mobile interfaces with reusable components and interactive prototypes.',
        side: 'left',
      },
      {
        number: '04',
        timeframe: 'Phase four · Delivery',
        title: 'Then it’s live',
        description:
          'Collaborating on web builds, verifying RESTful API & JWT endpoints in Postman, and handing off clean specs.',
        side: 'right',
      },
    ],
  },
  voices: [
    {
      id: 'v1',
      name: 'Museum Al-Qur’an Akbar Team',
      role: 'MDP Student Conference 5(2) · Co-authors',
      quote:
        'Nada structured the entire ticket booking and QRIS flow with remarkable clarity, keeping our prototype and conference paper right on schedule.',
      portrait: '/images/juna/voice_1.jpg',
      initials: 'MA',
      toneBg: '#a83c6b',
    },
    {
      id: 'v2',
      name: 'CV Xentra Warehouse Ops',
      role: 'Internship Partner · Palembang',
      quote:
        'The inventory dashboard with color-coded low-stock alerts and owner monitoring view made daily stock tracking effortless to read.',
      portrait: '/images/juna/voice_2.jpg',
      initials: 'CX',
      toneBg: '#832550',
    },
    {
      id: 'v3',
      name: 'UKM Sendrata Committee',
      role: 'Student Arts Organization · UMDP',
      quote:
        'As Creative Lead, Nada kept every campus event visually cohesive while guiding our design team clearly and supportively.',
      portrait: '/images/juna/voice_3.jpg',
      initials: 'US',
      toneBg: '#9a3160',
    },
  ],
  awards: {
    heading: 'Awards & Honors',
    items: [
      {
        year: '2026',
        title: 'MDP Student Conference 5(2)',
        organization: 'DOI 10.35957/mdp-sc',
        project: 'Museum Al-Qur’an Akbar',
        href: NADA_INFO.doiUrl,
      },
      {
        year: '2026',
        title: 'UI/UX Designer Internship',
        organization: 'CV Xentra Mesin Laundry',
        project: 'Warehouse Stock System',
      },
      {
        year: '2026',
        title: 'Information Systems · GPA 3.55',
        organization: 'Univ. Multi Data Palembang',
        project: 'Active Semester 5',
      },
      {
        year: '2025',
        title: 'Creative Lead',
        organization: 'UKM Sendrata UMDP',
        project: 'Visual & Event Direction',
      },
    ],
  },
  footer: {
    ask: 'Got a project\nin mind?',
    cta: 'Tell me about it',
    availability: 'UMDP Semester 5 · Open for internship',
    phoneTitle: 'Write to me',
    phoneSub: 'I answer within two days',
  },
  write: {
    hi: 'Hi Nada, I’m ',
    namePlaceholder: 'your name',
    from: 'and I’m from ',
    orgPlaceholder: 'a studio, company',
    need: 'I need ',
    needOptions: [
      'a UI/UX design',
      'a web dashboard',
      'an internship collab',
      'a mobile prototype',
    ],
    start: 'and it should start ',
    timelineOptions: ['this month', 'next semester', 'soon', 'when it’s good'],
    writeBack: 'Write back to ',
    emailPlaceholder: 'name@mail.com',
    submit: 'Send it to Nada',
    helper: 'I answer within two days. UMDP Semester 5 · Open for internship.',
    backToWork: '← Back to work',
    sentTitle: 'Message sent to Nada.',
    sentBody: (name, need, timeline, email) =>
      `Thank you, ${name}! Your note about ${need} (${timeline}) is ready — Nada will reply to ${email} within two days.`,
    writeAnother: 'Write another note',
    backPortfolio: 'Back to portfolio',
    phoneHello: 'Hello?',
  },
  modal: {
    openDoi: 'Open DOI Paper',
    discuss: 'Discuss this project',
    close: 'Close',
  },
};

const ID_COPY: PortfolioCopy = {
  nav: {
    work: 'Karya',
    services: 'Layanan',
    tools: 'Tools',
    about: 'Tentang',
    contact: 'Kontak',
    light: 'Terang',
    pink: 'Pink',
  },
  hero: {
    left: 'Halo,',
    right: 'Saya Nada',
    phoneHeadline: 'Saya mendesain &\nbangun website',
    phoneSubline: 'Palembang, Indonesia · S1 Sistem Informasi UMDP · IPK 3.55',
    note1: 'Desain UI/UX, dashboard & pengembangan web',
    note2: 'Semester 5 UMDP · Terbuka untuk magang',
    cta: 'Lihat karya',
    readCaseStudy: 'Lihat studi kasus',
  },
  folders: {
    eyebrow: 'RINGKASAN KARYA',
    hint: 'Arahkan kursor atau klik folder untuk melihat pratinjau cepat.',
    items: [
      {
        id: 'proyek',
        count: '4',
        label: 'Proyek',
        itemsLine: 'Xentra · Al-Qur’an Akbar · NUSALEKA · +1',
        accent: '#e14b8e',
        accentSoft: 'rgba(225, 75, 142, 0.24)',
        icon: 'folder',
        cards: ['XENTRA WAREHOUSE', 'AL-QUR’AN AKBAR', 'NUSALEKA APP'],
        targetHref: '#work',
      },
      {
        id: 'keahlian',
        count: '4',
        label: 'Bidang Keahlian',
        itemsLine: 'UI/UX · Dashboard · Web API · Kreatif',
        accent: '#8b5cf6',
        accentSoft: 'rgba(139, 92, 246, 0.24)',
        icon: 'layers',
        cards: ['DESAIN UI/UX', 'DASHBOARD UI', 'WEB & API DEV'],
        targetHref: '#services',
      },
      {
        id: 'teknologi',
        count: '20',
        label: 'Teknologi & Tools',
        itemsLine: 'Figma · Canva · draw.io · REST API · NoSQL',
        accent: '#14b8a6',
        accentSoft: 'rgba(20, 184, 166, 0.24)',
        icon: 'code',
        cards: ['FIGMA & PROTOTYPE', 'REST API & NOSQL', 'JWT & POSTMAN'],
        targetHref: '#tools',
      },
    ],
  },
  featuredWorks: FEATURED_WORKS,
  more: {
    heading: 'Karya lain yang saya buat',
    viewCursor: 'Lihat',
    sites: ID_MORE_SITES,
  },
  about: {
    label: 'Tentang saya',
    paragraphs: [
      'Saya mahasiswa S1 Sistem Informasi semester 5 di Universitas Multi Data Palembang (IPK 3.55/4.00) dengan fokus pada desain UI/UX dan pengembangan web.',
      'Saya merancang dashboard yang rapi, alur pemesanan intuitif, serta prototipe Figma — lalu menghubungkannya dengan RESTful API, NoSQL, dan dokumentasi yang jelas.',
    ],
  },
  services: {
    label: 'Yang saya kerjakan',
    items: [
      {
        id: 'uiux',
        leftWord: 'Desain',
        rightWord: 'UI/UX',
        priceLabel: 'Figma · Prototipe',
        description: 'User flow, wireframe, dan prototipe interaktif dari riset hingga handoff.',
        iconImage: '/images/juna/glass_uiux.jpg',
        fallbackSymbol: '◈',
      },
      {
        id: 'dashboard',
        leftWord: 'Sistem',
        rightWord: 'Dashboard',
        priceLabel: 'Web & Mobile UI',
        description: 'Dashboard stok, alur pemesanan QRIS, dan antarmuka data yang rapi & mudah dibaca.',
        iconImage: '/images/juna/glass_dashboard.jpg',
        fallbackSymbol: '⊞',
      },
      {
        id: 'webapi',
        leftWord: 'Web &',
        rightWord: 'API Dev',
        priceLabel: 'REST · NoSQL · JWT',
        description: 'Antarmuka web bersih terhubung dengan RESTful API, autentikasi JWT, dan uji Postman.',
        iconImage: '/images/juna/glass_webapi.jpg',
        fallbackSymbol: '</>',
      },
      {
        id: 'creative',
        leftWord: 'Arahan',
        rightWord: 'Kreatif',
        priceLabel: 'Canva · draw.io',
        description: 'Identitas visual, dokumentasi desain, laporan akademik, dan koordinasi tim.',
        iconImage: '/images/juna/glass_creative.jpg',
        fallbackSymbol: '✦',
      },
    ],
  },
  process: {
    heading: 'Alur pengerjaan proyek',
    steps: [
      {
        number: '01',
        timeframe: 'Tahap satu · Riset',
        title: 'Mulai dari alur',
        description:
          'Memahami kebutuhan pengguna dan tujuan sistem, lalu memetakannya ke user flow yang jelas di draw.io dan Figma.',
        side: 'left',
      },
      {
        number: '02',
        timeframe: 'Tahap dua · Struktur',
        title: 'Susun wireframe',
        description:
          'Menyusun wireframe dan skenario penting sejak awal — dari peringatan stok menipis hingga checkout QRIS.',
        side: 'right',
      },
      {
        number: '03',
        timeframe: 'Tahap tiga · Visual',
        title: 'Rancang antarmuka',
        description:
          'Merancang antarmuka desktop dan mobile yang bersih dengan komponen terpakai ulang dan prototipe interaktif.',
        side: 'left',
      },
      {
        number: '04',
        timeframe: 'Tahap empat · Rilis',
        title: 'Siap diluncurkan',
        description:
          'Berkolaborasi dalam pengembangan web, menguji RESTful API & JWT di Postman, serta merapikan dokumentasi.',
        side: 'right',
      },
    ],
  },
  voices: [
    {
      id: 'v1',
      name: 'Tim Proyek Museum Al-Qur’an Akbar',
      role: 'MDP Student Conference 5(2) · Co-authors',
      quote:
        'Nada merapikan seluruh alur pemesanan tiket hingga pembayaran QRIS dengan sangat jelas sehingga prototipe dan naskah publikasi selesai tepat waktu.',
      portrait: '/images/juna/voice_1.jpg',
      initials: 'MA',
      toneBg: '#a83c6b',
    },
    {
      id: 'v2',
      name: 'Operasional Gudang CV Xentra',
      role: 'Kerja Praktik · Palembang',
      quote:
        'Dashboard stok dengan peringatan low-stock berkode warna dan tampilan monitoring owner membuat pencatatan gudang jauh lebih mudah dipahami.',
      portrait: '/images/juna/voice_2.jpg',
      initials: 'CX',
      toneBg: '#832550',
    },
    {
      id: 'v3',
      name: 'Pengurus UKM Sendrata UMDP',
      role: 'Organisasi Kemahasiswaan · UMDP',
      quote:
        'Sebagai Creative Lead, Nada menjaga konsistensi visual setiap acara kampus sekaligus mengoordinasikan tim dengan rapi dan suportif.',
      portrait: '/images/juna/voice_3.jpg',
      initials: 'US',
      toneBg: '#9a3160',
    },
  ],
  awards: {
    heading: 'Publikasi & Prestasi',
    items: [
      {
        year: '2026',
        title: 'MDP Student Conference 5(2)',
        organization: 'DOI 10.35957/mdp-sc',
        project: 'Museum Al-Qur’an Akbar',
        href: NADA_INFO.doiUrl,
      },
      {
        year: '2026',
        title: 'Kerja Praktik UI/UX Designer',
        organization: 'CV Xentra Mesin Laundry',
        project: 'Sistem Stok Gudang',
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
        project: 'Arahan Visual & Acara',
      },
    ],
  },
  footer: {
    ask: 'Ada proyek\ndalam pikiran?',
    cta: 'Ceritakan di sini',
    availability: 'Semester 5 UMDP · Terbuka untuk magang',
    phoneTitle: 'Kirim pesan',
    phoneSub: 'Saya balas dalam dua hari',
  },
  write: {
    hi: 'Halo Nada, saya ',
    namePlaceholder: 'nama kamu',
    from: 'dari ',
    orgPlaceholder: 'instansi, perusahaan',
    need: 'Saya membutuhkan ',
    needOptions: [
      'desain UI/UX',
      'dashboard web',
      'kolaborasi magang',
      'prototipe mobile',
    ],
    start: 'dan rencananya dimulai ',
    timelineOptions: ['bulan ini', 'semester depan', 'secepatnya', 'fleksibel'],
    writeBack: 'Balas ke email ',
    emailPlaceholder: 'nama@email.com',
    submit: 'Kirim ke Nada',
    helper: 'Saya balas dalam dua hari. Semester 5 UMDP · Terbuka untuk magang.',
    backToWork: '← Kembali ke karya',
    sentTitle: 'Pesan terkirim ke Nada.',
    sentBody: (name, need, timeline, email) =>
      `Terima kasih, ${name}! Pesan kamu tentang ${need} (${timeline}) sudah siap — Nada akan membalas ke ${email} dalam dua hari.`,
    writeAnother: 'Tulis pesan lain',
    backPortfolio: 'Kembali ke portofolio',
    phoneHello: 'Halo?',
  },
  modal: {
    openDoi: 'Buka Jurnal DOI',
    discuss: 'Diskusikan proyek ini',
    close: 'Tutup',
  },
};

export function getPortfolioCopy(lang: Lang): PortfolioCopy {
  return lang === 'id' ? ID_COPY : EN_COPY;
}
