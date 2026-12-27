'use client'

import { useState } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import { introSeen, markIntroSeen } from '@/lib/introSeen'
import ParticleBackground from '@/components/ParticleBackground'
import Navbar from '@/components/Navbar'
import CategoryNav from '@/components/CategoryNav'
import ActivityWidget from '@/components/ActivityWidget'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Professional from '@/components/sections/Professional'
import Github from '@/components/sections/Github'
import Reviews from '@/components/sections/Reviews'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function Home() {
  const [loading, setLoading] = useState(() => !introSeen())

  return (
    <main style={{ background: '#0a0a0a', color: '#ffffff' }}>
      {loading && <LoadingScreen onDone={() => { markIntroSeen(); setLoading(false) }} />}
      <ParticleBackground />
      <Navbar />
      {/* z-index 40: sits under the loading overlay (300) and the nav (50). */}
      <ActivityWidget />
      <About />
      <CategoryNav />
      <Projects />
      <Professional />
      <Github />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  )
}
