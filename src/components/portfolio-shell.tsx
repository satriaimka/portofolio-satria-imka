'use client'

import { Suspense, lazy, useState } from 'react'
import { AnimatePresence } from 'motion/react'

import HeroSection from '@/components/blocks/hero-section-74/hero-section-74'
import Portfolio18 from '@/components/blocks/portfolio-18/portfolio-18'
import DataScienceTrack from '@/components/blocks/data-science-track/data-science-track'
import AboutUsPage30 from '@/components/blocks/about-us-page-30/about-us-page-30'
import FooterComponent07 from '@/components/blocks/footer-component-07/footer-component-07'
import { VIDEOS, type VideoWork } from '@/lib/portfolio-data'

const VideoPlayerModal = lazy(() => import('@/components/blocks/portfolio-18/video-player-modal'))
const ContactModal = lazy(() => import('@/components/blocks/hero-section-74/contact-modal'))

export default function PortfolioShell() {
  const [activeVideo, setActiveVideo] = useState<{ current: VideoWork; list: VideoWork[] } | null>(null)
  const [isContactOpen, setIsContactOpen] = useState(false)

  const handlePlayVideo = (video: VideoWork, visibleList: VideoWork[] = VIDEOS) => {
    setActiveVideo({ current: video, list: visibleList })
  }

  return (
    <>
      <HeroSection
        onPlayVideo={video => handlePlayVideo(video, VIDEOS)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main id='main-content'>
        <Portfolio18 onPlayVideo={handlePlayVideo} />
        <DataScienceTrack onOpenContact={() => setIsContactOpen(true)} />
        <AboutUsPage30 />
      </main>

      <FooterComponent07 onOpenContact={() => setIsContactOpen(true)} />

      <Suspense fallback={null}>
        {activeVideo && (
          <VideoPlayerModal
            video={activeVideo.current}
            videos={activeVideo.list}
            onSelect={nextVideo => setActiveVideo(prev => (prev ? { ...prev, current: nextVideo } : null))}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </Suspense>

      <AnimatePresence>
        {isContactOpen && (
          <Suspense key='satria-contact-modal' fallback={null}>
            <ContactModal onClose={() => setIsContactOpen(false)} />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  )
}
