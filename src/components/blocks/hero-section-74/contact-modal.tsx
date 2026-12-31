'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, CalendarPlus, Check, ChevronLeft, ChevronRight, Clock, Copy, Globe, Mail, Video, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { PHOTOS, PROFILE } from '@/lib/portfolio-data'
import { CONTACT_SCHEDULE, buttonClass, useReducedMotion } from '@/components/blocks/hero-section-74/data'

const EASE = [0.23, 1, 0.32, 1] as const
const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea'
const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

type Step = 'time' | 'details' | 'done'

const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
const sameDay = (a: Date, b: Date) => a.getTime() === dayStart(b).getTime()

const monthGrid = (month: Date) => {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const blanks = (first.getDay() + 6) % 7
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  return [
    ...Array.from({ length: blanks }, () => null),
    ...Array.from({ length: days }, (_, index) => new Date(month.getFullYear(), month.getMonth(), index + 1))
  ]
}

const DAY_FMT = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const MONTH_FMT = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' })

const icsHref = (date: Date, time: string, visitorName: string, topic: string | null) => {
  const [hours, minutes] = time.split(':').map(Number)
  // Asia/Jakarta is UTC+7
  const startUtc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), hours - 7, minutes))
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000)

  const stamp = (value: Date) =>
    value
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')

  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//satria.imka//schedule//ID',
    'BEGIN:VEVENT',
    `UID:${stamp(startUtc)}-satria-imka`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(startUtc)}`,
    `DTEND:${stamp(endUtc)}`,
    `SUMMARY:Diskusi Proyek dengan ${PROFILE.name}${visitorName ? ` & ${visitorName}` : ''}`,
    `DESCRIPTION:Topik: ${topic ?? 'Diskusi proyek'} (${PROFILE.email})`,
    `LOCATION:${CONTACT_SCHEDULE.place}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n')

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`
}

const getFirstBookableDate = (today: Date) => {
  const candidate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
  if (candidate.getDay() === 0) {
    candidate.setDate(candidate.getDate() + 1)
  }
  return candidate
}

export default function ContactModal({ onClose }: { onClose: () => void }) {
  const [today] = useState(() => dayStart(new Date()))
  const [firstBookable] = useState(() => getFirstBookableDate(today))
  const [month, setMonth] = useState(() => new Date(firstBookable.getFullYear(), firstBookable.getMonth(), 1))
  const [day, setDay] = useState<Date | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [step, setStep] = useState<Step>('time')
  const [topic, setTopic] = useState<string | null>(CONTACT_SCHEDULE.topics[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [copiedSummary, setCopiedSummary] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const isReducedMotion = useReducedMotion()

  const lastDay = new Date(today.getTime() + CONTACT_SCHEDULE.daysAhead * 24 * 60 * 60 * 1000)
  const isFirstMonth =
    month.getFullYear() === firstBookable.getFullYear() && month.getMonth() === firstBookable.getMonth()
  const isLastMonth = month.getFullYear() === lastDay.getFullYear() && month.getMonth() === lastDay.getMonth()

  const isOpenDate = (date: Date) => {
    const weekday = date.getDay()
    return date > today && date <= lastDay && weekday !== 0
  }

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = overflow
      if (!document.activeElement || document.activeElement === document.body) {
        opener?.focus({ preventScroll: true })
      }
    }
  }, [])

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true })
    panelRef.current?.scrollTo({ top: 0 })
  }, [step])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: { name?: string; email?: string } = {}
    if (!name.trim()) nextErrors.name = 'Isi nama lengkap kamu.'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Masukkan email dengan format nama@domain.com.'
    }
    setErrors(nextErrors)
    if (nextErrors.name) {
      nameInputRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus()
      return
    }
    setStep('done')
  }

  const summaryText = day && time
    ? `Halo Satria,\n\nNama: ${name}\nEmail: ${email}\nTopik: ${topic ?? 'Diskusi Proyek'}\nUsulan Jadwal: ${DAY_FMT.format(day)}, pukul ${time} WIB\nCatatan: ${notes.trim() || '-'}`
    : ''

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portofolio] ${topic ?? 'Diskusi Proyek'} - ${name}`
  )}&body=${encodeURIComponent(summaryText)}`

  const fade = {
    initial: isReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10 },
    animate: { opacity: 1, x: 0 },
    exit: isReducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 },
    transition: { duration: 0.22, ease: EASE }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6' onKeyDown={handleKeyDown}>
      <motion.div
        aria-hidden='true'
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.16 } }}
        transition={{ duration: 0.22 }}
        className='absolute inset-0 bg-(--surface-scrim)'
      />

      <motion.div
        ref={panelRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='satria-contact-title'
        tabIndex={-1}
        initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.16 } }}
        transition={{ duration: 0.3, ease: EASE }}
        className='bg-card text-foreground border-border relative grid max-h-[94dvh] w-full max-w-[960px] overflow-y-auto overscroll-contain rounded-t-2xl border shadow-2xl outline-none sm:max-h-[90dvh] sm:rounded-2xl md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]'
      >
        <aside className='border-border flex flex-col gap-5 border-b p-5 sm:p-7 md:border-r md:border-b-0'>
          <div className='flex items-center justify-between gap-3'>
            <div className='flex items-center gap-3'>
              <img
                src={PHOTOS.seasideFront.src}
                alt={PROFILE.name}
                width={48}
                height={48}
                style={{ objectPosition: '50% 68%' }}
                className='size-12 rounded-full bg-(--surface-subtle) object-cover'
              />
              <div className='flex flex-col'>
                <span className='text-base font-semibold'>{PROFILE.name}</span>
                <span className='text-muted-foreground text-xs'>{PROFILE.email}</span>
              </div>
            </div>
            <Button
              variant='unstyled'
              size='sm'
              type='button'
              onClick={onClose}
              aria-label='Tutup dialog kontak'
              className={buttonClass(
                'text-foreground hover:bg-secondary inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors md:hidden'
              )}
            >
              <X aria-hidden='true' className='size-5' />
            </Button>
          </div>

          <div className='flex flex-col gap-2.5'>
            <h2
              id='satria-contact-title'
              className='font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance'
            >
              {CONTACT_SCHEDULE.title}
            </h2>
            <p className='text-sm leading-relaxed text-pretty text-(--text-secondary)'>{CONTACT_SCHEDULE.intro}</p>
          </div>

          <ul className='flex flex-col gap-2.5 text-sm text-(--text-secondary)'>
            <li className='flex items-center gap-2.5'>
              <Clock aria-hidden='true' className='size-4 text-(--text-accent)' />
              {CONTACT_SCHEDULE.duration}
            </li>
            <li className='flex items-center gap-2.5'>
              <Video aria-hidden='true' className='size-4 text-(--text-accent)' />
              {CONTACT_SCHEDULE.place}
            </li>
            <li className='flex items-center gap-2.5'>
              <Globe aria-hidden='true' className='size-4 text-(--text-accent)' />
              {CONTACT_SCHEDULE.timeZoneLabel}
            </li>
          </ul>

          {day && time && step !== 'time' && (
            <Card className='bg-secondary/70 border-border flex flex-col gap-1 rounded-xl p-4 shadow-none'>
              <span className='text-muted-foreground text-xs font-semibold uppercase'>Jadwal dipilih</span>
              <span className='text-sm font-semibold'>{DAY_FMT.format(day)}</span>
              <span className='text-xs text-(--text-secondary) tabular-nums'>{time} WIB</span>
            </Card>
          )}

          <ol aria-label='Langkah pengisian' className='mt-auto flex items-center gap-2 pt-2'>
            {(['time', 'details', 'done'] as Step[]).map((id, index) => (
              <li
                key={id}
                aria-current={step === id ? 'step' : undefined}
                className={cn(
                  'h-1.5 flex-1 rounded-full transition-colors duration-300',
                  ['time', 'details', 'done'].indexOf(step) >= index ? 'bg-primary' : 'bg-border'
                )}
              >
                <span className='sr-only'>{['Pilih waktu', 'Isi detail', 'Siap kirim'][index]}</span>
              </li>
            ))}
          </ol>
        </aside>

        <div className='relative flex min-h-[29rem] flex-col p-5 sm:p-7'>
          <Button
            variant='unstyled'
            size='sm'
            type='button'
            onClick={onClose}
            aria-label='Tutup dialog kontak'
            className={buttonClass(
              'text-foreground hover:bg-secondary absolute top-4 right-4 hidden size-11 items-center justify-center rounded-full transition-colors md:inline-flex'
            )}
          >
            <X aria-hidden='true' className='size-5' />
          </Button>

          <AnimatePresence mode='wait' initial={false}>
            {step === 'time' && (
              <motion.div key='time' {...fade} className='flex flex-1 flex-col gap-5'>
                <div className='space-y-1 pr-10'>
                  <h3 className='text-lg font-semibold'>Pilih hari dan jam (WIB)</h3>
                  <p className='text-muted-foreground text-xs'>
                    Tersedia Senin sampai Sabtu (hari Minggu libur).
                  </p>
                </div>

                <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_11.5rem]'>
                  <div className='flex flex-col gap-3'>
                    <div className='flex items-center justify-between'>
                      <span aria-live='polite' className='text-sm font-semibold'>
                        {MONTH_FMT.format(month)}
                      </span>
                      <div className='flex items-center gap-1'>
                        <Button
                          variant='unstyled'
                          size='sm'
                          type='button'
                          aria-label='Bulan sebelumnya'
                          disabled={isFirstMonth}
                          onClick={() => setMonth(c => new Date(c.getFullYear(), c.getMonth() - 1, 1))}
                          className={buttonClass(
                            'text-foreground hover:bg-secondary inline-flex size-9 items-center justify-center rounded-full transition-colors disabled:opacity-30'
                          )}
                        >
                          <ChevronLeft aria-hidden='true' className='size-4' />
                        </Button>
                        <Button
                          variant='unstyled'
                          size='sm'
                          type='button'
                          aria-label='Bulan berikutnya'
                          disabled={isLastMonth}
                          onClick={() => setMonth(c => new Date(c.getFullYear(), c.getMonth() + 1, 1))}
                          className={buttonClass(
                            'text-foreground hover:bg-secondary inline-flex size-9 items-center justify-center rounded-full transition-colors disabled:opacity-30'
                          )}
                        >
                          <ChevronRight aria-hidden='true' className='size-4' />
                        </Button>
                      </div>
                    </div>

                    <div className='text-muted-foreground grid grid-cols-7 text-center text-xs font-semibold'>
                      {WEEKDAYS.map(weekday => (
                        <span key={weekday} className='py-1'>
                          {weekday}
                        </span>
                      ))}
                    </div>

                    <div className='grid grid-cols-7 gap-1.5'>
                      {monthGrid(month).map((date, index) => {
                        if (!date) return <span key={`blank-${index}`} />
                        const available = isOpenDate(date)
                        const picked = day !== null && sameDay(day, date)
                        return (
                          <Button
                            variant='unstyled'
                            size='sm'
                            key={date.getTime()}
                            type='button'
                            disabled={!available}
                            aria-pressed={picked}
                            aria-label={DAY_FMT.format(date)}
                            onClick={() => {
                              setDay(date)
                              setTime(null)
                            }}
                            className={buttonClass(
                              'relative flex aspect-square items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-150',
                              picked &&
                                'bg-primary border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-xs ring-2 ring-primary/25',
                              !picked &&
                                available &&
                                'bg-secondary/85 border-transparent text-foreground hover:border-primary/40 hover:bg-primary/15 hover:text-(--text-accent)',
                              !available && 'border-transparent bg-transparent text-muted-foreground/40'
                            )}
                          >
                            {date.getDate()}
                          </Button>
                        )
                      })}
                    </div>
                  </div>

                  <div className='border-border flex flex-col gap-3 lg:border-l lg:pl-5'>
                    <span className='text-muted-foreground text-xs font-semibold uppercase'>
                      {day ? 'Slot waktu WIB' : 'Pilih tanggal'}
                    </span>
                    {day ? (
                      <div className='flex flex-col gap-2.5'>
                        <p className='text-foreground text-xs font-medium'>{DAY_FMT.format(day)}</p>
                        <ul className='grid grid-cols-2 gap-2 lg:grid-cols-1'>
                          {CONTACT_SCHEDULE.slots.map(slot => {
                            const selected = time === slot
                            return (
                              <li key={slot}>
                                <Button
                                  variant='unstyled'
                                  size='sm'
                                  type='button'
                                  aria-pressed={selected}
                                  onClick={() => setTime(slot)}
                                  className={buttonClass(
                                    'flex min-h-11 w-full items-center justify-center rounded-lg border text-sm font-semibold tabular-nums transition-colors duration-150',
                                    selected
                                      ? 'bg-primary border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-xs'
                                      : 'border-border bg-background text-foreground hover:border-primary hover:bg-secondary/80 hover:text-(--text-accent)'
                                  )}
                                >
                                  {slot} WIB
                                </Button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    ) : (
                      <div className='border-border bg-secondary/45 text-muted-foreground flex flex-1 items-center justify-center rounded-xl border border-dashed p-4 text-center text-xs leading-relaxed'>
                        Pilih salah satu tanggal aktif di kalender untuk menampilkan pilihan jam WIB.
                      </div>
                    )}
                  </div>
                </div>

                <div className='border-border mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className='text-(--text-accent) hover:text-primary text-sm font-semibold underline underline-offset-4 transition-colors'
                  >
                    Atau kirim email langsung
                  </a>
                  <Button
                    type='button'
                    disabled={!day || !time}
                    onClick={() => setStep('details')}
                    className='rounded-full px-6 disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100'
                  >
                    Lanjut isi detail
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'details' && (
              <motion.form key='details' {...fade} noValidate onSubmit={handleSubmit} className='flex flex-1 flex-col gap-4'>
                <div className='flex items-center gap-2'>
                  <Button
                    variant='ghost'
                    size='icon'
                    type='button'
                    onClick={() => setStep('time')}
                    aria-label='Kembali ke pemilihan waktu'
                    className='-ml-2 size-10 rounded-full'
                  >
                    <ArrowLeft aria-hidden='true' className='size-4' />
                  </Button>
                  <h3 className='text-lg font-semibold'>Detail singkat proyek kamu</h3>
                </div>

                <div className='grid gap-4 sm:grid-cols-2'>
                  <div className='flex flex-col gap-1.5'>
                    <label htmlFor='contact-name' className='text-sm font-semibold'>
                      Nama lengkap
                    </label>
                    <Input
                      ref={nameInputRef}
                      id='contact-name'
                      required
                      name='name'
                      autoComplete='name'
                      value={name}
                      onChange={event => {
                        setName(event.target.value)
                        if (errors.name) setErrors(prev => ({ ...prev, name: undefined }))
                      }}
                      placeholder='Contoh: Raka Pratama'
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    />
                    {errors.name && (
                      <p id='contact-name-error' role='alert' className='text-destructive text-xs font-medium'>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className='flex flex-col gap-1.5'>
                    <label htmlFor='contact-email' className='text-sm font-semibold'>
                      Alamat email
                    </label>
                    <Input
                      ref={emailInputRef}
                      id='contact-email'
                      required
                      type='email'
                      name='email'
                      autoComplete='email'
                      value={email}
                      onChange={event => {
                        setEmail(event.target.value)
                        if (errors.email) setErrors(prev => ({ ...prev, email: undefined }))
                      }}
                      placeholder='nama@domain.com'
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email && (
                      <p id='contact-email-error' role='alert' className='text-destructive text-xs font-medium'>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className='flex flex-col gap-2'>
                  <legend className='mb-1 text-sm font-semibold'>Topik kolaborasi</legend>
                  <div className='flex flex-wrap gap-2'>
                    {CONTACT_SCHEDULE.topics.map(item => (
                      <Button
                        key={item}
                        variant='unstyled'
                        size='sm'
                        type='button'
                        aria-pressed={topic === item}
                        onClick={() => setTopic(item)}
                        className={buttonClass(
                          'inline-flex min-h-10 items-center justify-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-150',
                          topic === item
                            ? 'bg-primary border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/60 hover:bg-secondary/80 hover:text-(--text-accent)'
                        )}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>
                </fieldset>

                <div className='flex flex-col gap-1.5'>
                  <label htmlFor='contact-notes' className='text-sm font-semibold'>
                    Catatan singkat <span className='text-muted-foreground font-normal'>(opsional)</span>
                  </label>
                  <Textarea
                    id='contact-notes'
                    name='notes'
                    rows={3}
                    value={notes}
                    onChange={event => setNotes(event.target.value)}
                    placeholder='Contoh: After movie acara kampus, target tayang 20 Januari…'
                  />
                </div>

                <div className='mt-auto flex justify-end pt-2'>
                  <Button type='submit' className='rounded-full px-6'>
                    Siapkan Ringkasan Jadwal
                  </Button>
                </div>
              </motion.form>
            )}

            {step === 'done' && day && time && (
              <motion.div
                key='done'
                {...fade}
                aria-live='polite'
                className='flex flex-1 flex-col items-start justify-center gap-5 py-4'
              >
                <span className='bg-primary text-primary-foreground inline-flex size-12 items-center justify-center rounded-full'>
                  <Check aria-hidden='true' className='size-6' />
                </span>
                <div className='flex flex-col gap-2'>
                  <h3 className='font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl'>
                    Ringkasan siap dikirim, {name.trim().split(' ')[0]}
                  </h3>
                  <p className='text-sm leading-relaxed text-pretty text-(--text-secondary)'>
                    Jadwal usulan: <strong>{DAY_FMT.format(day)}</strong> pukul <strong>{time} WIB</strong> ({topic}).
                    Karena website ini berjalan statis tanpa server email otomatis, klik tombol di bawah untuk membuka
                    aplikasi email kamu atau menyalin ringkasan pesan ke {PROFILE.email}.
                  </p>
                </div>

                <div className='flex flex-wrap items-center gap-3'>
                  <Button
                    nativeButton={false}
                    render={<a href={mailtoUrl} />}
                    className='rounded-full px-5'
                  >
                    <Mail aria-hidden='true' className='size-4' />
                    Kirim via Email
                  </Button>

                  <Button
                    variant='outline'
                    type='button'
                    onClick={() => {
                      navigator.clipboard?.writeText(summaryText).then(() => {
                        setCopiedSummary(true)
                        window.setTimeout(() => setCopiedSummary(false), 2200)
                      })
                    }}
                    className='rounded-full px-4'
                  >
                    {copiedSummary ? <Check aria-hidden='true' className='size-4' /> : <Copy aria-hidden='true' className='size-4' />}
                    {copiedSummary ? 'Ringkasan tersalin' : 'Salin Ringkasan'}
                  </Button>

                  <Button
                    variant='outline'
                    nativeButton={false}
                    render={<a href={icsHref(day, time, name, topic)} download='diskusi-satria-imka.ics' />}
                    className='rounded-full px-4'
                  >
                    <CalendarPlus aria-hidden='true' className='size-4' />
                    Simpan Kalender (.ics)
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
