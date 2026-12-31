'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { PHOTOS } from '@/lib/portfolio-data'

const CAROUSEL_PHOTOS = [
  PHOTOS.seasideProfile,
  PHOTOS.cafePortrait,
  PHOTOS.nonCafe,
  PHOTOS.bromoSunrise
]

export default function ProfileCarousel() {
  const [index, setIndex] = useState(0)

  const goPrev = () => setIndex(prev => (prev - 1 + CAROUSEL_PHOTOS.length) % CAROUSEL_PHOTOS.length)
  const goNext = () => setIndex(prev => (prev + 1) % CAROUSEL_PHOTOS.length)
  const active = CAROUSEL_PHOTOS[index]

  return (
    <div className='border-border bg-(--surface-subtle) relative h-[28rem] overflow-hidden rounded-3xl border sm:h-[31rem] lg:h-[32.5rem]'>
      {CAROUSEL_PHOTOS.map((photo, i) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding='async'
          style={{ objectPosition: photo.objectPosition ?? '50% 30%' }}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none',
            i === index ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}

      {/* Subtle bottom gradient scrim for legible caption */}
      <div
        aria-hidden='true'
        className='from-(--surface-media-deep)/85 via-(--surface-media-deep)/35 pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t to-transparent'
      />

      {/* Slide indicator bars (top-right, matching about-us-page-30) */}
      <div
        role='tablist'
        aria-label='Pilih foto profil'
        className='absolute top-5 right-5 z-20 flex items-center gap-1'
      >
        {CAROUSEL_PHOTOS.map((photo, i) => (
          <button
            key={photo.id}
            type='button'
            role='tab'
            aria-selected={i === index}
            aria-label={`Tampilkan foto ${i + 1}: ${photo.caption}`}
            onClick={() => setIndex(i)}
            className='flex h-6 items-center px-0.5 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
          >
            <span
              className={cn(
                'bg-(--media-foreground) block h-1 rounded-full transition-[width,opacity] duration-300 motion-reduce:transition-none',
                i === index ? 'w-5 opacity-100' : 'w-2.5 opacity-50 hover:opacity-80'
              )}
            />
          </button>
        ))}
      </div>

      {/* Signature shadcnstudio full-height 1/4 frosted blur edge navigation zones */}
      <button
        type='button'
        onClick={goPrev}
        aria-label='Foto profil sebelumnya'
        className='group/prev absolute inset-y-0 left-0 z-10 flex w-1/4 items-center justify-start pl-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring'
      >
        <span
          aria-hidden='true'
          className='from-(--surface-media-deep)/45 pointer-events-none absolute inset-0 bg-linear-to-r to-transparent mask-[linear-gradient(to_right,black,transparent)] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100 motion-reduce:transition-none'
        />
        <span
          aria-hidden='true'
          className='bg-(--surface-media-deep)/45 text-(--media-foreground) relative inline-flex size-9 items-center justify-center rounded-full opacity-75 transition-[translate,opacity,background-color] duration-300 group-hover/prev:bg-(--surface-media-deep)/70 group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100 motion-reduce:transition-none sm:-translate-x-1.5 sm:opacity-65 sm:group-hover/prev:translate-x-0 sm:group-focus-visible/prev:translate-x-0'
        >
          <ChevronLeft className='size-5' />
        </span>
      </button>

      <button
        type='button'
        onClick={goNext}
        aria-label='Foto profil berikutnya'
        className='group/next absolute inset-y-0 right-0 z-10 flex w-1/4 items-center justify-end pr-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring'
      >
        <span
          aria-hidden='true'
          className='from-(--surface-media-deep)/45 pointer-events-none absolute inset-0 bg-linear-to-l to-transparent mask-[linear-gradient(to_left,black,transparent)] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/next:opacity-100 group-focus-visible/next:opacity-100 motion-reduce:transition-none'
        />
        <span
          aria-hidden='true'
          className='bg-(--surface-media-deep)/45 text-(--media-foreground) relative inline-flex size-9 items-center justify-center rounded-full opacity-75 transition-[translate,opacity,background-color] duration-300 group-hover/next:bg-(--surface-media-deep)/70 group-hover/next:opacity-100 group-focus-visible/next:opacity-100 motion-reduce:transition-none sm:translate-x-1.5 sm:opacity-65 sm:group-hover/next:translate-x-0 sm:group-focus-visible/next:translate-x-0'
        >
          <ChevronRight className='size-5' />
        </span>
      </button>

      {/* Bottom caption */}
      <div className='pointer-events-none absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-3'>
        <div className='text-(--media-foreground)'>
          <p className='text-sm font-semibold'>{active.caption}</p>
          <p className='text-(--media-muted) text-xs tabular-nums'>
            Foto {index + 1} dari {CAROUSEL_PHOTOS.length}
          </p>
        </div>
        <span className='text-(--media-muted) text-[0.7rem] font-medium'>Ketuk sisi kiri / kanan</span>
      </div>
    </div>
  )
}
