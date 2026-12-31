'use client'

import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { PHOTOS } from '@/lib/portfolio-data'

const FOLDER_PHOTOS = [
  {
    photo: PHOTOS.bromoSandsea,
    collapsed: 'rotate-2 -translate-y-[44%]',
    hover:
      'group-hover/folder:rotate-4 group-hover/folder:-translate-y-[50%] group-hover/folder:translate-x-1 group-hover/folder:scale-90',
    expanded: '-translate-x-12 -translate-y-16 -rotate-[10deg] scale-110 sm:-translate-x-16 sm:-translate-y-[4.5rem]'
  },
  {
    photo: PHOTOS.petakEnam,
    collapsed: '-translate-y-[39%]',
    hover: 'group-hover/folder:-translate-y-[45%] group-hover/folder:scale-90',
    expanded: '-translate-y-[4.5rem] scale-110'
  },
  {
    photo: PHOTOS.heritageGate,
    collapsed: '-rotate-2 -translate-y-[34%]',
    hover:
      'group-hover/folder:-rotate-4 group-hover/folder:-translate-y-[40%] group-hover/folder:-translate-x-1 group-hover/folder:scale-90',
    expanded: 'translate-x-12 -translate-y-14 rotate-[10deg] scale-110 sm:translate-x-16 sm:-translate-y-16'
  }
]

// Adapted from shadcnstudio about-us-page-30 TripFolderCard (3D folder flap + fanning photo stack)
export default function TripFolderCard() {
  const [expanded, setExpanded] = useState(false)

  return (
    <button
      type='button'
      aria-expanded={expanded}
      onClick={() => setExpanded(prev => !prev)}
      className={cn(
        'group/folder border-border bg-card hover:border-primary/40 relative flex h-[16.25rem] w-full flex-col justify-end gap-4 overflow-visible rounded-3xl border px-5 pt-10 pb-5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:h-full',
        expanded ? 'z-20' : 'z-0'
      )}
    >
      <div className='relative mx-auto flex h-32 w-full max-w-52 items-end justify-center'>
        {/* Folder backplate + top-left folder tab matching exact front flap width (w-40) */}
        <div
          aria-hidden='true'
          className='border-primary/20 bg-secondary absolute bottom-0 left-1/2 z-0 h-[7.25rem] w-40 -translate-x-1/2 rounded-xl border'
        >
          <span className='border-primary/20 bg-secondary absolute -top-2.5 left-0 h-3.5 w-14 rounded-t-lg border border-b-0' />
        </div>

        {/* Fanning photos: transition-transform in Tailwind v4 covers transform, translate, scale, and rotate */}
        {FOLDER_PHOTOS.map((item, i) => (
          <div
            key={item.photo.id}
            style={{ zIndex: i + 1 }}
            className={cn(
              'border-background absolute aspect-[4/3] w-32 overflow-hidden rounded-lg border-2 shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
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

        {/* 3D tilting cobalt front flap matching backplate width (w-40) */}
        <div
          aria-hidden='true'
          className={cn(
            'bg-primary text-primary-foreground relative z-10 flex h-24 w-40 origin-bottom flex-col justify-between rounded-xl px-3.5 py-3 text-left shadow-md transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
            expanded
              ? 'transform-[perspective(3000px)_rotateX(-44deg)]'
              : 'transform-[perspective(2000px)_rotateX(-24deg)] group-hover/folder:transform-[perspective(2400px)_rotateX(-34deg)]'
          )}
        >
          <span className='bg-primary-foreground/35 h-1.5 w-10 rounded-full' />
          <span className='text-primary-foreground/90 text-[0.7rem] font-semibold tracking-[0.04em] uppercase'>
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
