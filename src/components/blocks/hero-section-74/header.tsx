'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useTheme } from 'next-themes'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SatriaLogo } from '@/components/brand/satria-logo'

import {
  VIEW_ORDER,
  buttonClass,
  useReducedMotion,
  type ViewCopyType,
  type ViewId
} from '@/components/blocks/hero-section-74/data'

const DOT_CLASS =
  'bg-primary size-1.5 shrink-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]'
const DOT_HIDDEN = 'scale-0 group-hover:scale-100 group-focus-visible:scale-100'

export type NavigationType = {
  brand: { name: string; suffix: string }
  action: { label: string }
}

type HeaderProps = {
  navigationData: NavigationType
  views: Record<ViewId, ViewCopyType>
  view: ViewId
  onViewChange: (view: ViewId) => void
  onOpenContact: () => void
}

export default function Header({ navigationData, views, view, onViewChange, onOpenContact }: HeaderProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const isReducedMotion = useReducedMotion()

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const root = header.closest<HTMLElement>('[data-satria-root]')
    const measure = () => root?.style.setProperty('--satria-nav-space', `${header.offsetHeight}px`)
    const observer = new ResizeObserver(measure)
    measure()
    observer.observe(header)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleView = (next: ViewId) => {
    onViewChange(next)
    setIsOpen(false)

    // When scrolled down past the hero, jump directly to the matching page section
    if (window.scrollY > 240) {
      const targetHref = views[next].sectionHref
      if (targetHref === '#top') {
        window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' })
      } else {
        document.querySelector(targetHref)?.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth' })
      }
    }
  }

  return (
    <header ref={headerRef} className='sticky top-0 z-40'>
      <nav
        aria-label='Navigasi utama'
        className={cn(
          'relative border-b border-transparent transition-[background-color,border-color,box-shadow] duration-300',
          (isScrolled || isOpen) &&
            'border-border bg-background/95 shadow-[0_10px_24px_-18px_var(--header-shadow)] backdrop-blur-md'
        )}
      >
        <div className='mx-auto max-w-[1760px] px-4 sm:px-6 lg:px-8'>
          <div
            className={cn(
              'border-border flex h-[4.5rem] items-center justify-between border-b transition-[border-color] duration-300 lg:mx-1.5',
              (isScrolled || isOpen) && 'border-transparent'
            )}
          >
            <a
              href='#top'
              onClick={e => {
                e.preventDefault()
                onViewChange('home')
                window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' })
              }}
              aria-label={`${navigationData.brand.name}${navigationData.brand.suffix}, kembali ke atas`}
              className='text-foreground font-display flex min-h-11 items-center gap-2.5 text-[1.3rem] font-extrabold tracking-[-0.04em] max-sm:gap-2 max-sm:text-[1.15rem]'
            >
              <SatriaLogo size={32} className='size-8 max-sm:size-7' />
              <span>
                {navigationData.brand.name}
                <span className='text-muted-foreground font-semibold max-[360px]:hidden'>
                  {navigationData.brand.suffix}
                </span>
              </span>
            </a>

            <ul className='hidden items-center gap-1 lg:flex'>
              {VIEW_ORDER.map(id => (
                <li key={id}>
                  <Button
                    variant='unstyled'
                    size='sm'
                    type='button'
                    aria-current={view === id ? 'page' : undefined}
                    onClick={() => handleView(id)}
                    className={buttonClass(
                      'group inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring',
                      view === id
                        ? 'bg-secondary/80 text-(--text-accent)'
                        : 'hover:bg-secondary/60 hover:text-foreground focus-visible:text-foreground text-(--text-secondary)'
                    )}
                  >
                    <span aria-hidden='true' className={cn(DOT_CLASS, view === id ? 'scale-100' : DOT_HIDDEN)} />
                    {views[id].label}
                  </Button>
                </li>
              ))}
            </ul>

            <div className='flex items-center gap-2 max-sm:gap-1.5'>
              <Button
                variant='ghost'
                size='sm'
                type='button'
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                aria-label='Ubah tema Light atau Dark mode'
                className={buttonClass(
                  'border-border bg-card text-foreground hover:bg-secondary inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring'
                )}
              >
                <Sun aria-hidden='true' className='hidden size-4.5 dark:block' strokeWidth={2.1} />
                <Moon aria-hidden='true' className='size-4.5 dark:hidden' strokeWidth={2.1} />
              </Button>

              <Button
                variant='unstyled'
                size='sm'
                type='button'
                onClick={onOpenContact}
                className={buttonClass(
                  'bg-primary text-primary-foreground group hover:text-background focus-visible:text-background relative isolate inline-flex min-h-11 items-center gap-1.5 overflow-hidden rounded-full pr-3.5 pl-4.5 text-[0.9rem] font-semibold whitespace-nowrap transition-[color,transform] duration-150 ease-out enabled:active:scale-[0.96] max-sm:hidden sm:inline-flex motion-reduce:transition-none'
                )}
              >
                <span aria-hidden='true' className='satria-fill bg-foreground absolute inset-0 -z-10' />
                {navigationData.action.label}
                <ArrowUpRight
                  aria-hidden='true'
                  className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  strokeWidth={2.2}
                />
              </Button>

              <Button
                variant='ghost'
                size='sm'
                type='button'
                onClick={() => setIsOpen(open => !open)}
                aria-expanded={isOpen}
                aria-controls='satria-mobile-menu'
                aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className={buttonClass(
                  'border-border bg-card text-foreground hover:bg-secondary inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors duration-200 lg:hidden'
                )}
              >
                {isOpen ? (
                  <>
                    <X aria-hidden='true' className='size-4.5' />
                    <span>Tutup</span>
                  </>
                ) : (
                  <>
                    <Menu aria-hidden='true' className='size-4.5' />
                    <span>Menu</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <m.div
              id='satria-mobile-menu'
              initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className='border-border bg-card absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-2xl border p-3 shadow-xl sm:inset-x-6 lg:hidden'
            >
              <ul className='flex flex-col gap-1'>
                {VIEW_ORDER.map(id => (
                  <li key={id}>
                    <Button
                      variant='ghost'
                      size='sm'
                      type='button'
                      aria-current={view === id ? 'page' : undefined}
                      onClick={() => handleView(id)}
                      className={buttonClass(
                        'group hover:bg-secondary flex min-h-12 w-full items-center gap-2.5 rounded-xl px-3.5 text-left text-[1rem] font-semibold',
                        view === id ? 'bg-secondary text-(--text-accent)' : 'text-foreground'
                      )}
                    >
                      <span aria-hidden='true' className={cn(DOT_CLASS, view === id ? 'scale-100' : DOT_HIDDEN)} />
                      {views[id].label}
                    </Button>
                  </li>
                ))}
              </ul>
              <div className='border-border mt-3 border-t pt-3'>
                <Button
                  variant='default'
                  type='button'
                  onClick={() => {
                    setIsOpen(false)
                    onOpenContact()
                  }}
                  className='w-full rounded-full'
                >
                  {navigationData.action.label}
                </Button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
