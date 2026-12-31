export type VideoCategoryId = 'all' | 'dokumentasi' | 'speedramp' | 'profil-lomba' | 'motion'

export type VideoOrientation = 'landscape' | 'portrait'

export type VideoWork = {
  id: string
  title: string
  category: Exclude<VideoCategoryId, 'all'>
  categoryLabel: string
  relativePath: string
  thumbnail: string
  thumbnailAlt: string
  duration: string
  resolution: string
  orientation: VideoOrientation
  tools: string[]
  description: string
  year?: string
  featured?: boolean
}

export type PhotoItem = {
  id: string
  src: string
  alt: string
  caption: string
  width: number
  height: number
  objectPosition?: string
}

export const PROFILE = {
  name: 'Satria Imka',
  firstName: 'Satria',
  brandPrefix: 'satria',
  brandSuffix: '.imka',
  campus: 'Politeknik Statistika STIS',
  major: 'Komputasi Statistik',
  specialization: 'Sistem Informasi',
  location: 'Jakarta Timur, Indonesia',
  shortLocation: 'Jakarta Timur',
  email: 'satriaimka@gmail.com',
  instagramHandle: '@satria_imka',
  instagramUrl: 'https://instagram.com/satria_imka',
  videoTools: ['Premiere Pro', 'After Effects', 'CapCut'],
  dataScienceTopics: ['Statistika', 'Data Analysis', 'Machine Learning']
} as const

export function getVideoSrc(video: Pick<VideoWork, 'id' | 'relativePath'>): string {
  const baseUrl = process.env.NEXT_PUBLIC_VIDEO_BASE_URL?.trim().replace(/\/+$/, '')

  if (baseUrl) {
    return `${baseUrl}/${encodeURIComponent(`${video.id}.mp4`)}`
  }

  const encodedSegments = video.relativePath
    .split('/')
    .map(segment => encodeURIComponent(segment))
    .join('/')

  return `/api/media/${encodedSegments}`
}

export const VIDEO_CATEGORIES: { id: VideoCategoryId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'dokumentasi', label: 'Dokumentasi' },
  { id: 'speedramp', label: 'Speedramp' },
  { id: 'profil-lomba', label: 'Profil & Lomba' },
  { id: 'motion', label: 'Motion' }
]

