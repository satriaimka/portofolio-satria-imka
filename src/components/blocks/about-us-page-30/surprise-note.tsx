'use client'

import { useRef, useState, type PointerEvent } from 'react'

import { cn } from '@/lib/utils'

const NOTES = [
  {
    text: 'Arahkan kursor atau ketuk catatan ini',
    position: 'top-[10%] left-[4%] -rotate-6 sm:top-[10%] sm:left-[8%]'
  },
  {
    text: 'Tim Premiere Pro & After Effects sejak kampus',
    position: 'top-[6%] left-[22%] rotate-6 sm:top-[6%] sm:left-[56%]'
  },
  {
    text: 'Pagi kuliah Statistika, malam render timeline',
    position: 'top-[16%] left-[8%] -rotate-4 sm:top-[18%] sm:left-[26%]'
  },
  {
    text: 'Ups, pindah lagi! Coba kejar catatan ini',
    position: 'top-[20%] left-[20%] rotate-8 sm:top-[28%] sm:left-[60%]'
  },
  {
    text: 'Data Analysis & Machine Learning lagi jalan terus',
    position: 'top-[14%] left-[12%] rotate-3 sm:top-[26%] sm:left-[34%]'
  },
  {
    text: 'Oke menyerah! Siap garap proyek bareng kamu',
    position: 'top-[6%] left-[4%] -rotate-8 sm:top-[4%] sm:left-[4%]'
  }
]

// Adapted from shadcnstudio about-us-page-30 SurpriseNote
// Dodges playfully on desktop mouse hover, and advances cleanly on mobile tap or keyboard press
export default function SurpriseNote() {
  const [step, setStep] = useState(0)
  const lastMoveAtRef = useRef(0)
  const note = NOTES[step]

  const advance = (respectCooldown = false) => {
    const now = Date.now()
    if (respectCooldown && now - lastMoveAtRef.current < 320) return
    lastMoveAtRef.current = now
    setStep(prev => (prev + 1) % NOTES.length)
  }

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse') {
      advance(true)
    }
  }

  return (
    <div className='relative flex h-full min-h-[14rem] flex-col justify-end lg:min-h-0'>
      {/* Reference top hanging rail */}
      <div
        aria-hidden='true'
        className='bg-background/90 border-border/60 absolute top-5 right-[14%] left-[14%] h-2 rounded-full border'
      />

      {/* Explicit transition list includes rotate and scale for Tailwind v4 individual transform properties */}
      <button
        type='button'
        onPointerEnter={handlePointerEnter}
        onClick={() => advance(true)}
        className={cn(
          'border-primary/30 bg-(--accent-subtle) text-(--accent-subtle-foreground) hover:border-primary absolute z-10 w-[min(12.75rem,72%)] rounded-xl border px-3.5 py-2.5 text-left shadow-md transition-[left,top,rotate,scale,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] enabled:active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:w-48',
          note.position
        )}
      >
        <span
          aria-hidden='true'
          className='bg-primary/25 mx-auto mb-1.5 block h-1 w-8 rounded-full'
        />
        <span className='text-(--text-accent) block text-[0.65rem] font-semibold tracking-[0.04em] uppercase tabular-nums'>
          Catatan {step + 1}/{NOTES.length}
        </span>
        <span className='mt-0.5 block text-xs leading-snug font-semibold text-pretty sm:text-sm'>
          {note.text}
        </span>
      </button>

      <div className='flex flex-wrap items-end justify-between gap-2 pt-28 sm:pt-24'>
        <p className='font-display text-foreground text-lg font-bold text-balance sm:text-xl'>
          Catatan singkat di balik meja editing
        </p>
        <span className='text-muted-foreground text-xs font-medium'>
          Hover atau ketuk catatan biru
        </span>
      </div>
    </div>
  )
}
