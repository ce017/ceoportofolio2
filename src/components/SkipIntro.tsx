'use client'

import { useEffect } from 'react'
import { markIntroSeen } from '@/lib/introSeen'

/** Drop on a subpage so going back to the main page doesn't play the terminal intro. */
export default function SkipIntro() {
  useEffect(markIntroSeen, [])
  return null
}