export const VIDEOS: VideoWork[] = [
  {
    id: 'after-movie-festival-mudaberdaya',
    title: 'After Movie Festival MudaBerdaya',
    category: 'dokumentasi',
    categoryLabel: 'Dokumentasi & After Movie',
    relativePath: 'Dokumentasi-Acara/(Final 2) Video After Movie Festival MudaBerdaya.mp4',
    thumbnail: '/images/thumbnails/after-movie-festival-mudaberdaya.webp',
    thumbnailAlt: 'Cuplikan wawancara dan keseruan peserta pada After Movie Festival MudaBerdaya',
    duration: '03:24',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'Rangkuman acara Festival MudaBerdaya yang memadukan highlight panggung, interaksi peserta, dan sesi wawancara dalam alur cerita yang dinamis.',
    featured: true
  },
  {
    id: 'munas-forstat-2024',
    title: 'Dokumentasi Munas Forstat 2024',
    category: 'dokumentasi',
    categoryLabel: 'Dokumentasi & After Movie',
    relativePath: 'Dokumentasi-Acara/(REVISI) Video Munas Forstat 2024.mp4',
    thumbnail: '/images/thumbnails/munas-forstat-2024.webp',
    thumbnailAlt: 'Narasumber menyampaikan materi pada dokumentasi Munas Forstat 2024',
    duration: '02:08',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro'],
    description:
      'Liputan resmi Musyawarah Nasional Forum Mahasiswa Statistika 2024, menyorot suasana forum diskusi dan momen kebersamaan delegasi.',
    year: '2024',
    featured: true
  },
  {
    id: 'after-movie-semnas-2024',
    title: 'After Movie Semnas 2024',
    category: 'dokumentasi',
    categoryLabel: 'Dokumentasi & After Movie',
    relativePath: 'Dokumentasi-Acara/After Movie Semnas 2024 (revisi).mp4',
    thumbnail: '/images/thumbnails/after-movie-semnas-2024.webp',
    thumbnailAlt: 'Suasana auditorium penuh peserta pada After Movie Semnas 2024',
    duration: '01:54',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'After movie Seminar Nasional 2024 dengan potongan tempo rapi dari sesi pemaparan auditorium hingga antusiasme peserta.',
    year: '2024',
    featured: true
  },
  {
    id: 'after-movie-ikmm-bgst',
    title: 'After Movie IKMM by BGST',
    category: 'dokumentasi',
    categoryLabel: 'Dokumentasi & After Movie',
    relativePath: 'video after movie IKMM by BGST.mp4',
    thumbnail: '/images/thumbnails/after-movie-ikmm-bgst.webp',
    thumbnailAlt: 'Potongan adegan energik pada After Movie IKMM by BGST',
    duration: '00:50',
    resolution: '1920 × 1080',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'CapCut'],
    description:
      'Edit singkat bertempo cepat berdurasi 50 detik untuk merangkum energi kegiatan IKMM dalam format Full HD.'
  },
  {
    id: 'teaser-liliefors-speedramp',
    title: 'Teaser Lilliefors Speedramp',
    category: 'speedramp',
    categoryLabel: 'Speedramp & Reel',
    relativePath: 'Speedramp/Video teaser liliefors speed ramp.mp4',
    thumbnail: '/images/thumbnails/teaser-liliefors-speedramp.webp',
    thumbnailAlt: 'Transisi cepat pada Video Teaser Lilliefors Speedramp',
    duration: '00:36',
    resolution: '1920 × 1080',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'Video teaser acara dengan permainan time remapping, transisi speedramp presisi, dan sinkronisasi beat musik.',
    featured: true
  },
  {
    id: 'vespa-remake-speedramp',
    title: 'Vespa Remake Speedramp',
    category: 'speedramp',
    categoryLabel: 'Speedramp & Reel',
    relativePath: 'Speedramp/Video Vespa Remake.mp4',
    thumbnail: '/images/thumbnails/vespa-remake-speedramp.webp',
    thumbnailAlt: 'Motor Vespa biru tua dalam video vertikal Vespa Remake Speedramp',
    duration: '00:16',
    resolution: '1080 × 1920',
    orientation: 'portrait',
    tools: ['CapCut', 'Premiere Pro'],
    description:
      'Eksplorasi speedramp vertikal 9:16 untuk konten short-form otomotif dengan pergerakan kamera dinamis mengelilingi Vespa.',
    featured: true
  },
  {
    id: 'speedramp-showcase-reel',
    title: 'Speedramp Showcase Reel',
    category: 'speedramp',
    categoryLabel: 'Speedramp & Reel',
    relativePath: 'Speedramp/video speed ramp compress.mp4',
    thumbnail: '/images/thumbnails/speedramp-showcase-reel.webp',
    thumbnailAlt: 'Detail bodi kendaraan pada Speedramp Showcase Reel vertikal',
    duration: '00:12',
    resolution: '1080 × 1920',
    orientation: 'portrait',
    tools: ['CapCut', 'After Effects'],
    description:
      'Reel vertikal 12 detik yang berfokus pada kurva akselerasi dan transisi halus antar detail close-up.'
  },
  {
    id: 'vespa-cut-01',
    title: 'Vespa Cut 01',
    category: 'speedramp',
    categoryLabel: 'Speedramp & Reel',
    relativePath: 'vespa 1.mp4',
    thumbnail: '/images/thumbnails/vespa-cut-01.webp',
    thumbnailAlt: 'Bidik close-up velg dan bodi Vespa pada Vespa Cut 01',
    duration: '00:11',
    resolution: '607 × 1080',
    orientation: 'portrait',
    tools: ['CapCut'],
    description:
      'Potongan visual pendek berformat vertikal dengan fokus pada ritme gerakan dan detail roda serta lekuk bodi Vespa.'
  },
  {
    id: 'profile-putra-ikmm',
    title: 'Video Profile Putra IKMM',
    category: 'profil-lomba',
    categoryLabel: 'Profil & Lomba',
    relativePath: 'Video profile Putra IKMM (with subs).mp4',
    thumbnail: '/images/thumbnails/profile-putra-ikmm.webp',
    thumbnailAlt: 'Visual ruang budaya pada Video Profile Putra IKMM lengkap dengan subtitle',
    duration: '01:00',
    resolution: '1920 × 1080',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'Video profil berdurasi satu menit dalam resolusi Full HD lengkap dengan subtitle terstruktur dan grading warna hangat.',
    featured: true
  },
  {
    id: 'pengenalan-media-kampus-2025',
    title: 'Pengenalan Media Kampus 2025',
    category: 'profil-lomba',
    categoryLabel: 'Profil & Lomba',
    relativePath: 'Video Pengenalan Media Kampus 2025.mp4',
    thumbnail: '/images/thumbnails/pengenalan-media-kampus-2025.webp',
    thumbnailAlt: 'Dua pemandu acara saat sesi pengenalan Media Kampus 2025',
    duration: '02:54',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'Video pengenalan organisasi Media Kampus 2025 dengan susunan segmen host, b-roll kegiatan, dan grafis informasi.',
    year: '2025'
  },
  {
    id: 'video-lomba-fkh-wm',
    title: 'Video Lomba FKH WM',
    category: 'profil-lomba',
    categoryLabel: 'Profil & Lomba',
    relativePath: 'Video Lomba FKH WM.mp4',
    thumbnail: '/images/thumbnails/video-lomba-fkh-wm.webp',
    thumbnailAlt: 'Cuplikan dokumentasi lapangan pada Video Lomba FKH WM',
    duration: '02:48',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro'],
    description:
      'Karya video untuk kompetisi FKH WM yang menyusun rekaman lapangan menjadi narasi edukatif berdurasi hampir tiga menit.'
  },
  {
    id: 'karya-video-lomba',
    title: 'Karya Video Lomba',
    category: 'profil-lomba',
    categoryLabel: 'Profil & Lomba',
    relativePath: 'edit video lomba.mp4',
    thumbnail: '/images/thumbnails/karya-video-lomba.webp',
    thumbnailAlt: 'Potongan adegan riset visual pada Karya Video Lomba',
    duration: '04:59',
    resolution: '1280 × 720',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'After Effects'],
    description:
      'Editing video panjang berdurasi 5 menit untuk kebutuhan lomba dengan struktur penjelasan visual dan pacing yang terukur.'
  },
  {
    id: 'motion-instagram',
    title: 'Motion Graphics Instagram',
    category: 'motion',
    categoryLabel: 'Motion & Visual',
    relativePath: 'motion_instagram.mp4',
    thumbnail: '/images/thumbnails/motion-instagram.webp',
    thumbnailAlt: 'Animasi antarmuka feed Instagram pada karya Motion Graphics Instagram',
    duration: '00:20',
    resolution: '1920 × 1080',
    orientation: 'landscape',
    tools: ['After Effects'],
    description:
      'Eksperimen motion graphics 2.5D bergaya tampilan feed Instagram dengan animasi keyframe dan komposisi berlapis.',
    featured: true
  },
  {
    id: 'lighthouse-visual-edit',
    title: 'Lighthouse Visual Edit',
    category: 'motion',
    categoryLabel: 'Motion & Visual',
    relativePath: 'lighthouse.mp4',
    thumbnail: '/images/thumbnails/lighthouse-visual-edit.webp',
    thumbnailAlt: 'Suasana kafe Light House Kitchen pada Lighthouse Visual Edit',
    duration: '00:13',
    resolution: '1920 × 1080',
    orientation: 'landscape',
    tools: ['Premiere Pro', 'CapCut'],
    description:
      'Cuplikan visual pendek bernuansa kafe yang menonjolkan komposisi ruang, warna natural, dan pergantian shot yang lembut.',
    featured: true
  }
]

