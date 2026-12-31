'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { animate, m, useMotionValue } from 'motion/react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SatriaLogo } from '@/components/brand/satria-logo'
import { PROFILE } from '@/lib/portfolio-data'

import {
  CELL_CLASS,
  DRAIN,
  DRAIN_TIMES,
  FLOOD,
  FLOOD_TIMES,
  FLOW_EASE,
  MOTION,
  SLOTS,
  buttonClass,
  findSlot,
  getSlotMap,
  slotPlace,
  useReducedMotion,
  type PieceType,
  type SlotMap
} from '@/components/blocks/hero-section-74/data'

const TYPE_STEP = 0.07

const TypeText = ({ text, delay }: { text: string; delay: number }) => {
  const letters = Array.from(text)
  return (
    <>
      <span className='sr-only'>{text}</span>
      <span aria-hidden='true'>
        {letters.map((letter, index) => (
          <span key={index} className='satria-type-char' style={{ animationDelay: `${delay + index * TYPE_STEP}s` }}>
            {letter}
          </span>
        ))}
        <span
          className='satria-type-caret'
          style={
            {
              animationDelay: `${delay}s`,
              '--satria-type-time': `${letters.length * TYPE_STEP + 0.8}s`
            } as CSSProperties
          }
        />
      </span>
    </>
  )
}

type SlideType = { image: string; alt: string; caption: string; objectPosition?: string }

