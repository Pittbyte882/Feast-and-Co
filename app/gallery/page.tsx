'use client'
export const dynamic = 'force-dynamic'

import { useState } from 'react'
import Link from 'next/link'
import { useInView } from '@/hooks/useInView'

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

type Category = 'All' | 'Weddings' | 'Corporate' | 'Private' | 'Galas'

const TABS: Category[] = ['All', 'Weddings', 'Corporate', 'Private', 'Galas']

const GALLERY = [
  { id: 1,  cat: 'Weddings',  aspect: 'aspect-[3/4]',   label: 'Garden Ceremony Reception',   sub: 'The Conservatory -- Spring 2024' },
  { id: 2,  cat: 'Corporate', aspect: 'aspect-video',    label: 'Annual Executive Dinner',      sub: 'Four Seasons Midtown -- Fall 2024' },
  { id: 3,  cat: 'Galas',     aspect: 'aspect-square',   label: 'Charity Gala -- Black Tie',     sub: 'Metropolitan Museum -- Winter 2023' },
  { id: 4,  cat: 'Private',   aspect: 'aspect-[4/5]',    label: 'Intimate Birthday Dinner',     sub: 'Private Residence -- Summer 2024' },
  { id: 5,  cat: 'Weddings',  aspect: 'aspect-video',    label: 'Rooftop Wedding Reception',    sub: 'The High Line Hotel -- Summer 2024' },
  { id: 6,  cat: 'Corporate', aspect: 'aspect-[3/4]',    label: 'Product Launch Cocktail Hour', sub: 'Soho House NYC -- Spring 2024' },
  { id: 7,  cat: 'Private',   aspect: 'aspect-square',   label: 'Anniversary Celebration',      sub: 'Private Estate -- Fall 2023' },
  { id: 8,  cat: 'Galas',     aspect: 'aspect-[4/5]',    label: 'Art Foundation Fundraiser',    sub: 'The Whitney -- Spring 2023' },
  { id: 9,  cat: 'Weddings',  aspect: 'aspect-square',   label: 'Vineyard Wedding Dinner',      sub: 'North Fork Estate -- Fall 2024' },
  { id: 10, cat: 'Corporate', aspect: 'aspect-video',    label: 'Board Retreat Luncheon',       sub: 'Greenwich Country Club -- Summer 2024' },
  { id: 11, cat: 'Private',   aspect: 'aspect-[3/4]',    label: 'Holiday Dinner Party',         sub: 'Upper East Side -- Winter 2023' },
  { id: 12, cat: 'Galas',     aspect: 'aspect-video',    label: 'Hospital Foundation Gala',     sub: 'The Plaza -- Winter 2024' },
]

// Muted earthy placeholder bg tones per category
const BG: Record<string, string> = {
  Weddings:  'linear-gradient(135deg, #e8ddd0 0%, #d4c4b0 100%)',
  Corporate: 'linear-gradient(135deg, #d0d8e0 0%, #b8c4d0 100%)',
  Galas:     'linear-gradient(135deg, #2c2018 0%, #4a3520 100%)',
  Private:   'linear-gradient(135deg, #d8e0d0 0%, #c0cbb8 100%)',
}

export default function GalleryPage() {
  const [active, setActive] = useState<Category>('All')

  const filtered = active === 'All' ? GALLERY : GALLERY.filter(g => g.cat === active)

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-center justify-center text-center"
        style={{ minHeight: '52vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
          <p className="eyebrow mb-5" style={{ color: '#C8A96E' }}>Our Work</p>
          <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            A Gallery of Moments
          </h1>
          <p className="font-light mt-6 text-base leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Every event tells a story. Here are some of our favourite chapters.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pt-16 pb-0" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="flex items-center gap-8 lg:gap-12 overflow-x-auto pb-0" style={{ borderBottom: '1px solid var(--color-border)' }}>
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className="relative pb-5 flex-shrink-0 transition-colors duration-200"
                style={{
                  fontFamily: 'var(--font-jost)',
                  fontSize: '0.68rem',
                  fontWeight: 400,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: active === tab ? 'var(--color-text)' : 'var(--color-muted)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0 0 1.25rem',
                }}
              >
                {tab}
                {active === tab && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-0">
            {filtered.map((item, i) => (
              <Reveal key={`${active}-${item.id}`} delay={i * 60}>
                <div className="break-inside-avoid mb-6 group relative overflow-hidden cursor-pointer" style={{ display: 'block' }}>
                  {/* Placeholder image block */}
                  <div
                    className={`w-full ${item.aspect} relative overflow-hidden`}
                    style={{ background: BG[item.cat] }}
                  >
                    {/* Category tag */}
                    <div
                      className="absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase"
                      style={{
                        backgroundColor: 'rgba(0,0,0,0.35)',
                        color: 'rgba(255,255,255,0.8)',
                        fontFamily: 'var(--font-jost)',
                        fontWeight: 400,
                        letterSpacing: '0.12em',
                        fontSize: '0.6rem',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      {item.cat}
                    </div>

                    {/* Decorative center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="font-cormorant italic"
                        style={{
                          fontSize: '1.6rem',
                          color: item.cat === 'Galas' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
                          userSelect: 'none',
                        }}
                      >
                        Feast &amp; Co
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}
                    >
                      <p className="text-white font-cormorant italic text-lg leading-tight mb-1">{item.label}</p>
                      <p className="text-white/60 font-jost font-light text-xs tracking-widest uppercase">{item.sub}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="font-cormorant italic text-3xl" style={{ color: 'var(--color-muted)' }}>No events in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <p className="eyebrow mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>Your Event Could Be Next</p>
            <h2 className="font-cormorant italic font-light text-white mb-6 leading-tight" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Let's Create Something Beautiful Together
            </h2>
            <p className="font-light text-base mb-10 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Reach out to begin planning your event with our team.
            </p>
            <Link href="/contact" className="btn-outline-white">Start Planning</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
