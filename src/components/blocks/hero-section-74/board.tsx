'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Pause, Play, RotateCcw, Shuffle } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

import {
  BOARD_HINTS,
  CELL_CLASS,
  MOTION,
  PIECES,
  SLOT_COUNT,
  VIEW_LAYOUTS,
  VIEW_ORDER,
  buttonClass,
  findSlot,
  getSlotMap,
  slotPlace,
  useReducedMotion,
  type ViewId
} from '@/components/blocks/hero-section-74/data'
import BoardTile, { opensSheet, pieceLabel, revealDelay } from '@/components/blocks/hero-section-74/board-tile'
import GridDots from '@/components/blocks/hero-section-74/grid-dots'

type Layout = Record<string, number>

const INITIAL_LAYOUTS = Object.fromEntries(VIEW_ORDER.map(view => [view, VIEW_LAYOUTS[view].layout])) as Record<
  ViewId,
  Layout
>

const ALL_SLOTS = Array.from({ length: SLOT_COUNT }, (_, index) => index)

const pieceName = (id: string) => pieceLabel(PIECES[id]).split(',')[0]

const moveInLayout = (layout: Layout, id: string, slot: number): Layout => {
  const occupant = Object.keys(layout).find(key => layout[key] === slot)
  const next = { ...layout, [id]: slot }
  if (occupant && occupant !== id) next[occupant] = layout[id]
  return next
}

const CORNERS = ['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1']

type BoardProps = {
  view: ViewId
  isMotionPaused: boolean
  onToggleMotion: () => void
  onOpen: (id: string) => void
  children: ReactNode
}

