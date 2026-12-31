'use client'

import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PROFILE, type VideoWork } from '@/lib/portfolio-data'

import {
  buttonClass,
  drainOut,
  floodIn,
  useActive,
  useReducedMotion,
  type ViewCopyType,
  type ViewId
} from '@/components/blocks/hero-section-74/data'
import Board from '@/components/blocks/hero-section-74/board'
import Header, { type NavigationType } from '@/components/blocks/hero-section-74/header'

const DetailModal = lazy(() => import('@/components/blocks/hero-section-74/detail-modal'))

// Signature hero-section-74 3D coin-flip letter mark
const Sparkle = ({ className }: { className: string }) => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className={className}>
    <path d='M12 0C12.7 6.4 17.6 11.3 24 12C17.6 12.7 12.7 17.6 12 24C11.3 17.6 6.4 12.7 0 12C6.4 11.3 11.3 6.4 12 0Z' />
  </svg>
)

const SparkleWord = ({ word, letterChar, isPaused }: { word: string; letterChar?: string; isPaused: boolean }) => {
  const wordRef = useRef<HTMLSpanElement>(null)
  const isActive = useActive(wordRef)
  const target = letterChar ?? 'A'
  const sparkleAt = word.indexOf(target)

  if (sparkleAt < 0) return <>{word}</>

  return (
    <span ref={wordRef} data-active={isActive && !isPaused} className='inline-block'>
      <span className='sr-only'>{word}</span>
      {Array.from(word).map((letter, index) =>
        index === sparkleAt ? (
          <span key={index} aria-hidden='true' className='satria-coin-stage relative inline-block'>
            <span className='satria-coin relative inline-block'>
              <span className='satria-coin-face inline-block'>{letter}</span>
              <Sparkle className='satria-coin-face satria-spark text-primary' />
            </span>
            <Sparkle className='satria-spark-mini text-primary' />
          </span>
        ) : (
          <span key={index} aria-hidden='true'>
            {letter}
          </span>
        )
      )}
    </span>
  )
}

export type HeroDataType = {
  status: string
  meta: string
  views: Record<ViewId, ViewCopyType>
}

export const HERO_NAV_DATA: NavigationType = {
  brand: { name: PROFILE.brandPrefix, suffix: PROFILE.brandSuffix },
  action: { label: 'Diskusi Proyek' }
}

export const HERO_DATA: HeroDataType = {
  status: 'Open for Projects',
  meta: `${PROFILE.campus} · ${PROFILE.shortLocation}`,
  views: {
    home: {
      label: 'Home',
      sectionHref: '#top',
      titleLines: ["HI, I'M", 'SATRIA'],
      sparkleLine: 1,
      sparkleChar: 'A',
      subtext:
        'Mahasiswa Komputasi Statistik STIS yang menggabungkan ritme visual lewat Video Editing dan pola angka lewat Data Science.',
      primary: { label: 'Lihat Karya', href: '#video-work' },
      secondary: { label: 'Diskusi Proyek', href: '#contact-trigger' }
    },
    work: {
      label: 'Video Work',
      sectionHref: '#video-work',
      titleLines: ['VIDEO', 'WORKS'],
      sparkleLine: 1,
      sparkleChar: 'O',
      subtext:
        '14 karya video mulai dari After Movie acara kampus, Speedramp vertikal, video profil, hingga eksperimen Motion Graphics.',
      primary: { label: 'Buka Arsip Video', href: '#video-work', action: 'all-work' },
      secondary: { label: 'Ke Bagian Portofolio', href: '#video-work' }
    },
    data: {
      label: 'Data Science',
      sectionHref: '#data-science',
      titleLines: ['DATA', 'TRACK'],
      sparkleLine: 0,
      sparkleChar: 'A',
      subtext:
        'Belum ada studi kasus Data Science yang dipublikasikan. Saya sedang memfokuskan belajar pada Statistika, Data Analysis, dan Machine Learning.',
      primary: { label: 'Lihat Fokus Belajar', href: '#data-science' },
      secondary: { label: 'Diskusi Proyek', href: '#contact-trigger' }
    },
    about: {
      label: 'About',
      sectionHref: '#about',
      titleLines: ['ABOUT', 'SATRIA'],
      sparkleLine: 0,
      sparkleChar: 'O',
      subtext:
        'Berdomisili di Jakarta Timur, menempuh Komputasi Statistik peminatan Sistem Informasi, dan aktif menyunting di Premiere Pro, After Effects, serta CapCut.',
      primary: { label: 'Kenali Lebih Dekat', href: '#about' },
      secondary: { label: 'Diskusi Proyek', href: '#contact-trigger' }
    }
  }
}

