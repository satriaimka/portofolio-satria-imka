'use client'

import { BarChart3, Binary, BrainCircuit, Clock3, GraduationCap } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { MotionPreset } from '@/components/ui/motion-preset'
import { DATA_SCIENCE_PILLARS, DATA_SCIENCE_UPCOMING, PROFILE } from '@/lib/portfolio-data'

const PILLAR_ICONS = [BarChart3, Binary, BrainCircuit] as const

type DataScienceTrackProps = {
  onOpenContact: () => void
}

export default function DataScienceTrack({ onOpenContact }: DataScienceTrackProps) {
  return (
    <section
      id='data-science'
      aria-labelledby='data-science-heading'
      className='border-border bg-secondary/45 scroll-mt-20 border-y py-14 sm:py-20 lg:py-28'
    >
      <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
        <div className='grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14'>
          {/* Sticky left editorial anchor (breaks section rhythm from portfolio-18's 2-column grid) */}
          <div className='flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start'>
            <MotionPreset fade slide={{ direction: 'up', offset: 18 }}>
              <p className='text-(--text-accent) text-sm font-semibold tracking-[0.04em] uppercase'>
                02 / Data Science Track
              </p>
            </MotionPreset>

            <MotionPreset component='h2' fade slide={{ direction: 'up', offset: 22 }} delay={0.08}>
              <span
                id='data-science-heading'
                className='font-display block text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.75rem]'
              >
                Membangun Fondasi Data Science Secara Bertahap
              </span>
            </MotionPreset>

            <p className='text-(--text-secondary) text-base leading-relaxed text-pretty'>
              Saya belum mempublikasikan portofolio proyek Data Science di halaman ini. Sebagai mahasiswa{' '}
              <strong>{PROFILE.major}</strong> peminatan <strong>{PROFILE.specialization}</strong> di{' '}
              <strong>{PROFILE.campus}</strong>, saat ini saya fokus mematangkan konsep inti sebelum merilis studi kasus
              pertama yang benar-benar terverifikasi.
            </p>

            <div className='border-border bg-card flex items-start gap-3.5 rounded-xl border p-4'>
              <span className='bg-primary/10 text-primary mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg'>
                <GraduationCap aria-hidden='true' className='size-5' />
              </span>
              <div className='space-y-1 text-sm'>
                <p className='font-semibold'>{PROFILE.campus}</p>
                <p className='text-muted-foreground'>
                  {PROFILE.major} · Peminatan {PROFILE.specialization}
                </p>
              </div>
            </div>

            <div className='pt-1'>
              <Button type='button' onClick={onOpenContact} className='rounded-full px-6'>
                Diskusi Proyek
              </Button>
            </div>
          </div>

          {/* Right structured learning timeline + honest Coming Soon publication queue */}
          <div className='flex flex-col gap-10'>
            <div className='relative space-y-6 pl-8 sm:pl-10'>
              <div aria-hidden='true' className='bg-border absolute top-3 bottom-3 left-3 w-px sm:left-3.5' />

              {DATA_SCIENCE_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index]
                return (
                  <MotionPreset
                    key={pillar.step}
                    fade
                    slide={{ direction: 'up', offset: 20 }}
                    delay={index * 0.08}
                    className='relative'
                  >
                    <span
                      aria-hidden='true'
                      className='bg-primary text-primary-foreground ring-background absolute top-5 -left-8 flex size-6 items-center justify-center rounded-full text-[0.7rem] font-bold ring-4 sm:-left-10 sm:size-7'
                    >
                      {pillar.step}
                    </span>

                    <Card className='bg-card border-border gap-4 rounded-2xl border py-5 shadow-none'>
                      <CardHeader className='flex-row items-start justify-between gap-3 px-5'>
                        <div className='flex items-center gap-3'>
                          <span className='bg-secondary text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-lg'>
                            <Icon aria-hidden='true' className='size-4.5' />
                          </span>
                          <CardTitle className='font-display text-xl font-bold'>{pillar.title}</CardTitle>
                        </div>
                        <Badge variant='secondary'>{pillar.status}</Badge>
                      </CardHeader>

                      <CardContent className='space-y-4 px-5'>
                        <CardDescription className='text-(--text-secondary) text-sm leading-relaxed text-pretty'>
                          {pillar.summary}
                        </CardDescription>
                        <ul className='flex flex-wrap gap-2'>
                          {pillar.focusPoints.map(point => (
                            <li
                              key={point}
                              className='border-border bg-background text-foreground rounded-md border px-2.5 py-1 text-xs font-medium'
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </MotionPreset>
                )
              })}
            </div>

            <Separator />

            {/* Honest empty/upcoming project state (R-27 & R-38) */}
            <div className='space-y-4'>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <h3 className='font-display text-xl font-bold text-balance'>Antrean Publikasi Proyek Data</h3>
                <Badge variant='outline' className='gap-1.5'>
                  <Clock3 aria-hidden='true' className='size-3.5 text-(--text-accent)' />
                  Coming soon
                </Badge>
              </div>
              <p className='text-muted-foreground text-sm leading-relaxed text-pretty'>
                Bagian ini sengaja dibiarkan tanpa studi kasus fiktif. Notebook analisis dan model prediksi pertama akan
                langsung ditautkan di slot berikut setelah selesai dikerjakan.
              </p>

              <div className='grid gap-4 sm:grid-cols-2'>
                {DATA_SCIENCE_UPCOMING.map(item => (
                  <div
                    key={item.id}
                    className='border-border bg-card/75 flex flex-col justify-between gap-3 rounded-xl border border-dashed p-5'
                  >
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between gap-2'>
                        <span className='text-muted-foreground text-xs font-semibold uppercase'>{item.slot}</span>
                        <Badge variant='secondary'>{item.status}</Badge>
                      </div>
                      <h4 className='text-base font-semibold'>{item.title}</h4>
                      <p className='text-muted-foreground text-sm leading-relaxed'>{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
