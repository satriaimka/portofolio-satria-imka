'use client'

import { useEffect, useRef, type KeyboardEvent } from 'react'
import { m } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Play, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { VIDEOS, type VideoWork } from '@/lib/portfolio-data'

import {
  PIECES,
  buttonClass,
  useReducedMotion,
  type CardTone,
  type PieceType
} from '@/components/blocks/hero-section-74/data'

const EASE = [0.23, 1, 0.32, 1] as const
const FOCUSABLE = 'a[href], button:not([disabled])'

const SHEET_TONES: Record<CardTone, string> = {
  navy: 'bg-(--surface-inverse) text-(--surface-inverse-foreground)',
  surface: 'bg-(--surface-subtle) text-foreground',
  paper: 'bg-(--surface-subtle) text-foreground',
  blue: 'bg-(--accent-solid) text-(--media-foreground)',
  sky: 'bg-(--accent-subtle) text-(--accent-subtle-foreground)'
}

type DetailModalProps = {
  id: string
  isFromList: boolean
  onClose: () => void
  onSelect: (id: string) => void
  onBack: () => void
  onPlayVideo: (video: VideoWork) => void
  onOpenContact: () => void
}

const Visual = ({ piece }: { piece: PieceType }) => {
  if (piece.kind === 'image') {
    return (
      <div className='overflow-hidden rounded-xl border border-border'>
        <img
          src={piece.image}
          alt={piece.alt}
          width={640}
          height={480}
          decoding='async'
          style={{ objectPosition: piece.objectPosition ?? '50% 35%' }}
          className='aspect-[4/3] w-full bg-(--surface-subtle) object-cover'
        />
      </div>
    )
  }

  if (piece.kind !== 'card') return null

  if (piece.details?.image) {
    return (
      <div className='relative overflow-hidden rounded-xl border border-border'>
        <img
          src={piece.details.image.src}
          alt={piece.details.image.alt}
          width={480}
          height={600}
          decoding='async'
          className='aspect-[4/5] w-full bg-(--surface-subtle) object-cover object-top'
        />
        <div className='bg-background/95 absolute inset-x-3 bottom-3 flex flex-col gap-0.5 rounded-lg border border-border px-4 py-3 shadow-sm'>
          <span className='text-muted-foreground text-xs font-semibold tracking-[0.04em] uppercase'>
            {piece.kicker}
          </span>
          {piece.title && <span className='text-lg font-semibold'>{piece.title}</span>}
          {piece.lines && <span className='text-sm text-(--text-secondary)'>{piece.lines.join(' · ')}</span>}
        </div>
      </div>
    )
  }

  return (
    <div className={cn('flex aspect-[4/3] w-full flex-col justify-between rounded-xl p-6', SHEET_TONES[piece.tone])}>
      <span className='text-xs font-semibold tracking-[0.04em] uppercase opacity-80'>{piece.kicker}</span>
      <span className='flex flex-col gap-2'>
        {piece.big && (
          <span className='font-display text-[clamp(3.2rem,9vw,5.2rem)] leading-[0.88] font-extrabold tracking-[-0.05em]'>
            {piece.big}
          </span>
        )}
        {piece.title && <span className='text-2xl leading-tight font-bold'>{piece.title}</span>}
        {piece.lines && (
          <span className='mt-1 flex flex-col text-sm leading-snug opacity-85'>
            {piece.lines.map(line => (
              <span key={line}>{line}</span>
            ))}
          </span>
        )}
      </span>
    </div>
  )
}