export const PHOTOS: Record<string, PhotoItem> = {
  seasideFront: {
    id: 'seasideFront',
    src: '/images/photos/satria-seaside-front.webp',
    alt: 'Satria Imka tersenyum memakai kemeja linen biru dan kaus putih di tepi laut',
    caption: 'Tepi Laut · Biru & Putih',
    width: 787,
    height: 1400,
    objectPosition: '50% 72%'
  },
  seasideProfile: {
    id: 'seasideProfile',
    src: '/images/photos/satria-seaside-profile.webp',
    alt: 'Potret samping Satria Imka memakai kemeja biru di dekat perairan terbuka',
    caption: 'Sore di Tepi Air',
    width: 787,
    height: 1400,
    objectPosition: '50% 68%'
  },
  cafePortrait: {
    id: 'cafePortrait',
    src: '/images/photos/satria-cafe-portrait.webp',
    alt: 'Satria Imka duduk santai berkemeja biru di area kafe bernuansa kayu',
    caption: 'Sesi Santai',
    width: 787,
    height: 1400,
    objectPosition: '50% 34%'
  },
  nonCafe: {
    id: 'nonCafe',
    src: '/images/photos/satria-non-cafe.webp',
    alt: 'Satria Imka memakai topi dan kemeja biru di depan fasad putih NØN',
    caption: 'NØN Space',
    width: 1050,
    height: 1400,
    objectPosition: '50% 30%'
  },
  bromoSunrise: {
    id: 'bromoSunrise',
    src: '/images/photos/satria-bromo-sunrise.webp',
    alt: 'Satria Imka tersenyum dengan latar belakang Gunung Bromo saat matahari terbit',
    caption: 'Sunrise Gunung Bromo',
    width: 933,
    height: 1400,
    objectPosition: '50% 25%'
  },
  bromoSandsea: {
    id: 'bromoSandsea',
    src: '/images/photos/satria-bromo-sandsea.webp',
    alt: 'Satria Imka berdiri di hamparan pasir Gunung Bromo di bawah langit biru',
    caption: 'Lautan Pasir Bromo',
    width: 933,
    height: 1400,
    objectPosition: '50% 22%'
  },
  petakEnam: {
    id: 'petakEnam',
    src: '/images/photos/satria-petak-enam.webp',
    alt: 'Satria Imka berkunjung ke kawasan Petak Enam di Glodok, Jakarta',
    caption: 'Petak Enam · Jakarta',
    width: 1050,
    height: 1400,
    objectPosition: '50% 25%'
  },
  heritageGate: {
    id: 'heritageGate',
    src: '/images/photos/satria-heritage-gate.webp',
    alt: 'Satria Imka berfoto di depan gerbang bata merah bergaya arsitektur tradisional',
    caption: 'Arsitektur Bata Merah',
    width: 1050,
    height: 1400,
    objectPosition: '50% 28%'
  }
}

