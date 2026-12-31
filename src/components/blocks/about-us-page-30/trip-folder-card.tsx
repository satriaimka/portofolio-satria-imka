'use client'

import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { PHOTOS } from '@/lib/portfolio-data'

const FOLDER_PHOTOS = [
  {
    photo: PHOTOS.bromoSandsea,
    collapsed: 'rotate-2 -translate-y-[40%]',
    hover: 'group-hover/folder:rotate-4 group-hover/folder:-translate-y-[46%] group-hover/folder:translate-x-1',
    expanded: '-translate-x-14 -translate-y-14 -rotate-[10deg] scale-105'
  },
  {
    photo: PHOTOS.petakEnam,
    collapsed: '-translate-y-[36%]',
    hover: 'group-hover/folder:-translate-y-[42%]',
    expanded: '-translate-y-16 scale-105'
  },
  {
    photo: PHOTOS.heritageGate,
    collapsed: '-rotate-2 -translate-y-[32%]',
    hover: 'group-hover/folder:-rotate-4 group-hover/folder:-translate-y-[38%] group-hover/folder:-translate-x-1',
    expanded: 'translate-x-14 -translate-y-12 rotate-[10deg] scale-105'
  }
]

// Adapted from shadcnstudio about-us-page-30 TripFolderCard (interactive fanning photo folder)
export default function TripFolderCard() {
  const [expanded, setExpanded] = useState(false)

  return (
    <button
      type='button'
      aria-expanded={expanded}
      onClick={() => setExpanded(prev => !prev)}
      className='group/folder border-border bg-card hover:border-primary/40 flex min-h-60 flex-col justify-end gap-5 overflow-visible rounded-3xl border px-5 pt-14 pb-5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
    >
      <div className='relative mx-auto flex h-32 w-full max-w-52 items-end justify-center'>
        {/* Folder backplate */}
        <div
          aria-hidden='true'
          className='border-primary/25 bg-secondary absolute bottom-0 left-1/2 z-0 h-28 w-40 -translate-x-1/2 rounded-xl border'
        />

        {/* Fanning photos */}
        {FOLDER_PHOTOS.map((item, i) => (
          <div
            key={item.photo.id}
            style={{ zIndex: i + 1 }}
            className={cn(
              'border-background absolute aspect-[4/3] w-32 overflow-hidden rounded-lg border-2 shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:transform-none',
              expanded ? item.expanded : cn(item.collapsed, item.hover)
            )}
          >
            <img
              src={item.photo.src}
              alt={item.photo.alt}
              width={item.photo.width}
              height={item.photo.height}
              loading='lazy'
              decoding='async'
              style={{ objectPosition: item.photo.objectPosition ?? '50% 28%' }}
              className='size-full object-cover'
            />
          </div>
        ))}

        {/* Custom cobalt blue folder front flap (zero external CDN dependency) */}
        <div
          aria-hidden='true'
          className={cn(
            'bg-primary text-primary-foreground relative z-10 flex h-24 w-44 origin-bottom flex-col justify-between rounded-xl px-4 py-3 text-left shadow-md transition-transform duration-500 motion-reduce:transition-none motion-reduce:transform-none',
            expanded
              ? 'transform-[perspective(1600px)_rotateX(-34deg)]'
              : 'transform-[perspective(1600px)_rotateX(-14deg)] group-hover/folder:transform-[perspective(1600px)_rotateX(-24deg)]'
          )}
        >
          <span className='h-1.5 w-10 rounded-full bg-white/35' />
          <span className='text-[0.7rem] font-semibold tracking-[0.04em] uppercase text-white/90'>
            {expanded ? 'Tutup folder' : 'Klik untuk buka'}
          </span>
        </div>
      </div>

      <div className='flex items-center justify-center gap-2.5'>
        <span className='font-display text-foreground text-xl font-bold'>Galeri Trip</span>
        <Badge variant='secondary'>3 sorotan</Badge>
      </div>
    </button>
  )
}
