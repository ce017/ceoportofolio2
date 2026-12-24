'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import BlurText from '@/components/reactbits/BlurText/BlurText'
import { projects, PURCHASE_CONTACT } from '@/data/projects'
import { groupId } from '@/components/CategoryNav'

interface LightboxState {
  projectIdx: number
  imageIdx: number
}

// Gallery entries can be short clips; each one has a same-named .jpg poster beside it.
const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src)
const posterFor = (src: string) => src.replace(/\.(mp4|webm)$/i, '.jpg')

/** A muted looping clip that only plays while it is on screen. */
function GalleryVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { threshold: 0.25 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={posterFor(src)}
      muted
      loop
      playsInline
      preload="metadata"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
    />
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [zoomed, setZoomed] = useState(false)

  useGSAP(() => {
    // Per-image scroll trigger
    const imgs = sectionRef.current?.querySelectorAll<HTMLElement>('.gallery-img')
    imgs?.forEach((img) => {
      gsap.from(img, {
        y: 50,
        opacity: 0,
        scale: 0.94,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: { trigger: img, start: 'top 92%', once: true },
      })
    })

    // Project header + subsection titles
    const headers = sectionRef.current?.querySelectorAll<HTMLElement>('.group-header, .project-header, .subsection-header, .project-body')
    headers?.forEach((header) => {
      gsap.from(header, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: header, start: 'top 88%', once: true },
      })
    })
  })

  useEffect(() => {
    if (!lightbox) return
    const allImages = projects[lightbox.projectIdx].subsections.flatMap((s) => s.images)
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'z' || e.key === 'Z') setZoomed((z) => !z)
      if (e.key === 'ArrowRight' && lightbox.imageIdx < allImages.length - 1) {
        setLightbox({ ...lightbox, imageIdx: lightbox.imageIdx + 1 })
      }
      if (e.key === 'ArrowLeft' && lightbox.imageIdx > 0) {
        setLightbox({ ...lightbox, imageIdx: lightbox.imageIdx - 1 })
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  useEffect(() => { setZoomed(false) }, [lightbox?.projectIdx, lightbox?.imageIdx, lightbox === null])

  const lightboxImages = lightbox ? projects[lightbox.projectIdx].subsections.flatMap((s) => s.images) : []

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{ padding: '120px 32px', background: '#0d0d0d' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{
          marginBottom: '48px',
          fontSize: '11px',
          letterSpacing: '0.3em',
          color: '#aaaaaa',
          textTransform: 'uppercase' as const,
        }}>
          <BlurText text="My Work Portfolio" delay={50} animateBy="characters" className="" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '100px' }}>
          {projects.map((project, pIdx) => {
            // Compute starting flat index for each subsection (for lightbox)
            const subOffsets = project.subsections.map((_, i) =>
              project.subsections.slice(0, i).reduce((sum, s) => sum + s.images.length, 0)
            )

            // A heading goes above the first project of each group.
            const group = project.group ?? 'Roblox Games/Builds'
            const startsGroup = pIdx === 0 || group !== (projects[pIdx - 1].group ?? 'Roblox Games/Builds')

            return (
              <div key={project.id}>
                {startsGroup && (
                  <div id={groupId(group)} className="group-header" style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    marginTop: pIdx === 0 ? 0 : '40px', marginBottom: '48px',
                  }}>
                    <span style={{
                      color: '#ffffff', fontSize: '13px', fontWeight: 600,
                      letterSpacing: '0.3em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                    }}>
                      {group}
                    </span>
                    <span style={{ flex: 1, height: '1px', background: '#2a2a2a' }} />
                  </div>
                )}

                {/* Project header */}
                <div className="project-header" style={{
                  display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end',
                  justifyContent: 'space-between', gap: '20px',
                  marginBottom: '36px', borderBottom: '1px solid #222', paddingBottom: '16px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <h3 style={{ color: '#ffffff', fontSize: '26px', fontWeight: 500, letterSpacing: '0.01em' }}>
                      {project.title}
                    </h3>
                    {project.tag && (
                      <span style={{
                        flexShrink: 0,
                        fontSize: '10px',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#7ee2a8',
                        border: '1px solid #235c3c',
                        background: 'rgba(35,92,60,0.18)',
                        padding: '4px 9px',
                        borderRadius: '3px',
                        whiteSpace: 'nowrap',
                      }}>
                        {project.tag}
                      </span>
                    )}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flexShrink: 0,
                        display: 'inline-block',
                        color: '#0a0a0a',
                        background: '#ffffff',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        padding: '11px 22px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        transition: 'background 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#ddd' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#ffffff' }}
                    >
                      {project.linkLabel ?? 'Visit on Roblox'} ↗
                    </a>
                  )}
                </div>

                {/* Description + feature list (systems rather than places) */}
                {(project.description || project.features) && (
                  <div className="project-body" style={{ marginBottom: project.subsections.length ? '36px' : '0' }}>
                    {project.description && (
                      <p style={{ color: '#bbbbbb', fontSize: '14px', lineHeight: 1.75, marginBottom: project.features ? '18px' : '0' }}>
                        {project.description}
                      </p>
                    )}

                    {project.features && (
                      <ul style={{
                        listStyle: 'none', padding: 0, margin: 0,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '8px 24px',
                      }}>
                        {project.features.map((f) => (
                          <li key={f} style={{
                            color: '#cccccc', fontSize: '13px', lineHeight: 1.6,
                            paddingLeft: '16px', position: 'relative',
                          }}>
                            <span style={{
                              position: 'absolute', left: 0, top: '9px',
                              width: '6px', height: '1px', background: '#666',
                            }} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.tag === 'Buyable' && (
                      <p style={{
                        marginTop: '18px', color: '#888888', fontSize: '12px', lineHeight: 1.7,
                        display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap',
                      }}>
                        <span style={{ color: '#666', flexShrink: 0 }}>ⓘ</span>
                        <span>
                          Want it? DM me on Discord -{' '}
                          <a
                            href={PURCHASE_CONTACT.discordUser}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#cccccc', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                          >
                            {PURCHASE_CONTACT.handle}
                          </a>
                          {' '}or join{' '}
                          <a
                            href={PURCHASE_CONTACT.discordServer}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#cccccc', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                          >
                            my server
                          </a>
                          .
                        </span>
                      </p>
                    )}
                  </div>
                )}

                {/* Subsections */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                  {project.subsections.map((sub, sIdx) => (
                    <div key={sIdx}>
                      {sub.title && (
                        <div className="subsection-header" style={{
                          marginBottom: '20px',
                          fontSize: '12px',
                          letterSpacing: '0.25em',
                          color: '#888888',
                          textTransform: 'uppercase',
                        }}>
                          {sub.title}
                        </div>
                      )}

                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '12px',
                      }}>
                        {sub.images.map((img, iIdx) => {
                          const flatIdx = subOffsets[sIdx] + iIdx
                          return (
                            <div
                              key={img}
                              className="gallery-img"
                              onClick={() => setLightbox({ projectIdx: pIdx, imageIdx: flatIdx })}
                              style={{
                                position: 'relative',
                                aspectRatio: sub.square ? '1/1' : '16/9',
                                overflow: 'hidden',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                background: '#111',
                                border: '1px solid #1a1a1a',
                                transition: 'transform 0.25s ease, border-color 0.25s ease',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)'
                                e.currentTarget.style.borderColor = '#444'
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.borderColor = '#1a1a1a'
                              }}
                            >
                              {isVideo(img) ? (
                                <GalleryVideo src={img} />
                              ) : (
                                <Image
                                  src={img}
                                  alt={`${project.title} ${iIdx + 1}`}
                                  fill
                                  style={{ objectFit: sub.square ? 'contain' : 'cover' }}
                                  sizes="(max-width: 768px) 100vw, 33vw"
                                  unoptimized
                                  priority={pIdx === 0 && sIdx === 0 && iIdx < 6}
                                  loading={pIdx === 0 && sIdx === 0 && iIdx < 6 ? 'eager' : 'lazy'}
                                />
                              )}
                            </div>
                          )
                        })}
                      </div>

                      {sub.note && (
                        <p style={{
                          marginTop: '14px',
                          color: '#888888',
                          fontSize: '12px',
                          fontStyle: 'italic',
                          lineHeight: 1.6,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                        }}>
                          <span style={{ color: '#666', flexShrink: 0 }}>ⓘ</span>
                          {sub.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 28px', borderBottom: '1px solid #1f1f1f',
            }}
          >
            <div>
              <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 500 }}>
                {projects[lightbox.projectIdx].title}
              </h4>
              <p style={{ color: '#666', fontSize: '12px', marginTop: '2px' }}>
                {lightbox.imageIdx + 1} / {lightboxImages.length} · arrows to move, Z to zoom, Escape to close
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {!isVideo(lightboxImages[lightbox.imageIdx]) && (
                <button
                  onClick={() => setZoomed((z) => !z)}
                  title={zoomed ? 'Zoom out' : 'Zoom in'}
                  aria-pressed={zoomed}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    background: zoomed ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)',
                    border: `1px solid ${zoomed ? '#4a4a4a' : '#2a2a2a'}`,
                    color: zoomed ? '#fff' : '#bbb',
                    fontSize: '11px', letterSpacing: '0.08em',
                    padding: '7px 12px', cursor: 'pointer', borderRadius: '4px',
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="M15.5 15.5L21 21" strokeLinecap="round" />
                    <path d="M10.5 7.5v6M7.5 10.5h6" strokeLinecap="round" opacity={zoomed ? 0 : 1} />
                    <path d="M7.5 10.5h6" strokeLinecap="round" opacity={zoomed ? 1 : 0} />
                  </svg>
                  {zoomed ? 'Zoom out' : 'Zoom in'}
                </button>
              )}
              <button
                onClick={() => setLightbox(null)}
                style={{
                  background: 'none', border: 'none', color: '#888',
                  fontSize: '20px', cursor: 'pointer', padding: '6px 10px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#888')}
              >
                ✕
              </button>
            </div>
          </div>

          <div
            onClick={(e) => { if (e.target === e.currentTarget) setLightbox(null) }}
            style={{
              flex: 1, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '24px 72px', minHeight: 0,
            }}
          >
            {lightbox.imageIdx > 0 && (
              <button
                onClick={() => setLightbox({ ...lightbox, imageIdx: lightbox.imageIdx - 1 })}
                style={{
                  position: 'absolute', left: '20px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid #2a2a2a',
                  color: '#bbb', fontSize: '20px', padding: '10px 16px', cursor: 'pointer',
                  borderRadius: '4px',
                }}
              >
                ←
              </button>
            )}
            <div style={{
              position: 'relative', width: '100%', height: '100%',
              maxWidth: zoomed ? 'none' : '1100px',
              overflow: zoomed ? 'auto' : 'visible',
            }}>
              {isVideo(lightboxImages[lightbox.imageIdx]) ? (
                <video
                  key={lightboxImages[lightbox.imageIdx]}
                  src={lightboxImages[lightbox.imageIdx]}
                  poster={posterFor(lightboxImages[lightbox.imageIdx])}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }}
                />
              ) : (
                zoomed ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={lightboxImages[lightbox.imageIdx]}
                    src={lightboxImages[lightbox.imageIdx]}
                    alt="enlarged"
                    onClick={() => setZoomed(false)}
                    style={{ display: 'block', width: 'auto', minWidth: '100%', maxWidth: 'none', cursor: 'zoom-out' }}
                  />
                ) : (
                  <Image
                    key={lightboxImages[lightbox.imageIdx]}
                    src={lightboxImages[lightbox.imageIdx]}
                    alt="enlarged"
                    fill
                    onClick={() => setZoomed(true)}
                    style={{ objectFit: 'contain', cursor: 'zoom-in' }}
                    sizes="1100px"
                    unoptimized
                  />
                )
              )}
            </div>
            {lightbox.imageIdx < lightboxImages.length - 1 && (
              <button
                onClick={() => setLightbox({ ...lightbox, imageIdx: lightbox.imageIdx + 1 })}
                style={{
                  position: 'absolute', right: '20px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid #2a2a2a',
                  color: '#bbb', fontSize: '20px', padding: '10px 16px', cursor: 'pointer',
                  borderRadius: '4px',
                }}
              >
                →
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