export const DATA_SCIENCE_PILLARS = [
  {
    step: '01',
    title: 'Statistika',
    status: 'Sedang dipelajari',
    summary:
      'Fondasi inferensi statistik, probabilitas, uji hipotesis, dan pemodelan matematis yang saya bangun selama perkuliahan Komputasi Statistik di Politeknik Statistika STIS.',
    focusPoints: ['Statistika Deskriptif & Inferensia', 'Probabilitas & Distribusi', 'Uji Hipotesis & Regresi']
  },
  {
    step: '02',
    title: 'Data Analysis',
    status: 'Sedang dipelajari',
    summary:
      'Latihan membersihkan data mentah, eksplorasi pola (Exploratory Data Analysis), dan menyusun temuan kuantitatif agar mudah dibaca pengambil keputusan.',
    focusPoints: ['Data Cleaning & Wrangling', 'Exploratory Data Analysis', 'Visualisasi & Insight']
  },
  {
    step: '03',
    title: 'Machine Learning',
    status: 'Tahap eksplorasi',
    summary:
      'Mempelajari cara kerja model prediktif supervised dan unsupervised, evaluasi performa model, serta integrasinya ke kebutuhan Sistem Informasi.',
    focusPoints: ['Supervised & Unsupervised Basics', 'Feature Engineering', 'Model Evaluation']
  }
] as const

export const DATA_SCIENCE_UPCOMING = [
  {
    id: 'ds-slot-1',
    slot: 'Proyek 01',
    title: 'Exploratory Data Analysis & Visual Storytelling',
    status: 'Coming soon',
    note: 'Sedang disiapkan sebagai studi kasus pertama yang menggabungkan analisis data publik dengan penyajian visual yang rapi.'
  },
  {
    id: 'ds-slot-2',
    slot: 'Proyek 02',
    title: 'Eksperimen Pemodelan Machine Learning',
    status: 'Coming soon',
    note: 'Slot publikasi untuk notebook prediksi dan dokumentasi evaluasi model ketika eksperimen selesai diverifikasi.'
  }
] as const
