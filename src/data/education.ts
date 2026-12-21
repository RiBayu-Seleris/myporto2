import type { Localized } from './types'

export const education = {
  school: 'Universitas Gunadarma',
  degree: {
    id: 'S1 Sistem Informasi (S.Kom.)',
    en: 'Bachelor of Computer Science in Information Systems (S.Kom.)',
  } satisfies Localized,
  location: 'Depok',
  /** Period confirmed by Rian on 2026-12-20 (follows the CV). */
  start: '2020',
  end: '2025',
  gpa: '3.49 / 4.00',
}

export interface Certificate {
  title: Localized
  issuer: string
  date: string // YYYY-MM
}

export const certificates: Certificate[] = [
  {
    title: { id: 'Dasar Pembuatan Aplikasi Web', en: 'Web Application Development Fundamentals' },
    issuer: 'Universitas Gunadarma',
    date: '2023-06',
  },
  {
    title: { id: 'Membangun Website Menggunakan HTML 5', en: 'Building Websites with HTML5' },
    issuer: 'Universitas Gunadarma',
    date: '2022-04',
  },
  {
    title: { id: 'Pemrograman Go untuk Tingkat Menengah', en: 'Intermediate Go Programming' },
    issuer: 'Universitas Gunadarma',
    date: '2022-02',
  },
  {
    title: { id: 'Pemrograman Go untuk Tingkat Pemula', en: 'Beginner Go Programming' },
    issuer: 'Universitas Gunadarma',
    date: '2021-02',
  },
  {
    title: { id: 'Dasar Pemrograman Berbasis Web', en: 'Web Programming Fundamentals' },
    issuer: 'Universitas Gunadarma',
    date: '2020-08',
  },
]
