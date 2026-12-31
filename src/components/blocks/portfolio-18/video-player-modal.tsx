'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AlertCircle, ChevronLeft, ChevronRight, Loader2, RotateCcw, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getVideoSrc, type VideoWork } from '@/lib/portfolio-data'

type VideoPlayerModalProps = {
  video: VideoWork
  videos: VideoWork[]
  onSelect: (video: VideoWork) => void
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), video'

export default function VideoPlayerModal({ video, videos, onSelect, onClose }: VideoPlayerModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [retryCount, setRetryCount] = useState(0)

  const currentIndex = videos.findIndex(item => item.id === video.id)
  const prevVideo = currentIndex > 0 ? videos[currentIndex - 1] : null
  const nextVideo = currentIndex >= 0 && currentIndex < videos.length - 1 ? videos[currentIndex + 1] : null

  const videoSrc = `${getVideoSrc(video.relativePath)}${retryCount > 0 ? `?retry=${retryCount}` : ''}`
  const isPortrait = video.orientation === 'portrait'

  useEffect(() => {
    const el = videoRef.current
    if (el && el.readyState >= 1) {
      setStatus('ready')
    } else {
      setStatus('loading')
    }
    setRetryCount(0)
  }, [video.id])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    const onWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onWindowKeyDown, true)

    return () => {
      window.removeEventListener('keydown', onWindowKeyDown, true)
      root.style.overflow = prevOverflow
      if (!document.activeElement || document.activeElement === document.body) {
        opener?.focus({ preventScroll: true })
      }
    }
  }, [onClose])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key === 'ArrowLeft' && prevVideo) {
      event.preventDefault()
      onSelect(prevVideo)
      return
    }
    if (event.key === 'ArrowRight' && nextVideo) {
      event.preventDefault()
      onSelect(nextVideo)
      return
    }
    if (event.key !== 'Tab' || !panelRef.current) return

    const items = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      className='fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6'
      onKeyDown={handleKeyDown}
    >
      <div
        aria-hidden='true'
        onClick={onClose}
        className='absolute inset-0 bg-(--surface-scrim-heavy)'
      />

      <div
        ref={panelRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='video-modal-title'
        className='bg-card text-foreground border-border relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl'
      >
        <div className='border-border flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6'>
          <div className='flex min-w-0 flex-wrap items-center gap-2'>
            <Badge variant='secondary'>{video.categoryLabel}</Badge>
            <span className='text-muted-foreground text-xs font-medium tabular-nums'>
              {video.duration} · {video.resolution}
            </span>
          </div>
          <Button
            ref={closeRef}
            variant='ghost'
            size='icon'
            type='button'
            onClick={onClose}
            aria-label='Tutup pemutar video'
            className='rounded-full'
          >
            <X aria-hidden='true' className='size-5' />
          </Button>
        </div>

        <div className='overflow-y-auto overscroll-contain p-4 sm:p-6'>
          <span role='status' aria-live='polite' className='sr-only'>
            {status === 'loading' ? 'Memuat stream video…' : ''}
          </span>
          <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start'>
            <div className='border-border bg-(--surface-media-deep) relative flex w-full items-center justify-center overflow-hidden rounded-xl border'>
              <div
                className={cn(
                  'relative flex w-full items-center justify-center',
                  isPortrait ? 'aspect-[9/16] max-h-[62dvh] max-w-[22rem]' : 'aspect-video'
                )}
              >
                <video
                  ref={videoRef}
                  key={`${video.id}-${retryCount}`}
                  src={videoSrc}
                  poster={video.thumbnail}
                  controls
                  playsInline
                  preload='auto'
                  width={isPortrait ? 720 : 1280}
                  height={isPortrait ? 1280 : 720}
                  onLoadedMetadata={() => setStatus('ready')}
                  onLoadedData={() => setStatus('ready')}
                  onCanPlay={() => setStatus('ready')}
                  onPlaying={() => setStatus('ready')}
                  onTimeUpdate={() => setStatus('ready')}
                  onError={() => setStatus('error')}
                  className={cn('bg-(--surface-media-deep) size-full object-contain', status === 'error' && 'opacity-20')}
                />

                {status === 'loading' && (
                  <div
                    aria-hidden='true'
                    className='bg-(--surface-media-deep)/70 text-(--media-foreground) pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center'
                  >
                    <Loader2 className='text-(--status-loading-on-media) size-7 animate-spin motion-reduce:animate-none' />
                    <span className='text-sm font-medium'>Memuat stream video…</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role='alert'
                    className='bg-(--surface-media-deep)/90 text-(--media-foreground) absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center'
                  >
                    <AlertCircle aria-hidden='true' className='text-(--status-error-on-media) size-8' />
                    <div className='space-y-1'>
                      <p className='text-sm font-semibold'>Video gagal dimuat</p>
                      <p className='text-(--media-muted) max-w-sm text-xs text-pretty'>
                        Pastikan file tersedia di folder lokal Karya-Video atau konfigurasi URL storage video sudah benar.
                      </p>
                    </div>
                    <Button
                      variant='secondary'
                      size='sm'
                      type='button'
                      onClick={() => {
                        setStatus('loading')
                        setRetryCount(count => count + 1)
                      }}
                      className='rounded-full'
                    >
                      <RotateCcw aria-hidden='true' className='size-4' />
                      Coba Muat Ulang
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className='flex flex-col gap-4'>
              <div className='space-y-2'>
                <h2 id='video-modal-title' className='font-display text-2xl leading-tight font-bold tracking-tight text-balance'>
                  {video.title}
                </h2>
                <p className='text-sm leading-relaxed text-pretty text-(--text-secondary)'>{video.description}</p>
              </div>

              <dl className='border-border grid grid-cols-2 gap-3 border-y py-4 text-sm'>
                <div>
                  <dt className='text-muted-foreground text-xs font-semibold uppercase'>Durasi</dt>
                  <dd className='mt-0.5 font-semibold tabular-nums'>{video.duration}</dd>
                </div>
                <div>
                  <dt className='text-muted-foreground text-xs font-semibold uppercase'>Format</dt>
                  <dd className='mt-0.5 font-semibold'>{isPortrait ? 'Vertikal 9:16' : 'Lanskap 16:9'}</dd>
                </div>
                <div className='col-span-2'>
                  <dt className='text-muted-foreground text-xs font-semibold uppercase'>Resolusi</dt>
                  <dd className='mt-0.5 font-semibold tabular-nums'>{video.resolution}</dd>
                </div>
              </dl>

              <div className='space-y-2'>
                <p className='text-muted-foreground text-xs font-semibold uppercase'>Tools yang digunakan</p>
                <ul className='flex flex-wrap gap-1.5'>
                  {video.tools.map(tool => (
                    <li
                      key={tool}
                      className='border-border bg-secondary text-secondary-foreground rounded-md border px-2.5 py-1 text-xs font-medium'
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className='border-border mt-2 flex items-center justify-between gap-2 border-t pt-4'>
                <Button
                  variant='outline'
                  size='sm'
                  type='button'
                  disabled={!prevVideo}
                  onClick={() => prevVideo && onSelect(prevVideo)}
                  className='flex-1 rounded-full'
                >
                  <ChevronLeft aria-hidden='true' className='size-4' />
                  Sebelumnya
                </Button>
                <Button
                  variant='outline'
                  size='sm'
                  type='button'
                  disabled={!nextVideo}
                  onClick={() => nextVideo && onSelect(nextVideo)}
                  className='flex-1 rounded-full'
                >
                  Berikutnya
                  <ChevronRight aria-hidden='true' className='size-4' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
