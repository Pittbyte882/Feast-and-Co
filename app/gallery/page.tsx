'use client'
export const dynamic = 'force-dynamic'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from '@/hooks/useInView'
import { siteConfig } from '@/lib/siteConfig'

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

const PLACEHOLDER_BG: Record<string, string> = {
  Weddings:  'linear-gradient(135deg, #e8ddd0 0%, #d4c4b0 100%)',
  Corporate: 'linear-gradient(135deg, #d0d8e0 0%, #b8c4d0 100%)',
  Galas:     'linear-gradient(135deg, #2c2018 0%, #4a3520 100%)',
  Private:   'linear-gradient(135deg, #d8e0d0 0%, #c0cbb8 100%)',
}

const HEIGHTS = [180, 130, 160, 150, 130, 170, 145, 160, 145, 130, 155, 140]

type Category = 'All' | 'Weddings' | 'Corporate' | 'Private' | 'Galas'
const TABS: Category[] = ['All', 'Weddings', 'Corporate', 'Private', 'Galas']

export default function GalleryPage() {
  const [active, setActive] = useState<Category>('All')
  const filtered = active === 'All'
    ? siteConfig.gallery
    : siteConfig.gallery.filter(g => g.category === active)

  return (
    <>
      <section className="relative flex items-center justify-center text-center"
        style={{ minHeight: '52vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}>
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
          <p className="eyebrow mb-5" style={{ color: '#C8A96E' }}>Our Work</p>
          <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            A Gallery of Moments
          </h1>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="pt-16" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="flex items-center gap-8 lg:gap-12 overflow-x-auto" style={{ borderBottom: '1px solid var(--color-border)' }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActive(tab)}
                className="relative pb-5 flex-shrink-0 transition-colors duration-200"
                style={{ fontFamily: 'var(--font-jost)', fontSize: '0.68rem', fontWeight: 400, letterSpacing: '0.18em', textTransform: 'uppercase', color: active === tab ? 'var(--color-text)' : 'var(--color-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 1.25rem' }}>
                {tab}
                {active === tab && <span className="absolute bottom-0 left-0 right-0 h-px" style={{ backgroundColor: 'var(--color-accent)' }} />}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {filtered.map((item, i) => (
              <Reveal key={`${active}-${i}`} delay={i * 60}>
                <div className="break-inside-avoid mb-6 group relative overflow-hidden cursor-pointer">
                  {item.image ? (
                    <div className="relative w-full overflow-hidden" style={{ height: HEIGHTS[i % HEIGHTS.length] }}>
                      <Image src={item.image} alt={item.label} fill style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                        className="group-hover:scale-105" />
                      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}>
                        <p className="text-white font-cormorant italic text-lg leading-tight mb-1">{item.label}</p>
                        <p className="text-white/60 font-jost font-light text-xs tracking-widest uppercase">{item.caption}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full relative overflow-hidden" style={{ height: HEIGHTS[i % HEIGHTS.length], background: PLACEHOLDER_BG[item.category] }}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-cormorant italic" style={{ fontSize: '1.4rem', color: item.category === 'Galas' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)', userSelect: 'none' }}>
                          {siteConfig.name}
                        </span>
                      </div>
                      <div className="absolute top-4 left-4 px-3 py-1" style={{ backgroundColor: 'rgba(0,0,0,0.35)', color: 'rgba(255,255,255,0.8)', fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-jost)' }}>
                        {item.category}
                      </div>
                      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}>
                        <p className="text-white font-cormorant italic text-lg leading-tight mb-1">{item.label}</p>
                        <p className="text-white/60 text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-jost)' }}>{item.caption}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <h2 className="font-cormorant italic font-light text-white mb-6 leading-tight" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Let's Create Something Beautiful Together
            </h2>
            <Link href="/contact" className="btn-outline-white">Start Planning</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}