import type { Localized } from './types'

export const profile = {
  name: 'Rian Bayu Ananda',
  shortName: 'Rian Bayu',
  initials: 'RB',
  role: { id: 'Front-End Developer', en: 'Front-End Developer' } satisfies Localized,
  roleSupport: { id: 'Berlatar System Analyst', en: 'With a System Analyst background' } satisfies Localized,
  location: 'Jakarta / Depok, Indonesia',
  /** Confirmed by Rian on 2026-12-20. */
  available: true,
  valueProp: {
    id: 'Saya menerjemahkan alur bisnis menjadi antarmuka yang jelas, cepat, dan teruji, dari dashboard sampai pengalaman web interaktif.',
    en: 'I turn business flows into clear, fast and well-tested interfaces, from admin dashboards to interactive web experiences.',
  } satisfies Localized,
  summary: {
    id: 'Front-End Web Developer di PT Seleris Meditekno Internasional sejak Juni 2025. Sebelumnya System Analyst untuk aplikasi rekrutmen, sehingga saya terbiasa memahami alur bisnis sebelum menulis antarmuka.',
    en: 'Front-End Web Developer at PT Seleris Meditekno Internasional since June 2025. I previously worked as a System Analyst on a recruitment application, so I start from the business flow before I write the interface.',
  } satisfies Localized,
  email: 'ribayu1204@gmail.com',
  github: 'https://github.com/RiBayu-Seleris',
  githubHandle: 'RiBayu-Seleris',
  linkedin: 'https://www.linkedin.com/in/rian-bayu-978478152/',
  linkedinHandle: 'rian-bayu-978478152',
  /** The CV currently hosted on the previous portfolio. Replace with a local copy in public/files when available. */
  cvUrl: 'https://ribayu-portfolio.pages.dev/files/CV_RianBayuAnanda.pdf',
  /** Avatar taken from the previous portfolio at Rian's request (an illustration, not a photo). */
  avatar: 'avatar.webp',
}

export const about = {
  paragraphs: {
    id: [
      'Saya lulusan S1 Sistem Informasi Universitas Gunadarma. Karier saya dimulai dari sisi analisis: menyusun spesifikasi fungsional, alur kerja, struktur data, dan dokumentasi API untuk aplikasi rekrutmen.',
      'Sejak Juni 2025 saya membangun landing page produk dan antarmuka aplikasi di PT Seleris Meditekno Internasional, dengan Vue 3, React, dan TypeScript.',
      'Latar analisis itu membentuk cara saya bekerja: memahami alurnya dulu, lalu membangun antarmuka yang bisa diuji dan didokumentasikan.',
    ],
    en: [
      'I hold a bachelor’s degree in Information Systems from Universitas Gunadarma. My career started on the analysis side: writing functional specifications, workflows, data structures and API documentation for a recruitment application.',
      'Since June 2025 I have been building product landing pages and application interfaces at PT Seleris Meditekno Internasional with Vue 3, React and TypeScript.',
      'That analysis background shapes how I work: understand the flow first, then build an interface that can be tested and documented.',
    ],
  },
  pullQuote: {
    id: 'Front-end yang memahami alur sistem dan validasi produk.',
    en: 'A front-end developer who understands system flows and product validation.',
  } satisfies Localized,
  values: [
    {
      title: { id: 'Implementasi UI responsif', en: 'Responsive UI implementation' },
      text: {
        id: 'Mengubah desain dan kebutuhan bisnis menjadi halaman yang konsisten dan nyaman di desktop maupun mobile.',
        en: 'Turning designs and business needs into consistent pages that work well on desktop and mobile.',
      },
    },
    {
      title: { id: 'Integrasi sistem', en: 'System integration' },
      text: {
        id: 'Menghubungkan antarmuka dengan REST API, memetakan state, dan memastikan data tampil sesuai alur pengguna.',
        en: 'Connecting interfaces to REST APIs, mapping state, and making sure data follows the user’s workflow.',
      },
    },
    {
      title: { id: 'Validasi produk', en: 'Product validation' },
      text: {
        id: 'Menguji alur, memperbaiki bug, dan menyiapkan dokumentasi agar fitur stabil saat dipakai.',
        en: 'Testing flows, fixing bugs and writing documentation so features stay stable in use.',
      },
    },
  ],
}
