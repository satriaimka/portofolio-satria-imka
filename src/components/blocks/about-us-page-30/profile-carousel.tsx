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
    <div className='border-border bg-(--surface-subtle) relative h-[28rem] overflow-hidden rounded-3xl border sm:h-[32rem] md:h-[34rem]'>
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
        className='from-(--surface-media-deep)/85 via-(--surface-media-deep)/40 pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t to-transparent'
      />

      {/* Slide indicator bars */}
      <div aria-hidden='true' className='absolute top-5 right-5 z-10 flex gap-1.5'>
        {CAROUSEL_PHOTOS.map((photo, i) => (
          <span
            key={photo.id}
            className={cn(
              'bg-(--media-foreground) block h-1 rounded-full transition-[width,opacity] duration-300 motion-reduce:transition-none',
              i === index ? 'w-6 opacity-100' : 'w-2.5 opacity-55'
            )}
          />
        ))}
      </div>

      {/* Caption & slide controls */}
      <div className='absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3'>
        <div className='text-(--media-foreground)'>
          <p className='text-sm font-semibold'>{active.caption}</p>
          <p className='text-(--media-muted) text-xs tabular-nums'>
            Foto {index + 1} dari {CAROUSEL_PHOTOS.length}
          </p>
        </div>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={goPrev}
            aria-label='Foto profil sebelumnya'
            className='bg-background/90 text-foreground hover:bg-primary hover:text-primary-foreground inline-flex size-11 items-center justify-center rounded-full shadow-sm transition-[color,background-color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:transition-none'
          >
            <ChevronLeft aria-hidden='true' className='size-5' />
          </button>
          <button
            type='button'
            onClick={goNext}
            aria-label='Foto profil berikutnya'
            className='bg-background/90 text-foreground hover:bg-primary hover:text-primary-foreground inline-flex size-11 items-center justify-center rounded-full shadow-sm transition-[color,background-color,transform] duration-150 ease-out enabled:active:scale-[0.96] motion-reduce:transition-none'
          >
            <ChevronRight aria-hidden='true' className='size-5' />
          </button>
        </div>
      </div>
    </div>
  )
}
