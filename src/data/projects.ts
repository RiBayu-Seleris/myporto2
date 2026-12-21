import type { Project } from './types'

/**
 * Projects shown on the site. Every statement must trace back to a source listed in `sources`.
 * Excluded on purpose: anything from repositories whose name contains "Up2Date", Seleris 3D, and seleris.ai.
 */
export const projects: Project[] = [
  {
    slug: 'drive-landing-page',
    name: 'DRIVE landing page',
    category: 'professional',
    featured: true,
    caseStudy: true,
    period: { id: 'Okt sampai Nov 2026', en: 'Oct to Nov 2026' },
    role: { id: 'Front-End Developer', en: 'Front-End Developer' },
    summary: {
      id: 'Landing page yang bercerita lewat satu perjalanan WebGL berbasis scroll, dari insiden kendaraan sampai kendaraan kembali ke jalan.',
      en: 'A landing page told as one scroll-driven WebGL journey, from a vehicle incident until the car is back on the road.',
    },
    background: {
      id: 'DRIVE membantu pemilik kendaraan setelah insiden: cek perlindungan dari pelat nomor, foto kerusakan, penilaian AI, klaim, lalu bengkel dan derek mitra.',
      en: 'DRIVE helps vehicle owners after an incident: check coverage from the plate, photograph the damage, get an AI assessment, file a claim, then use partner workshops and towing.',
    },
    problem: {
      id: 'Alur layanannya panjang dan bercabang. Landing page harus membuatnya mudah dipahami tanpa terasa seperti diagram sistem.',
      en: 'The service flow is long and branches. The landing page had to make it easy to follow without feeling like a system diagram.',
    },
    objectives: {
      id: [
        'Menceritakan delapan tahap layanan dalam satu adegan yang utuh.',
        'Menjaga makna produk tetap benar di setiap visual.',
        'Tetap ringan untuk perangkat yang lebih lemah.',
      ],
      en: [
        'Tell eight service stages in one continuous scene.',
        'Keep the product meaning accurate in every visual.',
        'Stay light enough for weaker devices.',
      ],
    },
    contributions: {
      id: [
        'Membangun perjalanan 3D dengan React Three Fiber: jalan, kendaraan, kamera, dan panel informasi per bab.',
        'Mengatur progres cerita berbasis scroll dengan GSAP dan Lenis.',
        'Menyiapkan versi model kendaraan yang lebih ringan dan skrip uji tampilan.',
      ],
      en: [
        'Built the 3D journey in React Three Fiber: road, vehicle, camera and per-chapter information panels.',
        'Drove the scroll-based story progress with GSAP and Lenis.',
        'Prepared a lighter vehicle model and visual test scripts.',
      ],
    },
    approach: {
      id: [
        'Satu kendaraan dan satu jalur kamera dipakai di semua bab, sehingga transisi terasa sebagai satu perjalanan.',
        'Lingkungan, jalan, dan elemen data dibuat secara prosedural di kode.',
        'Angka, biaya, jarak, dan kode tiket di adegan diberi label simulasi.',
      ],
      en: [
        'One vehicle and one camera path run through every chapter, so transitions read as a single journey.',
        'The environment, road and data elements are generated procedurally in code.',
        'Numbers, costs, distances and ticket codes in the scene are labelled as simulations.',
      ],
    },
    challenges: [
      {
        problem: {
          id: 'Menjaga kendaraan dan kamera tetap konsisten di delapan adegan.',
          en: 'Keeping the vehicle and camera consistent across eight scenes.',
        },
        solution: {
          id: 'Posisi kendaraan, kamera, dan titik berhenti tiap bab dihitung dari satu jalur bersama.',
          en: 'Vehicle position, camera and each chapter’s hold point are derived from one shared path.',
        },
      },
      {
        problem: {
          id: 'Angka di visual bisa disalahartikan sebagai data asli.',
          en: 'Numbers in the visuals could be mistaken for real data.',
        },
        solution: {
          id: 'Setiap nilai contoh ditandai sebagai simulasi.',
          en: 'Every sample value is labelled as a simulation.',
        },
      },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'GSAP',
      'Lenis',
      'Framer Motion',
      'Tailwind CSS 4',
      'Vite',
    ],
    visual: 'road',
  },
  {
    slug: 'autoclaim-webapp',
    name: 'AutoClaim webapp',
    category: 'professional',
    featured: true,
    caseStudy: true,
    period: { id: 'Jul sampai Sep 2026', en: 'Jul to Sep 2026' },
    role: { id: 'Front-End Developer', en: 'Front-End Developer' },
    summary: {
      id: 'Web app klaim kendaraan untuk pengguna dan driver towing, dipindahkan dari Flutter ke React dan TypeScript.',
      en: 'A vehicle claims web app for owners and towing drivers, moved from Flutter to React and TypeScript.',
    },
    background: {
      id: 'AutoClaim melayani dua peran: pengguna (cek kondisi kendaraan, hasil kerusakan, klaim, pembayaran, bengkel, asuransi, towing) dan driver towing yang menerima serta memperbarui tugas.',
      en: 'AutoClaim serves two roles: vehicle owners (condition scan, damage results, claims, payments, workshops, insurance, towing) and towing drivers who accept and update jobs.',
    },
    problem: {
      id: 'Aplikasi sebelumnya dibuat dengan Flutter. Tim butuh versi web React dengan desain layar pemindaian dan hasil kerusakan dari webapp Vue lama.',
      en: 'The previous app was built in Flutter. The team needed a React web version that kept the scan and damage-result screens from the older Vue webapp.',
    },
    contributions: {
      id: [
        'Membangun webapp React dengan TypeScript strict untuk peran pengguna dan driver towing.',
        'Menyusun data server dengan TanStack Query, state klien dengan Zustand, dan form dengan React Hook Form dan Zod.',
        'Menambahkan PWA, peta, dan pemindaian QR atau barcode.',
        'Mengembangkan dashboard admin dengan Next.js.',
      ],
      en: [
        'Built the React webapp in strict TypeScript for the owner and towing driver roles.',
        'Structured server data with TanStack Query, client state with Zustand, and forms with React Hook Form and Zod.',
        'Added PWA support, maps and QR or barcode scanning.',
        'Developed the admin dashboard with Next.js.',
      ],
    },
    approach: {
      id: [
        'Semua panggilan HTTP lewat satu instance Axios dengan interceptor dan pembaruan token otomatis.',
        'Mode data tiruan per modul agar UI bisa dikembangkan sebelum API siap.',
      ],
      en: [
        'All HTTP calls go through one Axios instance with interceptors and automatic token refresh.',
        'Per-module mock data so the UI could be built before the API was ready.',
      ],
    },
    challenges: [
      {
        problem: {
          id: 'Memindahkan aplikasi dari Flutter tanpa kehilangan pola layar yang sudah dikenal pengguna.',
          en: 'Moving off Flutter without losing screen patterns users already knew.',
        },
        solution: {
          id: 'Layar pemindaian dan hasil kerusakan mengacu ke webapp Vue lama, sementara fondasi kodenya dibangun ulang di React.',
          en: 'The scan and damage-result screens follow the older Vue webapp while the code foundation was rebuilt in React.',
        },
      },
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS 4',
      'React Router',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Leaflet',
      'PWA',
      'Next.js',
    ],
    visual: 'claim',
  },
  {
    slug: 'selica-landing-page',
    name: 'SELICA',
    category: 'professional',
    featured: true,
    caseStudy: true,
    period: { id: 'Feb sampai Sep 2026', en: 'Feb to Sep 2026' },
    role: { id: 'Front-End Web Developer', en: 'Front-End Web Developer' },
    summary: {
      id: 'Landing page produk dengan penyajian data berbasis grafik dan alur konten bertahap, sudah tayang di seleriscare.ai.',
      en: 'A product landing page with chart-based data and step-by-step content, live at seleriscare.ai.',
    },
    background: {
      id: 'SELICA adalah produk PT Seleris Meditekno Internasional. Halamannya menjelaskan manfaat produk ke calon klien.',
      en: 'SELICA is a product of PT Seleris Meditekno Internasional. The page explains the product’s value to prospective clients.',
    },
    contributions: {
      id: [
        'Membangun landing page dengan Vue 3, Pinia, dan Tailwind CSS.',
        'Menyajikan data dengan grafik ApexCharts dan konten bertahap dengan Lenis dan AOS.',
        'Menyiapkan dua bahasa dengan vue-i18n dan penampil PDF dengan pdf.js.',
      ],
      en: [
        'Built the landing page with Vue 3, Pinia and Tailwind CSS.',
        'Presented data with ApexCharts and step-by-step content with Lenis and AOS.',
        'Set up two languages with vue-i18n and a PDF viewer with pdf.js.',
      ],
    },
    stack: ['Vue 3', 'Pinia', 'vue-i18n', 'Tailwind CSS', 'ApexCharts', 'Lenis', 'AOS', 'Swiper', 'pdf.js'],
    links: [
      { label: { id: 'Buka seleriscare.ai', en: 'Open seleriscare.ai' }, href: 'https://seleriscare.ai/' },
    ],
    visual: 'chart',
  },
  {
    slug: 'insurance-backoffice-migration',
    name: { id: 'Migrasi backoffice asuransi', en: 'Insurance back-office migration' },
    category: 'professional',
    featured: true,
    caseStudy: true,
    period: { id: 'Jul sampai Agu 2026', en: 'Jul to Aug 2026' },
    role: { id: 'Front-End Developer', en: 'Front-End Developer' },
    summary: {
      id: 'Dua aplikasi backoffice asuransi dipindahkan dari Laravel + Vue ke SPA Vue 3 modern tanpa mengubah kontrak API.',
      en: 'Two insurance back-office apps moved from Laravel + Vue to a modern Vue 3 SPA without changing the API contract.',
    },
    background: {
      id: 'Aplikasi lama memakai Laravel, Vue dengan template admin, Vuex, Bootstrap, dan SASS. Tujuannya tampilan dan stack baru dengan fungsi yang sama persis.',
      en: 'The old apps used Laravel, Vue with an admin template, Vuex, Bootstrap and SASS. The goal was a new stack and look with exactly the same behaviour.',
    },
    problem: {
      id: 'Frontend lama terikat ke Laravel dan template admin, sehingga sulit dipelihara dan dikembangkan.',
      en: 'The old front end was tied to Laravel and an admin template, which made it hard to maintain and extend.',
    },
    contributions: {
      id: [
        'Membangun ulang frontend sebagai SPA Vue 3 dengan Vite, Pinia, Vue Router, dan Tailwind CSS.',
        'Menjaga endpoint dan payload API tetap sama dengan aplikasi lama.',
        'Menyusun satu sumber data untuk menu, tab detail, dan aturan akses menu.',
        'Mencatat perbedaan yang disengaja dari aplikasi lama.',
      ],
      en: [
        'Rebuilt the front end as a Vue 3 SPA with Vite, Pinia, Vue Router and Tailwind CSS.',
        'Kept API endpoints and payloads identical to the old apps.',
        'Created a single source of truth for menus, detail tabs and menu access rules.',
        'Documented the intentional differences from the old apps.',
      ],
    },
    approach: {
      id: [
        'Semua panggilan API lewat satu instance Axios dengan token Bearer dan logout otomatis saat sesi habis.',
        'Dark mode dan dua bahasa disiapkan dari awal.',
      ],
      en: [
        'All API calls go through one Axios instance with a Bearer token and automatic logout when the session expires.',
        'Dark mode and two languages were set up from the start.',
      ],
    },
    challenges: [
      {
        problem: {
          id: 'Fungsi harus sama persis dengan aplikasi lama yang masih dipakai.',
          en: 'Behaviour had to match the old apps that were still in use.',
        },
        solution: {
          id: 'Aplikasi lama dijadikan acuan perilaku, dan setiap penyimpangan dicatat di dokumen tersendiri.',
          en: 'The old app was treated as the behavioural reference, and every deviation was written down in its own document.',
        },
      },
    ],
    stack: ['Vue 3', 'Vite', 'Pinia', 'Vue Router 4', 'Tailwind CSS', 'vue-i18n', 'Axios', 'ApexCharts'],
    visual: 'migration',
  },
  {
    slug: 'salvion-ai',
    name: 'SALVION AI',
    category: 'professional',
    featured: false,
    caseStudy: false,
    period: { id: 'Mei 2026', en: 'May 2026' },
    role: { id: 'Front-End Web Developer', en: 'Front-End Web Developer' },
    summary: {
      id: 'Landing page eksploratif dengan animasi berbasis scroll untuk produk pemantauan sinyal kesehatan. Prototype untuk desktop.',
      en: 'An exploratory landing page with scroll-based motion for a health-signal monitoring product. A desktop prototype.',
    },
    contributions: {
      id: [
        'Mengeksplorasi konsep dan motion dengan React, Tailwind CSS, dan Framer Motion.',
        'Deploy uji coba mandiri lewat Cloudflare Pages.',
      ],
      en: [
        'Explored the concept and motion with React, Tailwind CSS and Framer Motion.',
        'Deployed a self-managed trial on Cloudflare Pages.',
      ],
    },
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Swiper', 'Cloudflare Pages'],
    links: [
      { label: { id: 'Buka prototype', en: 'Open the prototype' }, href: 'https://salvionlp.pages.dev/' },
    ],
    visual: 'motion',
  },
  {
    slug: 'open-recruitment-bem',
    name: 'Open Recruitment BEM',
    category: 'collaborative',
    featured: true,
    caseStudy: false,
    period: { id: 'BEM FIKTI Universitas Gunadarma', en: 'BEM FIKTI Universitas Gunadarma' },
    role: { id: 'Kontributor proyek penuh', en: 'Full project contributor' },
    summary: {
      id: 'Sistem rekrutmen dari ujung ke ujung: aplikasi mobile, website admin, dokumentasi teknis, dan backend.',
      en: 'An end-to-end recruitment system: mobile app, admin website, technical documentation and back end.',
    },
    contributions: {
      id: [
        'Merancang ERD, DCD, flowchart, use case, dan UI/UX aplikasi.',
        'Mengembangkan RESTful API berbasis microservices dengan Node.js.',
        'Mengintegrasikan frontend, backend, dan database untuk proses rekrutmen.',
      ],
      en: [
        'Designed the ERD, class diagram, flowcharts, use cases and UI/UX.',
        'Built microservice-based RESTful APIs with Node.js.',
        'Connected the front end, back end and database for the recruitment process.',
      ],
    },
    stack: ['Node.js', 'Flutter', 'Vue.js', 'Figma', 'REST API'],
    visual: 'flow',
  },
  {
    slug: 'maluku-utara-web-app',
    name: {
      id: 'Aplikasi web Pemerintah Provinsi Maluku Utara',
      en: 'North Maluku provincial government web app',
    },
    category: 'professional',
    featured: false,
    caseStudy: false,
    period: { id: 'Proyek front-end', en: 'Front-end project' },
    role: { id: 'Front-End Web Developer', en: 'Front-End Web Developer' },
    summary: {
      id: 'Antarmuka web pemerintahan yang responsif dengan integrasi API untuk kebutuhan operasional sistem.',
      en: 'A responsive government web interface with API integration for operational needs.',
    },
    contributions: {
      id: [
        'Menerapkan desain UI/UX menjadi halaman web responsif.',
        'Mengintegrasikan RESTful API dengan antarmuka.',
        'Menguji dan memperbaiki bug untuk menjaga stabilitas aplikasi.',
      ],
      en: [
        'Implemented the UI/UX design as responsive web pages.',
        'Integrated RESTful APIs with the interface.',
        'Tested and fixed bugs to keep the application stable.',
      ],
    },
    stack: ['PHP 8', 'CodeIgniter 3', 'Bootstrap 4', 'MySQL', 'REST API', 'Git'],
    visual: 'gov',
  },
  {
    slug: 'iff-hybrid-app',
    name: 'IFF Hybrid App',
    category: 'professional',
    featured: false,
    caseStudy: false,
    period: { id: 'Proyek front-end', en: 'Front-end project' },
    role: { id: 'Front-End Developer', en: 'Front-End Developer' },
    summary: {
      id: 'Antarmuka responsif dengan integrasi REST API.',
      en: 'A responsive interface with REST API integration.',
    },
    contributions: {
      id: ['Membangun antarmuka responsif.', 'Mengintegrasikan REST API.'],
      en: ['Built responsive interfaces.', 'Integrated REST APIs.'],
    },
    stack: ['PHP 8', 'CodeIgniter 3', 'Bootstrap 4', 'MySQL', 'Git'],
    visual: 'app',
  },
  {
    slug: 'ug-smart',
    name: { id: 'Program MBKM UG-SMART', en: 'UG-SMART MBKM programme' },
    category: 'collaborative',
    featured: false,
    caseStudy: false,
    period: { id: 'Program MBKM Universitas Gunadarma', en: 'Universitas Gunadarma MBKM programme' },
    role: {
      id: 'Analis Sistem Informasi dan Fasilitator',
      en: 'Information Systems Analyst and Facilitator',
    },
    summary: {
      id: 'Analisis, pelatihan, dan redesain UI/UX untuk implementasi aplikasi UG-SMART.',
      en: 'Analysis, training and UI/UX redesign for the UG-SMART application rollout.',
    },
    contributions: {
      id: [
        'Memberikan pelatihan dan bimbingan teknis penggunaan aplikasi.',
        'Mendukung persiapan Command Center di Kabupaten Penajam Paser Utara.',
        'Membantu analisis sistem dan redesain UI/UX aplikasi.',
      ],
      en: [
        'Trained and coached users on the application.',
        'Supported the Command Center preparation in Penajam Paser Utara Regency.',
        'Helped with system analysis and the UI/UX redesign.',
      ],
    },
    stack: ['Figma', 'UI/UX redesign', 'Training'],
    visual: 'command',
  },
  {
    slug: 'camunda-bpmn-thesis',
    name: { id: 'Skripsi Camunda BPMN', en: 'Camunda BPMN thesis' },
    category: 'personal',
    featured: false,
    caseStudy: false,
    period: { id: 'Skripsi', en: 'Undergraduate thesis' },
    role: { id: 'Riset dan implementasi', en: 'Research and implementation' },
    summary: {
      id: 'Implementasi dan pengujian proses bisnis dengan Camunda BPMN.',
      en: 'Implementing and testing business processes with Camunda BPMN.',
    },
    contributions: {
      id: [
        'Merancang dan memodelkan alur proses bisnis dengan Camunda BPMN.',
        'Menguji dan memvalidasi proses yang dibuat.',
        'Menganalisis dan mendokumentasikan hasil implementasi.',
      ],
      en: [
        'Designed and modelled business processes in Camunda BPMN.',
        'Tested and validated the processes.',
        'Analysed and documented the implementation results.',
      ],
    },
    stack: ['Camunda', 'BPMN', 'Java'],
    visual: 'process',
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
