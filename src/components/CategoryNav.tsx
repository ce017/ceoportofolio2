'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

/** Anchors into the Projects section; Projects puts these ids on its group headers. */
export const PROJECT_GROUPS = [
  'Roblox Games/Builds',
  '3D Modeling',
  'GFX',
  'Websites',
  'Other projects',
] as const

export const groupId = (name: string) =>
  'group-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const PAGES: { label: string; href: string; page?: boolean }[] = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'My Awards', href: '/awards', page: true },
  { label: 'Military RP', href: '/experiences', page: true },
]

const base: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  background: '#101010',
  border: '1px solid #242424',
  color: '#cfcfcf',
  fontSize: '12px',
  letterSpacing: '0.08em',
  padding: '12px 18px',
  borderRadius: '6px',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'background 0.2s, border-color 0.2s, color 0.2s',
  whiteSpace: 'nowrap',
}

function hoverOn(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.background = '#181818'
  e.currentTarget.style.borderColor = '#3a3a3a'
  e.currentTarget.style.color = '#ffffff'
}
function hoverOff(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.background = '#101010'
  e.currentTarget.style.borderColor = '#242424'
  e.currentTarget.style.color = '#cfcfcf'
}

export default function CategoryNav() {
  const wrapRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const items = wrapRef.current?.querySelectorAll<HTMLElement>('.cat-btn')
    if (!items || items.length === 0) return
    gsap.from(items, {
      y: 14,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.05,
      scrollTrigger: { trigger: wrapRef.current, start: 'top 90%', once: true },
    })
  })

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    const target = document.querySelector(hash)
    if (!target) return
    const lenis = window.__lenis
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="categories" style={{ padding: '0 32px 90px', background: '#0a0a0a' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }} ref={wrapRef}>
        <div style={{
          marginBottom: '20px',
          fontSize: '11px',
          letterSpacing: '0.3em',
          color: '#777777',
          textTransform: 'uppercase',
        }}>
          Jump to
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {PROJECT_GROUPS.map((g) => (
            <a
              key={g}
              className="cat-btn"
              href={'#' + groupId(g)}
              onClick={(e) => jump(e, '#' + groupId(g))}
              style={base}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              {g}
            </a>
          ))}

          <span style={{ width: '1px', background: '#242424', margin: '4px 6px' }} />

          {PAGES.map((p) =>
            p.page ? (
              <Link
                key={p.label}
                className="cat-btn"
                href={p.href}
                style={base}
                onMouseEnter={hoverOn}
                onMouseLeave={hoverOff}
              >
                {p.label} →
              </Link>
            ) : (
              <a
                key={p.label}
                className="cat-btn"
                href={p.href}
                onClick={(e) => jump(e, p.href)}
                style={base}
                onMouseEnter={hoverOn}
                onMouseLeave={hoverOff}
              >
                {p.label}
              </a>
            )
          )}
        </div>
      </div>
    </section>
  )
}