export default function DetailModal({
  id,
  isFromList,
  onClose,
  onBack,
  onPlayVideo,
  onOpenContact
}: DetailModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const isReducedMotion = useReducedMotion()

  const isList = id === 'all-work'
  const piece = isList ? null : PIECES[id]
  const details = piece && (piece.kind === 'image' || piece.kind === 'card') ? piece.details : undefined
  const title = isList ? 'Semua Karya Video' : (details?.title ?? '')
  const matchedVideo = details?.videoId ? VIDEOS.find(v => v.id === details.videoId) : undefined

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = overflow
      if (!document.activeElement || document.activeElement === document.body) {
        opener?.focus({ preventScroll: true })
      }
    }
  }, [])

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    panelRef.current?.scrollTo({ top: 0 })
  }, [id])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !panelRef.current) return
    const items = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6' onKeyDown={handleKeyDown}>
      <m.div
        aria-hidden='true'
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.16 } }}
        transition={{ duration: 0.22 }}
        className='absolute inset-0 bg-(--surface-scrim)'
      />

      <m.div
        ref={panelRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='satria-modal-title'
        initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.16 } }}
        transition={{ duration: 0.3, ease: EASE }}
        className='bg-card text-foreground border-border relative max-h-[92dvh] w-full max-w-[1040px] overflow-y-auto overscroll-contain rounded-t-2xl border shadow-2xl sm:max-h-[88dvh] sm:rounded-2xl'
      >
        <div className='bg-card border-border sticky top-0 z-10 flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6'>
          {isFromList && !isList ? (
            <Button
              variant='ghost'
              size='sm'
              type='button'
              onClick={onBack}
              className={buttonClass(
                'text-foreground hover:bg-secondary inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold'
              )}
            >
              <ArrowLeft aria-hidden='true' className='size-4' />
              Semua Video
            </Button>
          ) : (
            <span className='text-muted-foreground px-1 text-xs font-semibold tracking-[0.04em] uppercase'>
              {isList ? `${VIDEOS.length} karya video · siap diputar` : details?.eyebrow}
            </span>
          )}
          <Button
            variant='ghost'
            size='sm'
            ref={closeRef}
            type='button'
            onClick={onClose}
            aria-label='Tutup dialog'
            className={buttonClass(
              'text-foreground hover:bg-secondary inline-flex size-11 items-center justify-center rounded-full'
            )}
          >
            <X aria-hidden='true' className='size-5' />
          </Button>
        </div>

        <div className='px-4 py-6 sm:px-6 sm:py-8'>
          {isList ? (
            <>
              <h2
                id='satria-modal-title'
                className='font-display mb-5 text-[clamp(1.8rem,4.5vw,3rem)] leading-[0.95] font-extrabold tracking-[-0.04em] uppercase'
              >
                {title}
              </h2>
              <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {VIDEOS.map(video => (
                  <li key={video.id}>
                    <Button
                      variant='ghost'
                      size='sm'
                      type='button'
                      onClick={() => {
                        onClose()
                        onPlayVideo(video)
                      }}
                      className={buttonClass(
                        'group border-border bg-background hover:border-primary/40 flex w-full flex-col gap-3 rounded-xl border p-2.5 text-left transition-colors'
                      )}
                    >
                      <span className='relative block aspect-video w-full overflow-hidden rounded-lg bg-(--surface-subtle)'>
                        <img
                          src={video.thumbnail}
                          alt={video.thumbnailAlt}
                          width={640}
                          height={360}
                          loading='lazy'
                          decoding='async'
                          className='size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
                        />
                        <Badge
                          variant='ghost'
                          className='bg-background/95 text-foreground absolute top-2 left-2 rounded-md border border-border/70 px-2 py-0.5 text-[0.7rem] font-semibold'
                        >
                          {video.duration}
                        </Badge>
                      </span>
                      <span className='flex items-start justify-between gap-2 px-1 pb-1'>
                        <span className='flex flex-col gap-0.5'>
                          <span className='text-sm leading-snug font-semibold'>{video.title}</span>
                          <span className='text-muted-foreground text-xs'>{video.categoryLabel}</span>
                        </span>
                        <Play
                          aria-hidden='true'
                          className='text-primary mt-0.5 size-4 shrink-0 transition-transform duration-200 group-hover:scale-110'
                        />
                      </span>
                    </Button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            piece &&
            details && (
              <div className='grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-8'>
                <div className='w-full'>
                  <Visual piece={piece} />
                </div>
                <div className='flex flex-col gap-5'>
                  <h2
                    id='satria-modal-title'
                    className='font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance'
                  >
                    {details.title}
                  </h2>
                  <p className='text-base leading-relaxed text-pretty text-(--text-secondary)'>{details.summary}</p>
                  <dl className='border-border grid grid-cols-2 border-t'>
                    {details.facts.map(fact => (
                      <div key={fact.label} className='border-border flex flex-col gap-1 border-b py-3 pr-3'>
                        <dt className='text-muted-foreground text-xs font-semibold tracking-[0.04em] uppercase'>
                          {fact.label}
                        </dt>
                        <dd className='text-sm leading-snug font-semibold'>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {details.links && (
                    <ul className='border-border flex flex-col border-t'>
                      {details.links.map(item => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className='border-border group hover:bg-secondary/60 flex min-h-14 items-center justify-between gap-3 border-b px-2 py-3 transition-colors'
                          >
                            <span className='flex flex-col'>
                              <span className='text-sm font-semibold'>{item.label}</span>
                              <span className='text-muted-foreground text-xs'>{item.handle}</span>
                            </span>
                            <ArrowUpRight
                              aria-hidden='true'
                              className='size-4 text-(--text-accent) transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none'
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {details.points && (
                    <ul className='flex flex-wrap gap-2'>
                      {details.points.map(point => (
                        <li
                          key={point}
                          className='border-border bg-secondary text-secondary-foreground rounded-md border px-2.5 py-1 text-xs font-medium'
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className='mt-auto flex flex-wrap items-center gap-3 pt-2'>
                    {matchedVideo && (
                      <Button
                        type='button'
                        onClick={() => {
                          onClose()
                          onPlayVideo(matchedVideo)
                        }}
                        className='rounded-full px-5'
                      >
                        <Play aria-hidden='true' className='size-4' />
                        Putar Video
                      </Button>
                    )}
                    {details.link && (
                      <Button
                        variant={matchedVideo ? 'outline' : 'default'}
                        type='button'
                        onClick={() => {
                          onClose()
                          onOpenContact()
                        }}
                        className='rounded-full px-5'
                      >
                        {details.link.label}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </m.div>
    </div>
  )
}
