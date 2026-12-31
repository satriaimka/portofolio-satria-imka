'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react'

import { cn } from '@/lib/utils'
import { PHOTOS, PROFILE } from '@/lib/portfolio-data'

// Adapted from shadcnstudio about-us-page-30 MusicPlayerCard (dome-collapse interactive toggle card)
export default function EditingDeskCard() {
  const [expanded, setExpanded] = useState(true)

  return (
    <button
      type='button'
      aria-expanded={expanded}
      onClick={() => setExpanded(prev => !prev)}
      className='border-border bg-card hover:border-primary/40 relative flex flex-col overflow-hidden rounded-3xl border p-0 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
    >
      <div
        className={cn(
          'relative w-full overflow-hidden transition-[height,border-radius] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
          expanded ? 'h-32 rounded-[0_0_50%_50%/0_0_55%_55%]' : 'h-60 rounded-b-none'
        )}
      >
        <img
          src={PHOTOS.nonCafe.src}
          alt='Satria Imka memakai kemeja biru di depan fasad putih NØN, penanda bagian Editing Stack'
          width={PHOTOS.nonCafe.width}
          height={PHOTOS.nonCafe.height}
          loading='lazy'
          decoding='async'
          style={{ objectPosition: '50% 42%' }}
          className='absolute inset-0 size-full object-cover'
        />
        <span
          aria-hidden='true'
          className='bg-background/90 text-foreground absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-full shadow-xs'
        >
          {expanded ? <ChevronUp className='size-4' /> : <ChevronDown className='size-4' />}
        </span>
      </div>

      <div
        className={cn(
          'grid w-full transition-[grid-template-rows] duration-500 motion-reduce:transition-none',
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className='overflow-hidden'>
          <div className='space-y-2.5 px-5 py-4 text-center'>
            <span className='bg-secondary text-primary mx-auto inline-flex size-8 items-center justify-center rounded-full'>
              <SlidersHorizontal aria-hidden='true' className='size-4' />
            </span>
            <p className='text-muted-foreground text-xs font-semibold uppercase'>Editing Stack</p>
            <p className='font-display text-base font-bold'>{PROFILE.videoTools.join(' · ')}</p>
            <div className='bg-border mx-auto h-px w-8' />
            <p className='text-muted-foreground text-xs'>
              {PROFILE.shortLocation} · Klik untuk {expanded ? 'perbesar foto' : 'lihat detail'}
            </p>
          </div>
        </div>
      </div>
    </button>
  )
}
