import { useEffect, useState, useSyncExternalStore } from 'react'
import type { RefObject } from 'react'
import { clsx, type ClassValue } from 'clsx'

import { cn } from '@/lib/utils'
import { PHOTOS, PROFILE, VIDEOS } from '@/lib/portfolio-data'

const BUTTON_RESET =
  'h-auto shrink items-stretch justify-start gap-0 rounded-none border-0 bg-transparent p-0 text-base font-normal tracking-normal whitespace-normal text-inherit transition-none focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-solid active:not-aria-[haspopup]:translate-y-0 disabled:opacity-100'

export const buttonClass = (...classes: ClassValue[]) => {
  const raw = clsx(classes)
  const leading = raw.match(/(?:^|\s)(leading-[^\s]+)/)?.[1] ?? 'leading-[1.5]'

  return cn(BUTTON_RESET, raw, leading)
}

export const CONTACT_HREF = '#contact-modal'

export const useReducedMotion = () =>
  useSyncExternalStore(
    onChange => {
      const list = window.matchMedia('(prefers-reduced-motion: reduce)')
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  )

export type ViewId = 'home' | 'work' | 'data' | 'about'

export type CardTone = 'navy' | 'surface' | 'paper' | 'blue' | 'sky'

export type DetailsType = {
  eyebrow: string
  title: string
  summary: string
  facts: { label: string; value: string }[]
  points?: string[]
  videoId?: string
  gallery?: { image: string; alt: string }[]
  image?: { src: string; alt: string }
  link?: { label: string; href: string }
  links?: { label: string; handle: string; href: string }[]
}

export type PieceType =
  | {
      id: string
      kind: 'image'
      image: string
      alt: string
      title: string
      meta: string
      objectPosition?: string
      script?: string
      badge?: string
      videoId?: string
      details?: DetailsType
    }
  | {
      id: string
      kind: 'card'
      tone: CardTone
      kicker?: string
      big?: string
      title?: string
      lines?: string[]
      details?: DetailsType
      isScript?: boolean
      isTyped?: boolean
      action?: 'all-work' | 'email'
    }
  | {
      id: string
      kind: 'gallery'
      title: string
      slides: { image: string; alt: string; caption: string; objectPosition?: string }[]
    }
  | { id: string; kind: 'words'; words: string[] }
  | { id: string; kind: 'mark' }

export const BOARD_HINTS = {
  drag: 'Geser tile untuk mengatur ulang grid. Klik tile bertanda ↗ untuk melihat detail.',
  tap: 'Ketuk tile bertanda ↗ untuk detail, atau geser untuk menukar posisi.'
}

export const CONTACT_SCHEDULE = {
  title: 'Diskusi Proyek atau Kolaborasi',
  intro:
    'Ceritakan kebutuhan video editing, after movie acara, speedramp, atau ide kolaborasi Data Science yang sedang kamu rencanakan. Waktu operasional mengikuti WIB (Jakarta).',
  duration: '30 menit',
  place: 'Google Meet / WhatsApp Call',
  timeZone: 'Asia/Jakarta',
  timeZoneLabel: 'Waktu Indonesia Barat (Jakarta)',
  daysAhead: 28,
  slots: ['10:00', '13:30', '16:00', '19:30', '20:30'],
  topics: ['After Movie / Dokumentasi', 'Speedramp & Short Reel', 'Motion Graphics', 'Kolaborasi Data Science', 'Lainnya']
}

const byVideoId = (id: string) => VIDEOS.find(video => video.id === id)!

const makeVideoPiece = (pieceId: string, videoId: string, badge: string): PieceType => {
  const video = byVideoId(videoId)

  return {
    id: pieceId,
    kind: 'image',
    image: video.thumbnail,
    alt: video.thumbnailAlt,
    title: video.title,
    meta: `${video.duration} · ${video.resolution}`,
    badge,
    videoId: video.id,
    details: {
      eyebrow: `${video.categoryLabel} · ${video.duration}`,
      title: video.title,
      summary: video.description,
      videoId: video.id,
      facts: [
        { label: 'Kategori', value: video.categoryLabel },
        { label: 'Durasi', value: video.duration },
        { label: 'Resolusi', value: video.resolution },
        { label: 'Format', value: video.orientation === 'portrait' ? 'Vertikal 9:16' : 'Lanskap 16:9' }
      ],
      points: video.tools,
      link: { label: 'Diskusi Proyek', href: CONTACT_HREF }
    }
  }
}

export const PIECES: Record<string, PieceType> = {
  hello: {
    id: 'hello',
    kind: 'image',
    image: PHOTOS.seasideFront.src,
    alt: PHOTOS.seasideFront.alt,
    objectPosition: PHOTOS.seasideFront.objectPosition,
    title: PROFILE.name,
    meta: 'Video Editor & STIS Student',
    script: "I'm Satria"
  },
  portrait: {
    id: 'portrait',
    kind: 'image',
    image: PHOTOS.seasideProfile.src,
    alt: PHOTOS.seasideProfile.alt,
    objectPosition: PHOTOS.seasideProfile.objectPosition,
    title: PROFILE.name,
    meta: 'Jakarta Timur · STIS',
    script: 'Off duty'
  },
  'visual-data': {
    id: 'visual-data',
    kind: 'card',
    tone: 'blue',
    kicker: 'Dua fokus',
    title: 'Visual & Data',
    isScript: true,
    lines: ['Premiere · After Effects', 'CapCut · Data Science']
  },
  role: {
    id: 'role',
    kind: 'card',
    tone: 'navy',
    kicker: 'Peran utama',
    title: 'Video Editor',
    lines: ['After Movie · Speedramp', 'Profil · Motion Graphics'],
    details: {
      eyebrow: 'Video Editing',
      title: 'Editing berpola ritme dan cerita',
      summary:
        'Saya mengerjakan penyuntingan video acara kampus, after movie, speedramp dinamis, hingga motion graphics menggunakan Premiere Pro, After Effects, dan CapCut.',
      facts: [
        { label: 'Karya tersimpan', value: `${VIDEOS.length} video` },
        { label: 'Software utama', value: 'Premiere Pro & After Effects' },
        { label: 'Short-form tool', value: 'CapCut' },
        { label: 'Domisili', value: PROFILE.shortLocation }
      ],
      points: ['After Movie & Dokumentasi', 'Speedramp & Time Remapping', 'Motion Graphics', 'Subtitle & Color Grading'],
      link: { label: 'Diskusi Proyek', href: CONTACT_HREF }
    }
  },
  'ds-track': {
    id: 'ds-track',
    kind: 'card',
    tone: 'sky',
    kicker: 'Data Science',
    title: 'Building Track',
    lines: ['Statistika · Analysis', 'ML (Coming soon)'],
    details: {
      eyebrow: 'Data Science · In Progress',
      title: 'Perjalanan Data Science di STIS',
      summary:
        'Saat ini saya belum mempublikasikan studi kasus Data Science. Saya sedang memperkuat fondasi Statistika, Data Analysis, dan Machine Learning di Politeknik Statistika STIS sebelum merilis proyek pertama di sini.',
      facts: [
        { label: 'Kampus', value: PROFILE.campus },
        { label: 'Jurusan', value: PROFILE.major },
        { label: 'Peminatan', value: PROFILE.specialization },
        { label: 'Status proyek', value: 'Coming soon' }
      ],
      points: ['Statistika', 'Data Analysis', 'Machine Learning'],
      link: { label: 'Diskusi Proyek', href: CONTACT_HREF }
    }
  },
  'all-work': {
    id: 'all-work',
    kind: 'card',
    tone: 'paper',
    kicker: 'Arsip lengkap',
    title: '14 karya video',
    isScript: true,
    lines: ['4 kategori kurasi', 'Buka daftar video'],
    action: 'all-work'
  },
  mark: {
    id: 'mark',
    kind: 'mark'
  },
  'craft-words': {
    id: 'craft-words',
    kind: 'words',
    words: ['CUT', 'EDIT', 'DATA']
  },
  'vid-festival': makeVideoPiece('vid-festival', 'after-movie-festival-mudaberdaya', 'After Movie'),
  'vid-vespa': makeVideoPiece('vid-vespa', 'vespa-remake-speedramp', 'Speedramp'),
  'vid-semnas': makeVideoPiece('vid-semnas', 'after-movie-semnas-2024', 'Dokumentasi'),
  'vid-motion': makeVideoPiece('vid-motion', 'motion-instagram', 'Motion'),
  'vid-profile': makeVideoPiece('vid-profile', 'profile-putra-ikmm', 'Profil'),
  'vid-liliefors': makeVideoPiece('vid-liliefors', 'teaser-liliefors-speedramp', 'Speedramp'),
  'vid-lighthouse': makeVideoPiece('vid-lighthouse', 'lighthouse-visual-edit', 'Visual Edit'),
  'vid-munas': makeVideoPiece('vid-munas', 'munas-forstat-2024', 'Dokumentasi'),

  'work-intro': {
    id: 'work-intro',
    kind: 'card',
    tone: 'blue',
    kicker: 'Kurasi video',
    title: 'potongan terbaik',
    isScript: true,
    isTyped: true,
    lines: ['dari after movie acara', 'sampai speedramp vertikal']
  },
  'work-count': {
    id: 'work-count',
    kind: 'card',
    tone: 'navy',
    kicker: 'Arsip lokal',
    big: String(VIDEOS.length),
    title: 'video siap putar',
    lines: ['Dokumentasi · Speedramp', 'Profil · Motion']
  },
  'data-intro': {
    id: 'data-intro',
    kind: 'card',
    tone: 'blue',
    kicker: 'Data Science',
    title: 'fondasi & riset',
    isScript: true,
    isTyped: true,
    lines: ['jujur dari nol,', 'dibangun bertahap']
  },
  'ds-statistika': {
    id: 'ds-statistika',
    kind: 'card',
    tone: 'paper',
    big: '01',
    title: 'Statistika',
    lines: ['Probabilitas', 'Inferensia & Uji Hipotesis'],
    details: {
      eyebrow: 'Pilar 01 · Sedang dipelajari',
      title: 'Statistika',
      summary:
        'Mempelajari prinsip probabilitas, distribusi, regresi, dan pengujian statistik sebagai fondasi utama membaca data secara objektif.',
      facts: [
        { label: 'Institusi', value: PROFILE.campus },
        { label: 'Program', value: PROFILE.major },
        { label: 'Status', value: 'Aktif dipelajari' }
      ],
      points: ['Probabilitas', 'Inferensia', 'Pemodelan Statistik']
    }
  },
  'ds-analysis': {
    id: 'ds-analysis',
    kind: 'card',
    tone: 'surface',
    big: '02',
    title: 'Data Analysis',
    lines: ['Data Cleaning', 'EDA & Visualisasi'],
    details: {
      eyebrow: 'Pilar 02 · Sedang dipelajari',
      title: 'Data Analysis',
      summary:
        'Latihan mengolah dataset mentah, mencari pola bermakna melalui Exploratory Data Analysis, dan menyajikan insight visual yang ringkas.',
      facts: [
        { label: 'Fokus', value: 'EDA & Storytelling' },
        { label: 'Kaitan', value: 'Sistem Informasi' },
        { label: 'Portofolio', value: 'Coming soon' }
      ],
      points: ['Data Wrangling', 'Exploratory Data Analysis', 'Visualisasi']
    }
  },
  'ds-ml': {
    id: 'ds-ml',
    kind: 'card',
    tone: 'sky',
    big: '03',
    title: 'Machine Learning',
    lines: ['Model Prediktif', 'Evaluasi & Eksperimen'],
    details: {
      eyebrow: 'Pilar 03 · Tahap eksplorasi',
      title: 'Machine Learning',
      summary:
        'Mengenal algoritma supervised dan unsupervised learning, validasi model, serta integrasi pipeline ke aplikasi berbasis data.',
      facts: [
        { label: 'Tahap', value: 'Eksplorasi konsep & praktik' },
        { label: 'Target', value: 'Studi kasus pertama' },
        { label: 'Portofolio', value: 'Coming soon' }
      ],
      points: ['Supervised Learning', 'Feature Engineering', 'Evaluasi Model']
    }
  },
  'ds-campus': {
    id: 'ds-campus',
    kind: 'card',
    tone: 'navy',
    kicker: 'Akademik',
    title: 'Politeknik Statistika STIS',
    lines: ['Komputasi Statistik', 'Peminatan Sistem Informasi']
  },
  'ds-honest': {
    id: 'ds-honest',
    kind: 'card',
    tone: 'paper',
    kicker: 'Transparansi',
    title: 'Belum ada proyek DS yang dipublikasikan',
    lines: ['Halaman ini akan diperbarui', 'begitu proyek perdana siap']
  },

  'about-intro': {
    id: 'about-intro',
    kind: 'card',
    tone: 'blue',
    kicker: 'Di balik layar',
    title: 'kampus, kamera, kode',
    isScript: true,
    isTyped: true,
    lines: ['Jakarta Timur', 'Politeknik Statistika STIS']
  },
  'about-tools': {
    id: 'about-tools',
    kind: 'card',
    tone: 'navy',
    kicker: 'Software harian',
    title: 'Premiere Pro, After Effects, CapCut',
    lines: ['Timeline & Color', 'Motion & Short-form']
  },
  'about-loc': {
    id: 'about-loc',
    kind: 'card',
    tone: 'sky',
    kicker: 'Domisili',
    title: 'Jakarta Timur',
    lines: ['Tersedia proyek remote', 'dan liputan sekitar Jabodetabek']
  },
  'about-bromo': {
    id: 'about-bromo',
    kind: 'image',
    image: PHOTOS.bromoSunrise.src,
    alt: PHOTOS.bromoSunrise.alt,
    objectPosition: PHOTOS.bromoSunrise.objectPosition,
    title: 'Gunung Bromo',
    meta: 'Catatan perjalanan',
    badge: 'Galeri'
  },
  'about-cafe': {
    id: 'about-cafe',
    kind: 'image',
    image: PHOTOS.cafePortrait.src,
    alt: PHOTOS.cafePortrait.alt,
    objectPosition: PHOTOS.cafePortrait.objectPosition,
    title: 'Sesi Santai',
    meta: 'Di luar timeline editing'
  },
  travel: {
    id: 'travel',
    kind: 'gallery',
    title: 'Galeri Foto',
    slides: [
      {
        image: PHOTOS.bromoSandsea.src,
        alt: PHOTOS.bromoSandsea.alt,
        caption: 'Lautan Pasir Bromo',
        objectPosition: PHOTOS.bromoSandsea.objectPosition
      },
      {
        image: PHOTOS.petakEnam.src,
        alt: PHOTOS.petakEnam.alt,
        caption: 'Petak Enam, Jakarta',
        objectPosition: PHOTOS.petakEnam.objectPosition
      },
      {
        image: PHOTOS.nonCafe.src,
        alt: PHOTOS.nonCafe.alt,
        caption: 'NØN Space',
        objectPosition: PHOTOS.nonCafe.objectPosition
      },
      {
        image: PHOTOS.heritageGate.src,
        alt: PHOTOS.heritageGate.alt,
        caption: 'Gerbang Bata Merah',
        objectPosition: PHOTOS.heritageGate.objectPosition
      }
    ]
  },

  social: {
    id: 'social',
    kind: 'card',
    tone: 'surface',
    kicker: 'Instagram',
    title: PROFILE.instagramHandle,
    lines: ['Karya visual &', 'update singkat'],
    details: {
      eyebrow: 'Media Sosial',
      title: 'Terhubung dengan Satria',
      image: { src: PHOTOS.nonCafe.src, alt: PHOTOS.nonCafe.alt },
      summary:
        'Saluran resmi yang aktif saya gunakan untuk berbagi karya visual singkat dan komunikasi proyek.',
      facts: [
        { label: 'Instagram', value: PROFILE.instagramHandle },
        { label: 'Email', value: PROFILE.email }
      ],
      links: [
        { label: 'Instagram', handle: PROFILE.instagramHandle, href: PROFILE.instagramUrl },
        { label: 'Email Langsung', handle: PROFILE.email, href: `mailto:${PROFILE.email}` }
      ]
    }
  },
  email: {
    id: 'email',
    kind: 'card',
    tone: 'paper',
    kicker: 'Say hello',
    title: PROFILE.email.replace('@', '@\u200b'),
    lines: ['Klik untuk menyalin email'],
    action: 'email'
  }
}

export const ALL_WORK_VIDEO_IDS = VIDEOS.map(video => video.id)

export const VIEW_LAYOUTS: Record<ViewId, { isStory?: boolean; layout: Record<string, number> }> = {
  home: {
    isStory: true,
    layout: {
      hello: 5,
      'visual-data': 6,
      role: 7,
      'ds-track': 12,
      'all-work': 10,
      'vid-festival': 8,
      'vid-vespa': 1,
      'vid-semnas': 13,
      'vid-motion': 15,
      social: 3,
      email: 17
    }
  },
  work: {
    layout: {
      'vid-festival': 5,
      'work-intro': 6,
      'work-count': 7,
      'vid-vespa': 8,
      'vid-profile': 10,
      'vid-liliefors': 12,
      'craft-words': 1,
      'vid-lighthouse': 13,
      'all-work': 15,
      social: 3,
      email: 17
    }
  },
  data: {
    layout: {
      'data-intro': 5,
      'ds-statistika': 6,
      'ds-campus': 7,
      'ds-analysis': 10,
      'ds-ml': 12,
      'ds-honest': 8,
      mark: 1,
      hello: 13,
      'visual-data': 15,
      social: 3,
      email: 17
    }
  },
  about: {
    layout: {
      portrait: 5,
      'about-intro': 6,
      'about-tools': 7,
      'about-bromo': 8,
      'about-loc': 10,
      'ds-campus': 12,
      'about-cafe': 1,
      mark: 13,
      travel: 15,
      social: 3,
      email: 17
    }
  }
}

export type ViewCopyType = {
  label: string
  sectionHref: string
  titleLines: string[]
  sparkleLine?: number
  sparkleChar?: string
  subtext: string
  primary: { label: string; href: string; action?: 'all-work' }
  secondary: { label: string; href: string }
}

export const VIEW_ORDER: ViewId[] = ['home', 'work', 'data', 'about']

export const MOTION = {
  settle: { type: 'spring', stiffness: 520, damping: 42 } as const,
  flood: 0.75,
  rippleStart: 0.05,
  storyStart: 0.08,
  storyPause: 0.24,
  storyStep: 0.16,
  dragThreshold: 6
}

export type SlotMap = ReadonlyArray<readonly [number, number]>

const DESKTOP: SlotMap = [
  [5, 1],
  [6, 1],
  [7, 1],
  [8, 1],
  [5, 2],
  [6, 2],
  [7, 2],
  [8, 2],
  [4, 3],
  [5, 3],
  [6, 3],
  [7, 3],
  [8, 3],
  [3, 4],
  [4, 4],
  [5, 4],
  [6, 4],
  [7, 4]
]

const COMPACT: SlotMap = [
  [5, 1],
  [7, 1],
  [6, 2],
  [3, 4],
  [4, 3],
  [4, 1],
  [6, 1],
  [4, 2],
  [5, 2],
  [7, 3],
  [5, 3],
  [1, 4],
  [7, 2],
  [6, 3],
  [2, 4],
  [4, 4],
  [5, 4],
  [6, 4]
]

const TABLET: SlotMap = [
  [2, 1],
  [4, 1],
  [1, 2],
  [3, 4],
  [3, 2],
  [1, 1],
  [3, 1],
  [2, 2],
  [4, 2],
  [2, 3],
  [3, 3],
  [4, 3],
  [1, 3],
  [2, 4],
  [1, 4],
  [1, 5],
  [2, 5],
  [4, 5]
]

const MOBILE: SlotMap = [
  [2, 1],
  [2, 2],
  [1, 2],
  [2, 5],
  [3, 3],
  [1, 1],
  [3, 1],
  [3, 2],
  [1, 3],
  [2, 4],
  [1, 4],
  [1, 5],
  [2, 3],
  [3, 4],
  [2, 6],
  [3, 5],
  [3, 6],
  [1, 6]
]

export const GRIDS = {
  desktop: { cols: 8, rows: 4 },
  compact: { cols: 7, rows: 4 },
  tablet: { cols: 4, rows: 5 },
  mobile: { cols: 3, rows: 6 }
}

export const SLOTS = { desktop: DESKTOP, compact: COMPACT, tablet: TABLET, mobile: MOBILE }
export const SLOT_COUNT = DESKTOP.length

export const getSlotMap = (): SlotMap => {
  if (window.matchMedia('(min-width: 1280px)').matches) return DESKTOP
  if (window.matchMedia('(min-width: 1024px)').matches) return COMPACT
  return window.matchMedia('(min-width: 640px)').matches ? TABLET : MOBILE
}

export const findSlot = (map: SlotMap, col: number, row: number) => {
  for (let index = 0; index < map.length; index++) {
    if (map[index][0] === col && map[index][1] === row) return index
  }
  return -1
}

export const slotPlace = (slot: number) => ({
  '--satria-c': DESKTOP[slot][0],
  '--satria-r': DESKTOP[slot][1],
  '--satria-lc': COMPACT[slot][0],
  '--satria-lr': COMPACT[slot][1],
  '--satria-tc': TABLET[slot][0],
  '--satria-tr': TABLET[slot][1],
  '--satria-mc': MOBILE[slot][0],
  '--satria-mr': MOBILE[slot][1]
})

export const CELL_CLASS =
  'col-start-(--satria-mc) row-start-(--satria-mr) sm:col-start-(--satria-tc) sm:row-start-(--satria-tr) lg:col-start-(--satria-lc) lg:row-start-(--satria-lr) xl:col-start-(--satria-c) xl:row-start-(--satria-r)'

export const FLOW_EASE = [0.45, 0, 0.15, 1] as const

const wave = (level: number, phase: number) => {
  const points = Array.from({ length: 11 }, (_, index) => {
    const y = level + 7 * Math.sin(phase + index * 0.85)
    return `${index * 10}% ${y.toFixed(2)}%`
  })
  return `polygon(${points.join(', ')}, 100% 130%, 0% 130%)`
}

export const FLOOD = [wave(118, 0), wave(70, 1.4), wave(30, 2.8), wave(-20, 4.2)]
export const FLOOD_TIMES = [0, 0.35, 0.7, 1]
export const DRAIN = [wave(-20, 4.2), wave(40, 5.6), wave(118, 7)]
export const DRAIN_TIMES = [0, 0.5, 1]

export const floodIn = (delay: number, isReducedMotion: boolean | null, duration: number = MOTION.flood) =>
  isReducedMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3, delay } }
    : {
        initial: { clipPath: FLOOD[0] },
        animate: { clipPath: FLOOD, transitionEnd: { clipPath: 'none' } },
        transition: { duration, delay, ease: FLOW_EASE, times: FLOOD_TIMES }
      }

export const drainOut = (isReducedMotion: boolean | null, duration = 0.35) =>
  isReducedMotion
    ? { opacity: 0, transition: { duration: 0.18 } }
    : { clipPath: DRAIN, transition: { duration, ease: FLOW_EASE, times: DRAIN_TIMES } }

const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

export const useActive = (ref: RefObject<Element | null>, margin = '0px'): boolean => {
  const [isOnScreen, setIsOnScreen] = useState(false)
  const isTabVisible = useSyncExternalStore(
    subscribeToVisibility,
    () => !document.hidden,
    () => true
  )

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { rootMargin: margin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin])

  return isOnScreen && isTabVisible
}
