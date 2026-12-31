'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'
import { PHOTOS, PROFILE } from '@/lib/portfolio-data'

const TOTAL_SECONDS = 204 // 03:24 (flagship After Movie Festival MudaBerdaya duration)
const EQ_BAR_DELAYS = ['[animation-delay:0ms]', '[animation-delay:150ms]', '[animation-delay:300ms]']

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

// Adapted from shadcnstudio about-us-page-30 MusicPlayerCard
// Fixed card height keeps the dome expand/collapse silky smooth with zero layout shift
export default function EditingDeskCard() {
  const [expanded, setExpanded] = useState(true)
  const [seconds, setSeconds] = useState(74)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!expanded || prefersReducedMotion) return

    const id = window.setInterval(() => {
      setSeconds(prev => (prev + 1) % (TOTAL_SECONDS + 1))
    }, 1000)

    return () => window.clearInterval(id)
  }, [expanded, prefersReducedMotion])

  const formattedTime = formatTime(seconds)

  return (
    <button
      type='button'
      aria-expanded={expanded}
      aria-label={expanded ? 'Perbesar foto meja editing' : 'Tampilkan detail editing stack dan timecode'}
      onClick={() => setExpanded(prev => !prev)}
      data-playing={expanded && !prefersReducedMotion ? 'true' : 'false'}
      className='border-border bg-card hover:border-primary/40 relative flex h-[16.25rem] w-full flex-col rounded-3xl border p-0 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:h-full'
    >
      {/* Signature peeking top-center badge (unclipped above the rounded inner frame) */}
      <div
        aria-hidden='true'
        className={cn(
          'bg-background ring-primary/25 pointer-events-none absolute top-0 left-1/2 z-20 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-xs ring-2 transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
          expanded ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        )}
      >
        <img
          src='/images/brand/satria-icon-512.png'
          alt=''
          width={20}
          height={20}
          className='size-5 rounded-full object-contain'
        />
      </div>

      <div className='flex size-full flex-col overflow-hidden rounded-[inherit]'>
        {/* Top dome photo: matching percentage border-radius units on both states so CSS interpolates without snapping */}
        <div
          className={cn(
            'relative w-full shrink-0 overflow-hidden transition-[height,border-radius] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
            expanded
              ? 'h-[7rem] rounded-[0_0_50%_50%/0_0_70%_70%]'
              : 'h-full rounded-[0_0_0%_0%/0_0_0%_0%]'
          )}
        >
          <img
            src={PHOTOS.nonCafe.src}
            alt='Satria Imka memakai kemeja biru di depan fasad putih NØN, penanda bagian Editing Stack'
            width={PHOTOS.nonCafe.width}
            height={PHOTOS.nonCafe.height}
            loading='lazy'
            decoding='async'
            style={{ objectPosition: '50% 40%' }}
            className='absolute inset-0 size-full object-cover'
          />
        </div>

        {/* Collapsible details with blur+opacity fade, 3-bar equalizer, and rolling timecode digits */}
        <div
          className={cn(
            'grid min-h-0 w-full flex-1 overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
            expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          )}
        >
          <div className='overflow-hidden'>
            <div
              className={cn(
                'flex h-full flex-col items-center justify-center space-y-1 px-4 py-2.5 text-center transition-[opacity,filter] duration-500 ease-out motion-reduce:transition-none',
                expanded ? 'opacity-100 blur-none' : 'opacity-0 blur-md'
              )}
            >
              <span aria-hidden='true' className='text-primary mx-auto flex h-3 w-fit items-center gap-0.5'>
                {EQ_BAR_DELAYS.map((delay, bar) => (
                  <span
                    key={bar}
                    className={cn('satria-eq-bar h-full w-0.5 origin-center rounded-full bg-current', delay)}
                  />
                ))}
              </span>

              <p className='text-muted-foreground text-xs font-medium'>Editing Stack</p>
              <p className='font-display text-foreground text-[0.8125rem] leading-tight font-bold'>
                {PROFILE.videoTools.join(' · ')}
              </p>
              <div className='bg-border mx-auto h-px w-7' />

              <p className='text-muted-foreground flex items-center justify-center gap-1 text-xs tabular-nums'>
                <span className='sr-only'>Timeline {formattedTime} dari {formatTime(TOTAL_SECONDS)}</span>
                <span aria-hidden='true' className='flex'>
                  {formattedTime.split('').map((char, i) => (
                    <span key={i} className='relative inline-grid overflow-hidden'>
                      {prefersReducedMotion ? (
                        <span className='col-start-1 row-start-1'>{char}</span>
                      ) : (
                        <AnimatePresence mode='popLayout' initial={false}>
                          <motion.span
                            key={char}
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            exit={{ y: '-100%', opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className='col-start-1 row-start-1'
                          >
                            {char}
                          </motion.span>
                        </AnimatePresence>
                      )}
                    </span>
                  ))}
                </span>
                <span aria-hidden='true'>/ {formatTime(TOTAL_SECONDS)}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </button>
  )
}