export default function Board({ view, isMotionPaused, onToggleMotion, onOpen, children }: BoardProps) {
  const [layouts, setLayouts] = useState<Record<ViewId, Layout>>(INITIAL_LAYOUTS)
  const [dropTarget, setDropTarget] = useState<number | null>(null)
  const [announcement, setAnnouncement] = useState('')

  const isReducedMotion = useReducedMotion()

  const layout = layouts[view]
  const ids = Object.keys(layout)
  const usedSlots = new Set(Object.values(layout))

  const delays = new Map(ids.map((id, index) => [layout[id], revealDelay(index, Boolean(VIEW_LAYOUTS[view].isStory))]))
  const startAfter = Math.min(Math.max(0, ...delays.values()) + MOTION.flood, 2.2)
  const isRearranged = ids.some(id => layout[id] !== VIEW_LAYOUTS[view].layout[id])

  const setLayout = (update: (current: Layout) => Layout) => {
    setLayouts(current => ({ ...current, [view]: update(current[view]) }))
  }

  const move = (id: string, slot: number) => {
    const map = getSlotMap()
    setLayout(current => moveInLayout(current, id, slot))
    setAnnouncement(`${pieceName(id)} dipindah ke kolom ${map[slot][0]}, baris ${map[slot][1]}.`)
  }

  const handleTap = (id: string) => {
    if (opensSheet(PIECES[id])) onOpen(id)
  }

  const handleStep = (id: string, colStep: number, rowStep: number) => {
    const map = getSlotMap()
    const [col, row] = map[layout[id]]
    const target = findSlot(map, col + colStep, row + rowStep)
    if (target >= 0) move(id, target)
  }

  const handleShuffle = () => {
    const slots = [...ALL_SLOTS]
    for (let index = slots.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1))
      ;[slots[index], slots[swap]] = [slots[swap], slots[index]]
    }
    setLayout(() => Object.fromEntries(ids.map((id, index) => [id, slots[index]])))
    setAnnouncement('Susunan tile diacak ulang.')
  }

  const handleReset = () => {
    setLayout(() => VIEW_LAYOUTS[view].layout)
    setAnnouncement('Susunan tile dikembalikan ke posisi awal.')
  }

  return (
    <div className='flex flex-col gap-9 lg:contents'>
      <div className='flex flex-col gap-6 lg:col-[1/4] lg:row-[1/5] lg:gap-[clamp(0.9rem,2.2dvh,1.6rem)] lg:self-start lg:px-1.5 lg:pt-3 xl:col-[1/5]'>
        {children}
      </div>

      <div className='@container -mx-1 sm:-mx-1.5 lg:contents'>
        <div className='relative grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(6,max(calc(100cqw/3*1.25),9.25rem))] sm:grid-cols-[repeat(4,minmax(0,1fr))] sm:grid-rows-[repeat(5,max(calc(100cqw/4*1.2),13rem))] lg:contents'>
          <GridDots usedSlots={usedSlots} startAfter={startAfter} isPaused={isMotionPaused} />

          {dropTarget !== null && (
            <div
              aria-hidden='true'
              style={slotPlace(dropTarget) as CSSProperties}
              className={cn('pointer-events-none relative z-20 p-1 sm:p-1.5', CELL_CLASS)}
            >
              <div className='border-primary/60 size-full border-[1.5px] border-dashed' />
              {CORNERS.map(corner => (
                <span
                  key={corner}
                  className={cn('bg-primary border-background absolute size-2.5 rounded-full border-[1.5px]', corner)}
                />
              ))}
            </div>
          )}

          <AnimatePresence custom={delays}>
            {ids.map(id => (
              <BoardTile
                key={`${view}:${id}`}
                piece={PIECES[id]}
                slot={layout[id]}
                delay={delays.get(layout[id]) ?? 0}
                isPriority={view === 'home' && id === 'hello'}
                onTarget={setDropTarget}
                onDrop={move}
                onTap={handleTap}
                onStep={handleStep}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <m.div
        initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className='flex flex-wrap items-center justify-end gap-x-4 gap-y-3 lg:col-start-7 lg:row-start-4 lg:flex-col lg:items-end lg:justify-end lg:gap-2.5 lg:self-end lg:px-1.5 lg:pb-1.5 xl:col-start-8'
      >
        <p
          id='satria-board-help'
          className='text-muted-foreground text-[0.84rem] tracking-[-0.01em] lg:max-w-[11rem] lg:text-right lg:text-[0.78rem] lg:leading-snug lg:max-xl:sr-only'
        >
          <span className='hidden lg:inline lg:[@media(max-height:760px)]:hidden'>{BOARD_HINTS.drag}</span>
          <span className='lg:hidden'>{BOARD_HINTS.tap}</span>
          <span className='sr-only'> Gunakan tombol panah untuk menggeser tile dan Enter untuk membuka detail.</span>
        </p>
        <div className='flex flex-wrap items-center justify-end gap-2 lg:flex-col lg:items-end'>
          <Button
            variant='unstyled'
            size='sm'
            type='button'
            onClick={handleShuffle}
            className={buttonClass(
              'bg-primary text-primary-foreground group hover:text-background focus-visible:text-background relative isolate inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full px-4.5 text-[0.9rem] font-semibold transition-[color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:transition-none'
            )}
          >
            <span aria-hidden='true' className='satria-fill bg-foreground absolute inset-0 -z-10' />
            <Shuffle aria-hidden='true' className='size-4' strokeWidth={2.2} />
            Shuffle
          </Button>
          <div className='flex items-center gap-2'>
            <Button
              variant='unstyled'
              size='sm'
              type='button'
              onClick={handleReset}
              disabled={!isRearranged}
              className={buttonClass(
                'border-border bg-card text-foreground group relative isolate inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full border px-3.5 text-[0.86rem] font-semibold transition-[background-color,opacity,transform] duration-150 ease-out enabled:active:scale-[0.96] disabled:opacity-40 motion-reduce:transition-none'
              )}
            >
              <span aria-hidden='true' className='satria-fill bg-secondary absolute inset-0 -z-10' />
              <RotateCcw aria-hidden='true' className='size-3.5' strokeWidth={2.2} />
              Reset
            </Button>
            <Button
              variant='unstyled'
              size='sm'
              type='button'
              aria-pressed={isMotionPaused}
              aria-label={isMotionPaused ? 'Putar animasi latar hero' : 'Jeda animasi latar hero'}
              onClick={onToggleMotion}
              className={buttonClass(
                'border-border bg-card text-foreground hover:bg-secondary inline-flex size-11 items-center justify-center rounded-full border transition-[background-color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:hidden'
              )}
            >
              {isMotionPaused ? (
                <Play aria-hidden='true' className='size-3.5' strokeWidth={2.2} />
              ) : (
                <Pause aria-hidden='true' className='size-3.5' strokeWidth={2.2} />
              )}
            </Button>
          </div>
        </div>
      </m.div>

      <p aria-live='polite' className='sr-only'>
        {announcement}
      </p>
    </div>
  )
}