// Controlled photo gallery tile (valid HTML: zero nested interactive buttons; clicking the tile cycles slides)
const TravelGallery = ({ slides, turn }: { slides: SlideType[]; turn: number }) => {
  return (
    <span className='absolute inset-0 block'>
      {slides.map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={index === turn ? slide.alt : ''}
          width={480}
          height={600}
          loading={index === 0 ? undefined : 'lazy'}
          decoding='async'
          draggable={false}
          style={{ objectPosition: slide.objectPosition ?? '50% 30%' }}
          className={cn(
            'pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500',
            index === turn ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}
      <span className='bg-background/95 text-foreground pointer-events-none absolute bottom-2 left-2 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold shadow-sm sm:text-[0.72rem]'>
        <span key={turn} className='satria-quote-in inline-block'>
          {slides[turn].caption}
        </span>
      </span>
      <span aria-hidden='true' className='pointer-events-none absolute top-3 right-2.5 flex gap-1'>
        {slides.map((slide, index) => (
          <span
            key={slide.image}
            className={cn(
              'h-1 rounded-full bg-white transition-[width,opacity] duration-300',
              index === turn ? 'w-4 opacity-100' : 'w-1 opacity-60'
            )}
          />
        ))}
      </span>
    </span>
  )
}

type BoardTileProps = {
  piece: PieceType
  slot: number
  delay: number
  isPriority: boolean
  onTarget: (slot: number | null) => void
  onDrop: (id: string, slot: number) => void
  onTap: (id: string) => void
  onStep: (id: string, colStep: number, rowStep: number) => void
}

export const revealDelay = (order: number, isStory: boolean) => {
  if (isStory) return MOTION.storyStart + order * MOTION.storyStep + (order > 0 ? MOTION.storyPause : 0)
  return MOTION.rippleStart
}

export const pieceLabel = (piece: PieceType) => {
  if (piece.kind === 'image') return `${piece.title}, ${piece.meta}`
  if (piece.kind === 'card')
    return [piece.kicker, piece.big, piece.title, ...(piece.lines ?? [])].filter(Boolean).join(', ')
  if (piece.kind === 'words') return piece.words.join(' ')
  if (piece.kind === 'gallery') return `${piece.title}: ${piece.slides.map(slide => slide.caption).join(', ')}`
  return 'Logo Satria Imka'
}

export const opensSheet = (piece: PieceType) =>
  (piece.kind === 'image' || piece.kind === 'card') && Boolean(piece.details || ('action' in piece && piece.action))

const TONES = {
  navy: 'bg-(--surface-inverse) text-(--surface-inverse-foreground)',
  surface: 'bg-(--surface-subtle) text-foreground border border-border',
  paper: 'bg-card text-foreground border border-border',
  blue: 'bg-(--accent-solid) text-(--media-foreground)',
  sky: 'bg-(--accent-subtle) text-(--accent-subtle-foreground) border border-primary/20'
}

const TIDES = {
  navy: 'bg-white/10',
  surface: 'bg-primary/8',
  paper: 'bg-primary/6',
  blue: 'bg-white/14',
  sky: 'bg-primary/12'
}

const STEPS: Record<string, readonly [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1]
}

type DragState = {
  pointerId: number
  startX: number
  startY: number
  baseX: number
  baseY: number
  cellW: number
  cellH: number
  col: number
  row: number
  target: number
  isDragging: boolean
  map: SlotMap
}

export default function BoardTile({
  piece,
  slot,
  delay,
  isPriority,
  onTarget,
  onDrop,
  onTap,
  onStep
}: BoardTileProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [galleryTurn, setGalleryTurn] = useState(0)

  const tileRef = useRef<HTMLDivElement>(null)
  const prevSlotRef = useRef(slot)

  const dragRef = useRef<DragState>({
    pointerId: -1,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    cellW: 0,
    cellH: 0,
    col: 0,
    row: 0,
    target: -1,
    isDragging: false,
    map: SLOTS.desktop
  })

  const isReducedMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const style = { x, y, ...slotPlace(slot) } as unknown as CSSProperties

  const isEmail = piece.kind === 'card' && piece.action === 'email'
  const isGallery = piece.kind === 'gallery'
  const canOpen = opensSheet(piece)

  const variants = {
    hidden: isReducedMotion ? { opacity: 0 } : { clipPath: FLOOD[0] },
    shown: isReducedMotion
      ? { opacity: 1, transition: { duration: 0.35, delay } }
      : {
          clipPath: FLOOD,
          transition: { duration: MOTION.flood, delay, ease: FLOW_EASE, times: FLOOD_TIMES },
          transitionEnd: { clipPath: 'none' }
        },
    gone: (incoming?: Map<number, number>) => {
      const coverAt = incoming?.get(slot)
      if (coverAt !== undefined) {
        return { zIndex: 0, opacity: 0, transition: { opacity: { delay: coverAt + MOTION.flood, duration: 0.01 } } }
      }
      return isReducedMotion
        ? { opacity: 0, transition: { duration: 0.25 } }
        : { clipPath: DRAIN, transition: { duration: 0.55, ease: FLOW_EASE, times: DRAIN_TIMES } }
    }
  }

  const label = isEmail
    ? `Salin alamat email ${PROFILE.email}`
    : isGallery
      ? `${pieceLabel(piece)}. Klik untuk foto berikutnya`
      : canOpen
        ? `${pieceLabel(piece)}. Membuka detail`
        : pieceLabel(piece)

  const activate = () => {
    if (piece.kind === 'gallery') {
      setGalleryTurn(current => (current + 1) % piece.slides.length)
      return
    }
    if (!isEmail) {
      onTap(piece.id)
      return
    }
    navigator.clipboard?.writeText(PROFILE.email).then(
      () => {
        setIsCopied(true)
        window.setTimeout(() => setIsCopied(false), 2200)
      },
      () => setIsCopied(false)
    )
  }

  useLayoutEffect(() => {
    const prev = prevSlotRef.current
    const element = tileRef.current
    prevSlotRef.current = slot
    if (prev === slot || !element) return

    const map = getSlotMap()
    if (isReducedMotion) {
      x.set(0)
      y.set(0)
      return
    }

    x.set(x.get() + (map[prev][0] - map[slot][0]) * element.offsetWidth)
    y.set(y.get() + (map[prev][1] - map[slot][1]) * element.offsetHeight)

    const settleX = animate(x, 0, MOTION.settle)
    const settleY = animate(y, 0, MOTION.settle)
    return () => {
      settleX.stop()
      settleY.stop()
    }
  }, [slot, x, y, isReducedMotion])

  const settleBack = () => {
    animate(x, 0, MOTION.settle)
    animate(y, 0, MOTION.settle)
  }

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    const element = tileRef.current
    if (event.button !== 0 || !element) return

    const drag = dragRef.current
    const map = getSlotMap()
    x.stop()
    y.stop()
    drag.pointerId = event.pointerId
    drag.startX = event.clientX
    drag.startY = event.clientY
    drag.baseX = x.get()
    drag.baseY = y.get()
    drag.cellW = element.offsetWidth
    drag.cellH = element.offsetHeight
    drag.col = map[slot][0]
    drag.row = map[slot][1]
    drag.target = slot
    drag.isDragging = false
    drag.map = map

    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      return
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (event.pointerId !== drag.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.isDragging) {
      if (Math.abs(dx) + Math.abs(dy) < MOTION.dragThreshold) return
      drag.isDragging = true
      setIsDragging(true)
    }

    const offsetX = drag.baseX + dx
    const offsetY = drag.baseY + dy
    x.set(offsetX)
    y.set(offsetY)

    const target = findSlot(
      drag.map,
      drag.col + Math.round(offsetX / drag.cellW),
      drag.row + Math.round(offsetY / drag.cellH)
    )
    if (target === drag.target) return
    drag.target = target
    onTarget(target === slot || target < 0 ? null : target)
  }

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (event.pointerId !== drag.pointerId) return
    drag.pointerId = -1

    if (!drag.isDragging) {
      activate()
      return
    }

    drag.isDragging = false
    setIsDragging(false)
    onTarget(null)

    if (drag.target >= 0 && drag.target !== slot) onDrop(piece.id, drag.target)
    else settleBack()
  }

  const handlePointerCancel = () => {
    const drag = dragRef.current
    drag.pointerId = -1
    if (!drag.isDragging) return
    drag.isDragging = false
    setIsDragging(false)
    onTarget(null)
    settleBack()
  }

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (event.detail === 0) activate()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const step = STEPS[event.key]
    if (!step) return
    event.preventDefault()
    onStep(piece.id, step[0], step[1])
  }

  return (
    <m.div
      ref={tileRef}
      style={style}
      variants={variants}
      initial='hidden'
      animate='shown'
      exit='gone'
      className={cn('relative z-10 p-1 motion-reduce:[clip-path:none]! sm:p-1.5', CELL_CLASS, isDragging && 'z-30')}
    >
      <Button
        variant='unstyled'
        size='sm'
        type='button'
        aria-label={label}
        aria-describedby='satria-board-help'
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={buttonClass(
          'group focus-visible:outline-ring relative block size-full h-full touch-pan-y overflow-hidden outline-offset-[3px] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] select-none focus-visible:outline-2 lg:touch-none',
          canOpen || isGallery ? 'cursor-pointer' : 'cursor-grab',
          piece.kind === 'card' && TONES[piece.tone],
          piece.kind === 'words' && 'bg-(--surface-inverse) text-(--surface-inverse-foreground)',
          piece.kind === 'mark' && 'bg-primary text-primary-foreground',
          piece.kind === 'gallery' && 'bg-(--surface-subtle)',
          isDragging && 'scale-[1.05] -rotate-2 cursor-grabbing shadow-xl'
        )}
      >
        {piece.kind === 'image' && (
          <>
            <img
              src={piece.image}
              alt={piece.alt}
              width={480}
              height={600}
              fetchPriority={isPriority ? 'high' : 'low'}
              loading={isPriority ? undefined : 'lazy'}
              decoding='async'
              draggable={false}
              style={{ objectPosition: piece.objectPosition ?? '50% 35%' }}
              className={cn(
                'satria-wave-photo pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]',
                isDragging && 'satria-wave-on'
              )}
            />
            {piece.badge && (
              <Badge
                variant='ghost'
                className={cn(
                  'bg-background/95 text-foreground pointer-events-none absolute top-2 left-2 inline-flex h-auto items-center gap-1.5 rounded-md border border-border/60 px-2 py-0.5 text-[0.68rem] font-semibold whitespace-nowrap shadow-xs transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 max-sm:text-[0.6rem]',
                  isDragging && 'opacity-0'
                )}
              >
                {piece.badge}
              </Badge>
            )}
            {piece.script && (
              <span
                aria-hidden='true'
                style={{ animationDelay: `${delay + MOTION.flood * 0.7}s` }}
                className='satria-hand satria-write pointer-events-none absolute inset-x-0 bottom-[10%] -rotate-6 text-center text-[clamp(1.35rem,6vw,2.1rem)] leading-none whitespace-nowrap text-white drop-shadow-[0_2px_10px_rgba(11,23,42,0.85)] transition-opacity duration-200 group-hover:opacity-0 md:text-[clamp(1.5rem,3.5vw,2.3rem)] lg:text-[clamp(1.5rem,2.2vw,2.5rem)]'
              >
                {piece.script}
              </span>
            )}
            <span
              className={cn(
                'bg-background text-foreground pointer-events-none absolute inset-x-2 bottom-2.5 flex translate-y-1.5 flex-col rounded-lg border border-border px-2.5 py-2 text-left opacity-0 shadow-md transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100',
                isDragging && 'translate-y-0 opacity-100'
              )}
            >
              <span className='flex items-start justify-between gap-1 text-[0.78rem] leading-tight font-semibold tracking-[-0.01em] sm:text-[0.84rem]'>
                {piece.title}
                {canOpen && (
                  <ArrowUpRight
                    aria-hidden='true'
                    className='size-3.5 shrink-0 text-(--text-accent)'
                    strokeWidth={2.4}
                  />
                )}
              </span>
              <span className='text-muted-foreground text-[0.68rem] leading-tight sm:text-[0.72rem]'>{piece.meta}</span>
            </span>
          </>
        )}

        {piece.kind !== 'image' && (
          <span
            aria-hidden='true'
            className={cn(
              'satria-fill pointer-events-none absolute inset-0',
              piece.kind === 'card' && TIDES[piece.tone],
              piece.kind === 'words' && 'bg-primary/25',
              piece.kind === 'mark' && 'bg-white/12',
              isDragging && 'satria-fill-on'
            )}
          />
        )}

        {piece.kind === 'words' && (
          <span className='relative flex size-full items-center justify-center'>
            <span className='font-display -rotate-6 text-[clamp(1.15rem,5vw,2.2rem)] leading-[0.84] font-extrabold tracking-[-0.06em] md:text-[clamp(1.2rem,3vw,2.2rem)] lg:text-[clamp(1.35rem,2.1vw,2.5rem)]'>
              {piece.words.map(word => (
                <span key={word} className='block even:pl-[0.35em]'>
                  {word}
                </span>
              ))}
            </span>
          </span>
        )}

        {piece.kind === 'card' && (
          <span className='relative flex size-full flex-col justify-between p-2.5 text-left sm:p-3'>
            <span className='flex items-start justify-between gap-1'>
              <span className='text-[0.64rem] font-semibold tracking-[0.04em] uppercase opacity-80 sm:text-[0.7rem]'>
                {piece.kicker}
              </span>
              {isEmail &&
                (isCopied ? (
                  <Check aria-hidden='true' className='size-4 shrink-0 text-(--status-available)' strokeWidth={2.5} />
                ) : (
                  <Copy
                    aria-hidden='true'
                    className='size-4 shrink-0 opacity-75 transition-opacity duration-200 group-hover:opacity-100'
                    strokeWidth={2.1}
                  />
                ))}
              {canOpen && !isEmail && (
                <ArrowUpRight
                  aria-hidden='true'
                  className='size-4 shrink-0 opacity-80 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100'
                  strokeWidth={2.2}
                />
              )}
            </span>

            <span className='flex flex-col gap-1'>
              {piece.big && (
                <span className='font-display text-[clamp(1.9rem,8vw,2.7rem)] leading-[0.88] font-extrabold tracking-[-0.05em] md:text-[clamp(1.9rem,4vw,2.9rem)] lg:text-[clamp(2rem,3vw,3.4rem)]'>
                  {piece.big}
                </span>
              )}
              {piece.title && piece.isScript && (
                <span
                  className={cn(
                    'satria-hand text-[clamp(1.5rem,6.5vw,2.1rem)] leading-[0.98] md:text-[clamp(1.5rem,3.4vw,2.3rem)] lg:text-[clamp(1.55rem,2.3vw,2.6rem)]',
                    piece.tone === 'paper' && 'text-(--text-accent)'
                  )}
                >
                  {piece.isTyped ? <TypeText text={piece.title} delay={delay + MOTION.flood * 0.4} /> : piece.title}
                </span>
              )}
              {piece.title && !piece.isScript && (
                <span className='text-[0.78rem] leading-[1.15] font-semibold tracking-[-0.02em] break-words sm:text-[0.92rem] lg:text-[clamp(0.84rem,1.02vw,1.06rem)]'>
                  {piece.title}
                </span>
              )}
              {piece.lines && (
                <span
                  className={cn(
                    'mt-0.5 flex-col text-[0.64rem] leading-snug opacity-85 sm:text-[0.72rem] lg:text-[clamp(0.66rem,0.74vw,0.78rem)]',
                    piece.big || piece.isScript ? 'hidden sm:flex' : 'flex',
                    'lg:max-xl:[@media(max-height:700px)]:hidden'
                  )}
                >
                  {isEmail && isCopied ? (
                    <span className='font-semibold text-(--status-available)'>Email tersalin</span>
                  ) : (
                    piece.lines.map(line => <span key={line}>{line}</span>)
                  )}
                </span>
              )}
            </span>
          </span>
        )}

        {piece.kind === 'gallery' && <TravelGallery slides={piece.slides} turn={galleryTurn} />}

        {isEmail && (
          <span aria-live='polite' className='sr-only'>
            {isCopied ? 'Alamat email berhasil disalin' : ''}
          </span>
        )}

        {piece.kind === 'mark' && (
          <span className='relative flex size-full items-center justify-center'>
            <SatriaLogo variant='white' size={72} className='h-auto w-[46%] max-w-20' />
          </span>
        )}
      </Button>
    </m.div>
  )
}
