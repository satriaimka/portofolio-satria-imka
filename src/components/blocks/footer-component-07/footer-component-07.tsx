'use client'

import { Instagram, Mail, MessageSquareText } from 'lucide-react'

import { Separator } from '@/components/ui/separator'
import { CraftButton, CraftButtonIcon, CraftButtonLabel } from '@/components/ui/craft-button'
import { SatriaLogo } from '@/components/brand/satria-logo'
import { PROFILE } from '@/lib/portfolio-data'

type FooterComponent07Props = {
  onOpenContact: () => void
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Video Work', href: '#video-work' },
  { label: 'Data Science', href: '#data-science' },
  { label: 'About', href: '#about' }
] as const

export default function FooterComponent07({ onOpenContact }: FooterComponent07Props) {
  return (
    <footer id='contact' className='bg-card border-border scroll-mt-20 border-t'>
      <div className='border-border mx-auto flex max-w-3xl justify-center border-x px-6 py-8 xl:max-w-6xl'>
        <a
          href='#top'
          aria-label='Satria Imka, kembali ke bagian atas halaman'
          className='flex flex-col items-center gap-3'
        >
          <SatriaLogo size={48} className='size-12' />
          <span className='font-display text-lg font-extrabold tracking-[0.06em] uppercase'>{PROFILE.name}</span>
        </a>
      </div>

      <Separator />

      <div className='border-border mx-auto flex max-w-3xl flex-col items-center gap-6 border-x px-6 py-10 text-center xl:max-w-6xl'>
        <h2 className='font-display max-w-md text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance md:text-3xl lg:text-4xl'>
          Punya proyek video atau ide kolaborasi data?
        </h2>

        <CraftButton type='button' onClick={onOpenContact}>
          <CraftButtonLabel>Diskusi Proyek</CraftButtonLabel>
          <CraftButtonIcon>
            <MessageSquareText aria-hidden='true' className='size-3.5' />
          </CraftButtonIcon>
        </CraftButton>
      </div>

      <Separator />

      <nav
        aria-label='Navigasi footer'
        className='border-border mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 border-x px-6 py-6 xl:max-w-6xl'
      >
        {FOOTER_LINKS.map((link, index) => (
          <span key={link.href} className='inline-flex items-center gap-4'>
            {index > 0 && <Separator orientation='vertical' aria-hidden='true' render={<span />} className='inline-block h-4 w-px' />}
            <a
              href={link.href}
              className='text-(--text-secondary) link-animated hover:text-foreground inline-flex min-h-11 items-center text-base font-medium transition-colors'
            >
              {link.label}
            </a>
          </span>
        ))}
      </nav>

      <Separator />

      <div className='border-border mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 border-x px-6 py-7 sm:flex-row xl:max-w-6xl'>
        <div className='flex flex-wrap items-center justify-center gap-4'>
          <a
            href={`mailto:${PROFILE.email}`}
            className='text-foreground hover:text-primary inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors'
          >
            <Mail aria-hidden='true' className='size-4 text-(--text-accent)' />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.instagramUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-foreground hover:text-primary inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors'
          >
            <Instagram aria-hidden='true' className='size-4 text-(--text-accent)' />
            {PROFILE.instagramHandle}
          </a>
        </div>

        <p className='text-muted-foreground text-sm'>
          &copy; 2026 {PROFILE.name} · {PROFILE.shortLocation}
        </p>
      </div>
    </footer>
  )
}
