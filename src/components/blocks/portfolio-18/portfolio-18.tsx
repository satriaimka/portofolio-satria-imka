'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Film, Play, Search, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MotionPreset } from '@/components/ui/motion-preset'
import { VIDEO_CATEGORIES, VIDEOS, type VideoCategoryId, type VideoWork } from '@/lib/portfolio-data'

type Portfolio18Props = {
  onPlayVideo: (video: VideoWork, visibleList: VideoWork[]) => void
}

export default function Portfolio18({ onPlayVideo }: Portfolio18Props) {
  const [activeCategory, setActiveCategory] = useState<VideoCategoryId>('all')
  const [query, setQuery] = useState('')

  const categoryCounts = useMemo(() => {
    const counts: Record<VideoCategoryId, number> = {
      all: VIDEOS.length,
      dokumentasi: 0,
      speedramp: 0,
      'profil-lomba': 0,
      motion: 0
    }
    VIDEOS.forEach(item => {
      counts[item.category] += 1
    })
    return counts
  }, [])

  const filteredVideos = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return VIDEOS.filter(video => {
      const matchCategory = activeCategory === 'all' || video.category === activeCategory
      if (!matchCategory) return false
      if (!normalized) return true
      return (
        video.title.toLowerCase().includes(normalized) ||
        video.description.toLowerCase().includes(normalized) ||
        video.categoryLabel.toLowerCase().includes(normalized) ||
        video.tools.some(tool => tool.toLowerCase().includes(normalized))
      )
    })
  }, [activeCategory, query])

  const handleResetFilters = () => {
    setActiveCategory('all')
    setQuery('')
  }

  return (
    <section
      id='video-work'
      aria-labelledby='portfolio-heading'
      className='bg-background scroll-mt-20 py-14 sm:py-20 lg:py-24'
    >
      <div className='mx-auto flex w-full max-w-6xl flex-col'>
        {/* Signature shadcnstudio portfolio-18 header with blur + slide down staggered reveals */}
        <div className='space-y-3 px-4 pb-12 sm:px-6 lg:px-8'>
          <MotionPreset fade blur slide={{ direction: 'down', offset: 40 }} transition={{ duration: 0.5 }}>
            <Badge variant='outline' className='h-6 rounded-none border-primary/30 text-(--text-accent)'>
              01 / Video Editing Portfolio
            </Badge>
          </MotionPreset>

          <div className='flex justify-between gap-6 max-md:flex-col md:items-end'>
            <h2
              id='portfolio-heading'
              className='font-display max-w-md text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl'
            >
              <MotionPreset
                component='span'
                className='block'
                fade
                blur
                slide={{ direction: 'down', offset: 45 }}
                delay={0.18}
                transition={{ duration: 0.5 }}
              >
                Kurasi 14 Karya
              </MotionPreset>
              <MotionPreset
                component='span'
                className='block text-(--text-accent)'
                fade
                blur
                slide={{ direction: 'down', offset: 45 }}
                delay={0.32}
                transition={{ duration: 0.5 }}
              >
                Video Editing
              </MotionPreset>
            </h2>

            <MotionPreset
              delay={0.22}
              fade
              blur
              slide={{ direction: 'down', offset: 45 }}
              transition={{ duration: 0.5 }}
            >
              <p className='text-(--text-secondary) max-w-xl text-base leading-relaxed text-pretty sm:text-lg'>
                Dikelompokkan dari liputan acara kampus, after movie, speedramp vertikal, profil lomba, hingga motion
                graphics. Pilih kategori atau klik kartu mana saja untuk memutar videonya langsung.
              </p>
            </MotionPreset>
          </div>
        </div>

        <MotionPreset delay={0.45} fade blur transition={{ duration: 0.5 }}>
          <Separator />
        </MotionPreset>

        {/* Category Filter (Mobile dropdown + Desktop tabs) & Real Search Filter */}
        <div className='flex flex-col justify-between gap-3.5 px-4 pt-8 sm:px-6 md:gap-4 lg:flex-row lg:items-center lg:px-8'>
          {/* Mobile (< md): Native accessible dropdown */}
          <div className='w-full md:hidden'>
            <label
              htmlFor='video-category-select'
              className='text-muted-foreground mb-1.5 block text-xs font-semibold tracking-[0.04em] uppercase'
            >
              Kategori Karya
            </label>
            <div className='relative'>
              <select
                id='video-category-select'
                value={activeCategory}
                onChange={event => setActiveCategory(event.target.value as VideoCategoryId)}
                className='border-input bg-card text-foreground min-h-11 w-full appearance-none rounded-lg border py-2.5 pr-10 pl-3.5 text-base font-semibold transition-colors outline-none focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
              >
                {VIDEO_CATEGORIES.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.label} ({categoryCounts[category.id]})
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden='true'
                className='text-muted-foreground pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2'
              />
            </div>
          </div>

          {/* Tablet/Desktop (>= md): Single-row pill tabs */}
          <Tabs
            value={activeCategory}
            onValueChange={value => setActiveCategory(value as VideoCategoryId)}
            className='hidden md:flex md:w-auto'
          >
            <TabsList aria-label='Filter kategori video'>
              {VIDEO_CATEGORIES.map(category => (
                <TabsTrigger key={category.id} value={category.id}>
                  <span>{category.label}</span>
                  <span className='text-xs opacity-75 tabular-nums'>({categoryCounts[category.id]})</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className='relative w-full lg:w-72'>
            <label htmlFor='video-search-input' className='sr-only'>
              Cari karya video berdasarkan judul atau software
            </label>
            <Search
              aria-hidden='true'
              className='text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2'
            />
            <Input
              id='video-search-input'
              type='search'
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder='Cari judul atau tool…'
              className='pr-10 pl-10'
            />
            {query && (
              <button
                type='button'
                onClick={() => setQuery('')}
                aria-label='Hapus kata kunci pencarian'
                className='text-muted-foreground hover:text-foreground absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md transition-colors'
              >
                <X aria-hidden='true' className='size-4' />
              </button>
            )}
          </div>
        </div>

        {/* Empty State (R-27) */}
        {filteredVideos.length === 0 ? (
          <div className='px-4 py-16 sm:px-6 lg:px-8'>
            <div className='border-border bg-card flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed px-6 py-14 text-center'>
              <span className='bg-secondary text-primary inline-flex size-12 items-center justify-center rounded-xl'>
                <Film aria-hidden='true' className='size-6' />
              </span>
              <div className='space-y-1.5'>
                <h3 className='text-lg font-semibold text-balance'>Tidak ada karya yang cocok</h3>
                <p className='text-muted-foreground max-w-md text-sm text-pretty'>
                  Pencarian untuk &ldquo;{query}&rdquo; di kategori ini belum menemukan video. Coba ganti kata kunci atau
                  tampilkan kembali seluruh 14 karya.
                </p>
              </div>
              <Button variant='outline' type='button' onClick={handleResetFilters} className='rounded-full px-5'>
                Reset Filter
              </Button>
            </div>
          </div>
        ) : (
          /* Signature shadcnstudio portfolio-18 two-column staggered blur+slide reveal & ±3deg tilt hover */
          <div
            key={activeCategory}
            className='grid gap-x-12 gap-y-14 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:gap-x-12.5 lg:gap-y-16 lg:px-8'
          >
            {filteredVideos.map((item, index) => (
              <MotionPreset
                key={item.id}
                component='article'
                delay={(index % 2) * 0.16}
                fade
                blur
                slide={{ direction: 'down', offset: 48 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className='group flex flex-col gap-6'
              >
                <button
                  type='button'
                  onClick={() => onPlayVideo(item, filteredVideos)}
                  aria-label={`Putar video ${item.title} (${item.duration})`}
                  className='relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'
                >
                  <div
                    className={cn(
                      'border-border bg-(--surface-media) relative aspect-video w-full overflow-hidden rounded-lg border shadow-sm transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:shadow-lg motion-reduce:transition-none',
                      index % 2 === 0
                        ? 'group-hover:-rotate-3 motion-reduce:group-hover:rotate-0'
                        : 'group-hover:rotate-3 motion-reduce:group-hover:rotate-0'
                    )}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.thumbnailAlt}
                      width={1280}
                      height={720}
                      loading='lazy'
                      decoding='async'
                      className={cn(
                        'size-full transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
                        item.orientation === 'portrait' ? 'bg-(--surface-media-portrait) object-contain' : 'object-cover'
                      )}
                    />

                    <div className='pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2'>
                      <Badge
                        variant='ghost'
                        className='bg-background/95 text-foreground border-border/70 rounded-md border px-2 py-0.5 text-xs font-semibold'
                      >
                        {item.categoryLabel}
                      </Badge>
                      <Badge
                        variant='ghost'
                        className='bg-(--surface-media)/90 text-(--media-foreground) rounded-md border border-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums'
                      >
                        {item.duration}
                      </Badge>
                    </div>

                    <span
                      aria-hidden='true'
                      className='bg-primary text-primary-foreground absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                    >
                      <Play className='ml-0.5 size-4.5 fill-current' />
                    </span>
                  </div>
                </button>

                <div className='flex items-start justify-between gap-4 md:gap-6'>
                  <div className='flex min-w-0 flex-col gap-2'>
                    <h3 className='font-display text-xl leading-snug font-bold tracking-tight text-balance sm:text-2xl'>
                      {item.title}
                    </h3>
                    <p className='text-(--text-secondary) text-sm leading-relaxed text-pretty sm:text-base'>
                      {item.description}
                    </p>
                    <p className='text-muted-foreground text-xs font-medium'>
                      {item.tools.join(' · ')} · {item.orientation === 'portrait' ? 'Vertikal 9:16' : 'Lanskap 16:9'}
                    </p>
                  </div>

                  <Button
                    variant='outline'
                    size='sm'
                    type='button'
                    onClick={() => onPlayVideo(item, filteredVideos)}
                    className='group-hover:border-primary group-hover:bg-primary! group-hover:text-primary-foreground! min-h-11 shrink-0 gap-2 rounded-full bg-clip-border px-4 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-200'
                  >
                    <Play aria-hidden='true' className='size-3.5' />
                    Putar Video
                  </Button>
                </div>
              </MotionPreset>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
