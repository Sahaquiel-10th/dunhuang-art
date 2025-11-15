'use client'

import { useState } from 'react'
import HeroSection from '@/components/hero-section'
import CultureCards from '@/components/culture-cards'
import InteractiveGallery from '@/components/interactive-gallery'
import Timeline from '@/components/timeline'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <CultureCards />
      <InteractiveGallery />
      <Timeline />
      <Footer />
    </main>
  )
}
