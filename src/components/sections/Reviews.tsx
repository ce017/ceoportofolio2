'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import BlurText from '@/components/reactbits/BlurText/BlurText'
import { reviews, reviewSummary, ROPORT_PROFILE } from '@/data/reviews'

function Stars({ n }: { n: number }) {
  return (
    <span style={{ color: '#f5b544', fontSize: '12px', letterSpacing: '1px' }}>
      {'★'.repeat(Math.round(n))}
    </span>
  )
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
      <span style={{ color: '#888', fontSize: '11px' }}>{label}</span>
      <span style={{ color: '#e9e9e9', fontSize: '12px', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
        {value.toFixed(2)}
      </span>
    </div>
  )
}

export default function Reviews() {
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const items = contentRef.current?.querySelectorAll<HTMLElement>('.review-item')
    if (!items || items.length === 0) return
    gsap.from(items, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: { trigger: contentRef.current, start: 'top 80%', once: true },
    })
  })

  return (
    <section id="reviews" style={{ padding: '120px 32px', background: '#0d0d0d' }}>
      <style>{`
        .review-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 16px;
        }
      `}</style>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{
          marginBottom: '48px',
          fontSize: '11px',
          letterSpacing: '0.3em',
          color: '#aaaaaa',
          textTransform: 'uppercase' as const,
        }}>
          <BlurText text="Reviews" delay={60} animateBy="characters" className="" />
        </div>

        <div ref={contentRef}>
          {/* Summary card, the Roport rating as it stands on the profile */}
          <a
            className="review-item"
            href={ROPORT_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'center',
              justifyContent: 'space-between', gap: '20px',
              background: '#111111', border: '1px solid #222',
              borderRadius: '10px', padding: '20px 22px',
              marginBottom: '16px', textDecoration: 'none',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#3a3a3a' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#222' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                color: '#ffffff', fontSize: '34px', fontWeight: 600,
                lineHeight: 1, fontVariantNumeric: 'tabular-nums',
              }}>
                {reviewSummary.rating.toFixed(1)}
              </div>
              <div>
                <Stars n={reviewSummary.rating} />
                <div style={{ color: '#888', fontSize: '12px', marginTop: '3px' }}>
                  {reviewSummary.count} review{reviewSummary.count === 1 ? '' : 's'} on Roport
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
              <Score label="Quality" value={reviewSummary.quality} />
              <Score label="Communication" value={reviewSummary.communication} />
              <Score label="Delivery" value={reviewSummary.delivery} />
              <span style={{
                color: '#0a0a0a', background: '#ffffff',
                fontSize: '10px', fontWeight: 600, letterSpacing: '0.15em',
                textTransform: 'uppercase', padding: '8px 14px', borderRadius: '4px',
                whiteSpace: 'nowrap',
              }}>
                View on Roport ↗
              </span>
            </div>
          </a>

          <div className="review-grid">
            {reviews.map((r) => (
              <div
                key={r.author + r.when}
                className="review-item"
                style={{
                  background: '#111111', border: '1px solid #1f1f1f',
                  borderRadius: '10px', padding: '18px 20px',
                  display: 'flex', flexDirection: 'column', gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '10px' }}>
                  <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600 }}>{r.author}</span>
                  <span style={{ color: '#6f6f6f', fontSize: '11px' }}>{r.when}</span>
                </div>

                <Stars n={(r.quality + r.communication + r.delivery) / 3} />

                <p style={{ color: '#cccccc', fontSize: '13px', lineHeight: 1.7, margin: 0 }}>
                  &ldquo;{r.body}&rdquo;
                </p>

                {r.job && (
                  <p style={{ color: '#777', fontSize: '11px', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                    {r.job}
                  </p>
                )}

                <div style={{
                  display: 'flex', flexWrap: 'wrap', gap: '14px',
                  borderTop: '1px solid #1c1c1c', paddingTop: '10px', marginTop: 'auto',
                }}>
                  <Score label="Quality" value={r.quality} />
                  <Score label="Communication" value={r.communication} />
                  <Score label="Delivery" value={r.delivery} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
