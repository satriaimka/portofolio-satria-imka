'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'

const NOTES = [
  { text: 'Klik catatan ini untuk lihat fakta singkat', position: 'top-3 left-2 -rotate-3 sm:left-[8%]' },
  { text: 'Tim Premiere Pro & After Effects sejak kampus', position: 'top-3 left-3 rotate-2 sm:left-[42%]' },
  { text: 'Pagi kuliah Statistika, malam render timeline', position: 'top-3 left-2 -rotate-2 sm:left-[16%]' },
  { text: 'Siap garap After Movie & Speedramp selanjutnya', position: 'top-3 left-3 rotate-3 sm:left-[36%]' }
]

// Adapted from shadcnstudio about-us-page-30 SurpriseNote (accessible click note, 320px-safe bounds)
export default function SurpriseNote() {
  const [step, setStep] = useState(0)
  const note = NOTES[step]

  const advance = () => setStep(prev => (prev + 1) % NOTES.length)

  return (
    <div className='relative flex min-h-48 flex-col justify-between py-2 sm:min-h-52'>
      <div aria-hidden='true' className='bg-border mx-auto mt-2 h-1.5 w-3/4 rounded-full' />

      <button
        type='button'
        onClick={advance}
        className={cn(
          'border-primary/25 bg-(--accent-subtle) text-(--accent-subtle-foreground) hover:border-primary absolute z-10 w-[min(13.5rem,calc(100%-1.5rem))] rounded-xl border px-4 py-3 text-left shadow-sm transition-[left,top,transform,border-color] duration-300 ease-out enabled:active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:transform-none sm:w-56',
          note.position
        )}
      >
        <span className='text-(--text-accent) block text-[0.68rem] font-semibold tracking-[0.04em] uppercase tabular-nums'>
          Catatan {step + 1}/{NOTES.length}
        </span>
        <span className='mt-1 block text-sm leading-snug font-semibold text-pretty'>{note.text}</span>
      </button>

      <div className='flex flex-wrap items-center justify-between gap-2 pt-28 sm:pt-24'>
        <p className='font-display text-foreground text-lg font-bold text-balance sm:text-xl'>
          Catatan singkat di balik meja editing
        </p>
        <span className='text-muted-foreground text-xs font-medium'>Ketuk kartu biru untuk ganti pesan</span>
      </div>
    </div>
  )
}
