'use client'

import { Card, CardContent } from '@/components/ui/card'
import { MotionPreset } from '@/components/ui/motion-preset'
import ProfileCarousel from '@/components/blocks/about-us-page-30/profile-carousel'
import EditingDeskCard from '@/components/blocks/about-us-page-30/editing-desk-card'
import TripFolderCard from '@/components/blocks/about-us-page-30/trip-folder-card'
import SurpriseNote from '@/components/blocks/about-us-page-30/surprise-note'
import { PROFILE } from '@/lib/portfolio-data'

export default function AboutUsPage30() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='bg-background scroll-mt-20 py-14 sm:py-20 lg:py-28'
    >
      <div className='mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:space-y-14 lg:px-8'>
        <div className='flex flex-col justify-between gap-4 md:flex-row md:items-end'>
          <div className='space-y-2'>
            <MotionPreset fade blur slide={{ direction: 'down', offset: 50 }} transition={{ duration: 0.5 }}>
              <p className='text-(--text-accent) text-sm font-semibold tracking-[0.04em] uppercase'>
                03 / About Me
              </p>
            </MotionPreset>
            <MotionPreset
              component='h2'
              fade
              blur
              slide={{ direction: 'down', offset: 50 }}
              delay={0.2}
              transition={{ duration: 0.5 }}
            >
              <span
                id='about-heading'
                className='font-display block text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl'
              >
                Orang di Balik Timeline &amp; Dataset
              </span>
            </MotionPreset>
          </div>

          <p className='text-(--text-secondary) max-w-md text-sm leading-relaxed text-pretty sm:text-base'>
            {PROFILE.name}, mahasiswa {PROFILE.campus} ({PROFILE.major}, peminatan {PROFILE.specialization}) yang
            berdomisili di {PROFILE.shortLocation}.
          </p>
        </div>

        {/* Exact shadcnstudio about-us-page-30 fixed-height bento grid so card toggles never shift layout */}
        <MotionPreset
          fade
          blur
          delay={0.35}
          slide={{ direction: 'down', offset: 50 }}
          transition={{ duration: 0.5 }}
          className='grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]'
        >
          <ProfileCarousel />

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:h-[32.5rem] lg:grid-rows-2'>
            <EditingDeskCard />
            <TripFolderCard />

            <Card className='border-border bg-secondary/55 min-h-[14.5rem] overflow-visible rounded-3xl border py-4 shadow-none sm:col-span-2 lg:h-full lg:min-h-0'>
              <CardContent className='h-full px-4 sm:px-5'>
                <SurpriseNote />
              </CardContent>
            </Card>
          </div>
        </MotionPreset>
      </div>
    </section>
  )
}
