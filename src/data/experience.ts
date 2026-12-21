import type { Experience } from './types'

export const experience: Experience[] = [
  {
    id: 'seleris',
    kind: 'work',
    role: { id: 'Front-End Web Developer', en: 'Front-End Web Developer' },
    org: 'PT Seleris Meditekno Internasional',
    location: 'Jakarta',
    start: '2025-06',
    end: null,
    summary: {
      id: 'Mengembangkan landing page dan antarmuka aplikasi berdasarkan kebutuhan bisnis serta desain UI/UX.',
      en: 'Building landing pages and application interfaces from business requirements and UI/UX designs.',
    },
    highlights: {
      id: [
        'Membuat dan mengembangkan landing page perusahaan dan proyek baru.',
        'Mengintegrasikan RESTful API untuk mendukung fungsionalitas aplikasi.',
        'Menerapkan desain UI/UX menjadi kode responsif, terstruktur, dan mudah dipelihara.',
        'Memelihara, mengembangkan fitur, menguji, dan memperbaiki proyek yang sedang berjalan.',
      ],
      en: [
        'Build and extend landing pages for the company and new products.',
        'Integrate RESTful APIs to power application features.',
        'Turn UI/UX designs into responsive, well-structured and maintainable code.',
        'Maintain, extend, test and fix running projects.',
      ],
    },
    stack: ['Vue 3', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'AI-assisted development'],
    projects: [
      'drive-landing-page',
      'autoclaim-webapp',
      'selica-landing-page',
      'insurance-backoffice-migration',
      'salvion-ai',
    ],
  },
  {
    id: 'rynest',
    kind: 'work',
    role: { id: 'System Analyst', en: 'System Analyst' },
    org: 'PT Rynest Technology Indomedia',
    location: 'Depok',
    start: '2023-06',
    end: '2024-01',
    summary: {
      id: 'Menganalisis kebutuhan bisnis dan menerjemahkannya menjadi alur sistem untuk aplikasi rekrutmen.',
      en: 'Analysed business requirements and translated them into system flows for a recruitment application.',
    },
    highlights: {
      id: [
        'Menyusun spesifikasi fungsional, alur kerja, struktur data, dan dokumentasi API.',
        'Merancang proses bisnis dan dokumentasi teknis aplikasi rekrutmen.',
        'Menguji alur kerja, fungsionalitas, dan kegunaan sistem.',
      ],
      en: [
        'Wrote functional specifications, workflows, data structures and API documentation.',
        'Designed business processes and technical documentation for the recruitment app.',
        'Tested workflows, functionality and usability of the system.',
      ],
    },
    stack: ['Postman', 'Draw.io', 'API documentation', 'User guides'],
    projects: [],
  },
  {
    id: 'bem-head',
    kind: 'organization',
    role: { id: 'Kepala Biro Pengembangan Teknologi Informasi', en: 'Head of IT Development Bureau' },
    org: 'BEM FIKTI Universitas Gunadarma',
    location: 'Depok',
    start: '2021-10',
    end: '2022-08',
    summary: {
      id: 'Memimpin tim pengembangan teknologi informasi untuk website kegiatan fakultas dan sistem organisasi.',
      en: 'Led the IT development team building faculty event websites and organisation systems.',
    },
    highlights: {
      id: [
        'Mengelola pembagian tugas dan memantau progres proyek dengan Trello.',
        'Mereview dan menguji website yang dikembangkan anggota tim.',
        'Mengembangkan website pendaftaran, informasi kegiatan, Open Recruitment, dan website resmi BEM FIKTI.',
      ],
      en: [
        'Assigned tasks and tracked project progress in Trello.',
        'Reviewed and tested websites built by team members.',
        'Built the registration, event information, Open Recruitment and official BEM FIKTI websites.',
      ],
    },
    stack: ['PHP', 'MySQL', 'Bootstrap 4', 'Trello', 'FileZilla', 'MySQL Workbench'],
    projects: ['open-recruitment-bem'],
  },
  {
    id: 'bem-member',
    kind: 'organization',
    role: { id: 'Anggota Biro Pengembangan Teknologi Informasi', en: 'Member, IT Development Bureau' },
    org: 'BEM FIKTI Universitas Gunadarma',
    location: 'Depok',
    start: '2020-09',
    end: '2021-09',
    summary: {
      id: 'Mengembangkan website pendukung kegiatan organisasi dan dokumentasi teknis proyek.',
      en: 'Built websites supporting organisation activities and wrote technical project documentation.',
    },
    highlights: {
      id: [
        'Mengembangkan website pendaftaran dan informasi kegiatan fakultas.',
        'Mengembangkan website Open Recruitment dan website struktur organisasi BEM.',
        'Membuat dokumentasi proyek dan dokumentasi teknis dengan Milanote.',
      ],
      en: [
        'Built the faculty registration and event information websites.',
        'Built the Open Recruitment website and the BEM organisation structure website.',
        'Wrote project and technical documentation in Milanote.',
      ],
    },
    stack: ['PHP', 'MySQL', 'Bootstrap 4', 'Milanote'],
    projects: [],
  },
]
