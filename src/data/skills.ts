import type { SkillGroup } from './types'

const u = (
  name: string | { id: string; en: string },
  projects: string[] = [],
  evidence?: { id: string; en: string },
) => ({ name, status: 'used' as const, projects, ...(evidence ? { evidence } : {}) })

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: { id: 'Frontend', en: 'Front end' },
    description: { id: 'Fondasi pekerjaan harian saya.', en: 'The foundation of my daily work.' },
    skills: [
      u('Vue 3', ['selica-landing-page', 'insurance-backoffice-migration']),
      u('React', ['drive-landing-page', 'autoclaim-webapp', 'salvion-ai']),
      u('TypeScript', ['drive-landing-page', 'autoclaim-webapp']),
      u('Tailwind CSS', [
        'drive-landing-page',
        'autoclaim-webapp',
        'selica-landing-page',
        'insurance-backoffice-migration',
      ]),
      u('JavaScript', ['selica-landing-page', 'insurance-backoffice-migration', 'salvion-ai']),
      u('Next.js', ['autoclaim-webapp']),
      u('Bootstrap', ['maluku-utara-web-app', 'iff-hybrid-app']),
    ],
  },
  {
    id: 'motion',
    title: { id: 'Animasi dan 3D', en: 'Motion and 3D' },
    description: { id: 'Untuk cerita produk yang interaktif.', en: 'For interactive product stories.' },
    skills: [
      u('Three.js', ['drive-landing-page']),
      u('React Three Fiber', ['drive-landing-page']),
      u('GSAP', ['drive-landing-page']),
      u('Lenis', ['drive-landing-page', 'selica-landing-page']),
      u('Framer Motion', ['drive-landing-page', 'salvion-ai']),
      u('ApexCharts', ['selica-landing-page', 'insurance-backoffice-migration']),
    ],
  },
  {
    id: 'state',
    title: { id: 'State, data, dan API', en: 'State, data and APIs' },
    description: {
      id: 'Menghubungkan antarmuka dengan data nyata.',
      en: 'Connecting interfaces to real data.',
    },
    skills: [
      u('REST API', [
        'autoclaim-webapp',
        'insurance-backoffice-migration',
        'maluku-utara-web-app',
        'iff-hybrid-app',
      ]),
      u('TanStack Query', ['autoclaim-webapp']),
      u('Zustand', ['autoclaim-webapp']),
      u('Pinia', ['selica-landing-page', 'insurance-backoffice-migration']),
      u('React Hook Form + Zod', ['autoclaim-webapp']),
      u('i18n', ['selica-landing-page', 'insurance-backoffice-migration']),
    ],
  },
  {
    id: 'backend',
    title: { id: 'Backend dan database', en: 'Back end and databases' },
    description: {
      id: 'Cukup untuk membangun dan memahami sisi server.',
      en: 'Enough to build and reason about the server side.',
    },
    skills: [
      u('Node.js', ['open-recruitment-bem']),
      u('PHP + CodeIgniter 3', ['maluku-utara-web-app', 'iff-hybrid-app']),
      u('MySQL', ['maluku-utara-web-app', 'iff-hybrid-app']),
      u('Flutter', ['open-recruitment-bem']),
      {
        name: 'Go',
        status: 'learned',
        projects: [],
        evidence: {
          id: 'Sertifikat pemula dan menengah, Universitas Gunadarma',
          en: 'Beginner and intermediate certificates, Universitas Gunadarma',
        },
      },
    ],
  },
  {
    id: 'analysis',
    title: { id: 'Analisis sistem', en: 'Systems analysis' },
    description: { id: 'Bekal dari peran System Analyst.', en: 'Carried over from my System Analyst role.' },
    skills: [
      u('BPMN + Camunda', ['camunda-bpmn-thesis']),
      u('ERD, flowchart, use case', ['open-recruitment-bem']),
      u({ id: 'Spesifikasi fungsional', en: 'Functional specifications' }, [], {
        id: 'System Analyst, PT Rynest Technology Indomedia',
        en: 'System Analyst, PT Rynest Technology Indomedia',
      }),
      u({ id: 'Dokumentasi API', en: 'API documentation' }, [], {
        id: 'System Analyst, PT Rynest Technology Indomedia',
        en: 'System Analyst, PT Rynest Technology Indomedia',
      }),
      u('UI/UX redesign', ['ug-smart']),
    ],
  },
  {
    id: 'tools',
    title: { id: 'Tools dan deployment', en: 'Tools and deployment' },
    description: { id: 'Alur kerja dari kode sampai tayang.', en: 'From code to production.' },
    skills: [
      u('Git', ['maluku-utara-web-app', 'iff-hybrid-app']),
      u('Vite', ['drive-landing-page', 'autoclaim-webapp', 'selica-landing-page']),
      u('Cloudflare Pages', ['salvion-ai']),
      u('Figma', ['open-recruitment-bem', 'ug-smart']),
      u('Postman', [], {
        id: 'System Analyst, PT Rynest Technology Indomedia',
        en: 'System Analyst, PT Rynest Technology Indomedia',
      }),
      u('Trello', [], { id: 'Kepala Biro PTI, BEM FIKTI', en: 'Head of IT Development, BEM FIKTI' }),
    ],
  },
  {
    id: 'ai',
    title: { id: 'Pengembangan berbantuan AI', en: 'AI-assisted development' },
    description: { id: 'Dipakai sehari-hari dengan review manual.', en: 'Used daily, with manual review.' },
    skills: [
      u('Claude', [], {
        id: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
        en: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
      }),
      u('ChatGPT', [], {
        id: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
        en: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
      }),
      u('Codex', [], {
        id: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
        en: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
      }),
    ],
  },
]