type HeroSectionProps = {
  onPlayVideo: (video: VideoWork) => void
  onOpenContact: () => void
}

export default function HeroSection({ onPlayVideo, onOpenContact }: HeroSectionProps) {
  const [view, setView] = useState<ViewId>('home')
  const [hasNavigated, setHasNavigated] = useState(false)
  const [isMotionPaused, setIsMotionPaused] = useState(false)
  const [sheet, setSheet] = useState<{ id: string; isFromList: boolean } | null>(null)
  const statusRef = useRef<HTMLParagraphElement>(null)
  const isReducedMotion = useReducedMotion()
  const isStatusActive = useActive(statusRef)

  const copy = HERO_DATA.views[view]
  const isIntro = !hasNavigated
  const reveal = (delay: number) => (isIntro ? {} : floodIn(delay, isReducedMotion))

  const handleView = (next: ViewId) => {
    setHasNavigated(true)
    setView(next)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      import('@/components/blocks/hero-section-74/detail-modal')
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <LazyMotion features={domAnimation} strict>
      <div
        id='top'
        data-satria-root
        className='bg-background text-foreground relative overflow-x-clip [--satria-nav-space:73px]'
      >
        <Header
          navigationData={HERO_NAV_DATA}
          views={HERO_DATA.views}
          view={view}
          onViewChange={handleView}
          onOpenContact={onOpenContact}
        />

        <section
          aria-labelledby='satria-hero-title'
          className='relative mx-auto max-w-[1760px] overflow-clip px-4 sm:px-6 lg:px-8'
        >
          <div className='relative flex flex-col pt-5 pb-12 lg:grid lg:h-[calc(100dvh-var(--satria-nav-space))] lg:min-h-[640px] lg:max-h-[940px] lg:grid-cols-[repeat(7,minmax(0,1fr))] lg:grid-rows-[repeat(4,minmax(0,1fr))] lg:pt-4 lg:pb-8 xl:grid-cols-[repeat(8,minmax(0,1fr))]'>
            <Board
              view={view}
              isMotionPaused={isMotionPaused}
              onToggleMotion={() => setIsMotionPaused(paused => !paused)}
              onOpen={id => setSheet({ id, isFromList: false })}
            >
              <m.p
                ref={statusRef}
                data-active={isStatusActive && !isMotionPaused}
                {...reveal(0.05)}
                className='text-muted-foreground flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm leading-snug font-medium'
              >
                <span aria-hidden='true' className='satria-pulse relative size-2 rounded-full bg-(--status-available)' />
                <span className='font-semibold text-(--status-available)'>{HERO_DATA.status}</span>
                <Separator
                  orientation='vertical'
                  aria-hidden='true'
                  render={<span />}
                  className='inline-block h-3.5 w-px bg-border'
                />
                <span>{HERO_DATA.meta}</span>
              </m.p>

              <AnimatePresence mode='wait'>
                <m.div
                  key={view}
                  exit={drainOut(isReducedMotion)}
                  className='flex flex-col gap-6 lg:gap-[clamp(0.9rem,2.2dvh,1.6rem)]'
                >
                  <h1
                    id='satria-hero-title'
                    className='font-display text-[length:clamp(3.2rem,15vw,6.2rem)] leading-[1.02] font-extrabold tracking-[-0.035em] uppercase lg:text-[length:clamp(3.8rem,min(8.2vw,13dvh),8.6rem)] lg:leading-[1.0]'
                  >
                    {copy.titleLines.map((line, index) => (
                      <span key={line} className='block pb-[0.03em]'>
                        <m.span {...reveal(0.12 + index * 0.1)} className='satria-title-line block'>
                          {index === copy.sparkleLine ? (
                            <SparkleWord word={line} letterChar={copy.sparkleChar} isPaused={isMotionPaused} />
                          ) : (
                            line
                          )}
                        </m.span>
                      </span>
                    ))}
                  </h1>

                  <m.div {...reveal(0.24)} className='flex max-w-[30rem] flex-col gap-5 xl:max-w-[min(30rem,74%)]'>
                    <p className='text-base leading-relaxed text-pretty text-(--text-secondary) lg:text-[clamp(0.98rem,1.08vw,1.1rem)]'>
                      {copy.subtext}
                    </p>

                    <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
                      {copy.primary.action === 'all-work' ? (
                        <Button
                          variant='unstyled'
                          size='sm'
                          type='button'
                          onClick={() => setSheet({ id: 'all-work', isFromList: false })}
                          className={buttonClass(
                            'bg-foreground text-background group hover:text-primary-foreground focus-visible:text-primary-foreground relative isolate inline-flex min-h-[3.25rem] items-center gap-3 overflow-hidden rounded-full pr-2 pl-6 text-base font-semibold transition-[color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:transition-none'
                          )}
                        >
                          <span aria-hidden='true' className='satria-fill bg-primary absolute inset-0 -z-10' />
                          {copy.primary.label}
                          <span className='bg-primary text-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary inline-flex size-9 items-center justify-center rounded-full transition-[color,background-color,transform] duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none'>
                            <ArrowRight aria-hidden='true' className='size-4' strokeWidth={2.4} />
                          </span>
                        </Button>
                      ) : (
                        <Button
                          variant='unstyled'
                          size='sm'
                          nativeButton={false}
                          render={<a href={copy.primary.href} />}
                          className={buttonClass(
                            'bg-foreground text-background group hover:text-primary-foreground focus-visible:text-primary-foreground relative isolate inline-flex min-h-[3.25rem] items-center gap-3 overflow-hidden rounded-full pr-2 pl-6 text-base font-semibold transition-[color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:transition-none'
                          )}
                        >
                          <span aria-hidden='true' className='satria-fill bg-primary absolute inset-0 -z-10' />
                          {copy.primary.label}
                          <span className='bg-primary text-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary inline-flex size-9 items-center justify-center rounded-full transition-[color,background-color,transform] duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none'>
                            <ArrowRight aria-hidden='true' className='size-4' strokeWidth={2.4} />
                          </span>
                        </Button>
                      )}

                      {copy.secondary.href === '#contact-trigger' ? (
                        <Button
                          variant='ghost'
                          size='sm'
                          type='button'
                          onClick={onOpenContact}
                          className={buttonClass(
                            'text-foreground decoration-primary/50 hover:decoration-primary inline-flex min-h-11 items-center text-base font-semibold underline decoration-2 underline-offset-[6px] transition-colors'
                          )}
                        >
                          {copy.secondary.label}
                        </Button>
                      ) : (
                        <Button
                          variant='ghost'
                          size='sm'
                          nativeButton={false}
                          render={<a href={copy.secondary.href} />}
                          className={buttonClass(
                            'text-foreground decoration-primary/50 hover:decoration-primary inline-flex min-h-11 items-center text-base font-semibold underline decoration-2 underline-offset-[6px] transition-colors'
                          )}
                        >
                          {copy.secondary.label}
                        </Button>
                      )}
                    </div>
                  </m.div>
                </m.div>
              </AnimatePresence>
            </Board>
          </div>

          <AnimatePresence>
            {sheet && (
              <Suspense key='satria-detail-modal' fallback={null}>
                <DetailModal
                  id={sheet.id}
                  isFromList={sheet.isFromList}
                  onClose={() => setSheet(null)}
                  onSelect={id => setSheet({ id, isFromList: true })}
                  onBack={() => setSheet({ id: 'all-work', isFromList: false })}
                  onPlayVideo={onPlayVideo}
                  onOpenContact={onOpenContact}
                />
              </Suspense>
            )}
          </AnimatePresence>
        </section>
      </div>
    </LazyMotion>
  )
}
