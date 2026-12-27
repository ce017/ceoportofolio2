import Link from 'next/link'
import type { ReactNode } from 'react'
import SkipIntro from '@/components/SkipIntro'

/** Frame for the pages that live off the main one (Awards, Military RP). */
export default function SubPageShell({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <main style={{ background: '#0a0a0a', color: '#ffffff', minHeight: '100vh' }}>
      <SkipIntro />
      <header style={{ padding: '72px 32px 48px', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Link
            href="/"
            style={{
              display: 'inline-block',
              color: '#888',
              fontSize: '12px',
              letterSpacing: '0.1em',
              textDecoration: 'none',
              marginBottom: '32px',
            }}
          >
            ← Back to the portfolio
          </Link>

          <div style={{
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: '#777777',
            textTransform: 'uppercase',
            marginBottom: '14px',
          }}>
            {kicker}
          </div>

          <h1 style={{
            color: '#ffffff',
            fontSize: '40px',
            fontWeight: 500,
            letterSpacing: '0.01em',
            marginBottom: '18px',
          }}>
            {title}
          </h1>

          <p style={{ color: '#aaaaaa', fontSize: '14px', lineHeight: 1.8, maxWidth: '680px' }}>
            {intro}
          </p>
        </div>
      </header>

      {children}

      <footer style={{ padding: '48px 32px 72px', borderTop: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Link href="/" style={{ color: '#888', fontSize: '12px', letterSpacing: '0.1em', textDecoration: 'none' }}>
            ← Back to the portfolio
          </Link>
        </div>
      </footer>
    </main>
  )
}
