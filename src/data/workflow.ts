import type { Localized } from './types'

export interface WorkflowStep {
  id: string
  title: Localized
  text: Localized
  evidence: Localized
}

export const workflow: WorkflowStep[] = [
  {
    id: 'analysis',
    title: { id: 'Analisis kebutuhan', en: 'Requirement analysis' },
    text: {
      id: 'Memahami kebutuhan bisnis, pengguna, dan batasan sistem sebelum ada satu baris kode.',
      en: 'Understand business needs, users and system constraints before any code is written.',
    },
    evidence: {
      id: 'System Analyst, PT Rynest Technology Indomedia',
      en: 'System Analyst, PT Rynest Technology Indomedia',
    },
  },
  {
    id: 'modeling',
    title: { id: 'Pemodelan alur', en: 'Flow modelling' },
    text: {
      id: 'Menuangkan proses ke flowchart, ERD, use case, atau BPMN agar semua pihak melihat alur yang sama.',
      en: 'Capture the process in flowcharts, ERDs, use cases or BPMN so everyone sees the same flow.',
    },
    evidence: {
      id: 'Skripsi Camunda BPMN, Open Recruitment BEM',
      en: 'Camunda BPMN thesis, BEM Open Recruitment',
    },
  },
  {
    id: 'build',
    title: { id: 'Implementasi antarmuka', en: 'Interface implementation' },
    text: {
      id: 'Membangun komponen yang responsif dan terstruktur dari desain UI/UX.',
      en: 'Build responsive, well-structured components from the UI/UX design.',
    },
    evidence: {
      id: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
      en: 'Front-End Web Developer, PT Seleris Meditekno Internasional',
    },
  },
  {
    id: 'integration',
    title: { id: 'Integrasi API', en: 'API integration' },
    text: {
      id: 'Menghubungkan antarmuka ke REST API dengan state, loading, dan error yang jelas.',
      en: 'Connect the interface to REST APIs with clear state, loading and error handling.',
    },
    evidence: {
      id: 'AutoClaim webapp, migrasi backoffice asuransi',
      en: 'AutoClaim webapp, insurance back-office migration',
    },
  },
  {
    id: 'validation',
    title: { id: 'Pengujian dan dokumentasi', en: 'Testing and documentation' },
    text: {
      id: 'Menguji alur, memperbaiki bug, dan menulis dokumentasi serah terima.',
      en: 'Test the flows, fix bugs and write hand-over documentation.',
    },
    evidence: {
      id: 'Pengujian sistem di Rynest, review website di BEM FIKTI',
      en: 'System testing at Rynest, website reviews at BEM FIKTI',
    },
  },
]
