'use client'
export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Image from 'next/image'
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

const values = [
  { icon: '✦', title: 'Seasonal Ingredients', desc: 'We source exclusively from local farms and purveyors, building menus around what the season offers at its peak.' },
  { icon: '◈', title: 'Uncompromising Quality', desc: 'Every dish leaving our kitchen meets the same standard — whether we are serving 12 or 1,200 guests.' },
  { icon: '◉', title: 'Personal Attention', desc: 'We deliberately limit our bookings to ensure every client receives the full focus of our team.' },
]

const timeline = [
  { year: '2008', title: 'Founded in Greenwich Village', desc: 'Chef Margaux Laurent launches Feast & Co out of a rented commercial kitchen.' },
  { year: '2011', title: 'First Major Gala Contract', desc: 'Selected as exclusive caterer for the Whitney Museum annual fundraising gala.' },
  { year: '2015', title: 'Expanded to Corporate Events', desc: 'Growing demand leads to a dedicated corporate events division.' },
  { year: '2019', title: 'Catering Excellence Award', desc: 'Recognized by the New York Catering Association for Outstanding Events.' },
  { year: '2022', title: '500th Event Milestone', desc: 'We celebrated our 500th event with the same dedication as our very first.' },
  { year: '2024', title: 'Looking Forward', desc: 'Expanding our team while staying true to our founding principle: quality over quantity.' },
]

export default function AboutPage() {
  const { about, team } = siteConfig

  return (
    <>
      <section className="relative overflow-hidden"
        style={{ minHeight: '60vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}>
        <div className="section-container relative z-10 pt-36 pb-20">
          <div className="max-w-4xl">
            <div className="flex items-start gap-10">
              <div className="hidden lg:block flex-shrink-0 w-px h-32 mt-2" style={{ backgroundColor: 'rgba(200,169,110,0.4)' }} />
              <div>
                <p className="eyebrow mb-6" style={{ color: '#C8A96E' }}>Our Story</p>
                <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)' }}>
                  Fifteen Years of<br />Crafting Memories
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <Reveal>
              <div>
                <p className="eyebrow mb-5">{about.eyebrow}</p>
                <h2 className="section-title text-4xl lg:text-5xl mb-8">{about.headline}</h2>
                {about.paragraphs.map((p, i) => (
                  <p key={i} className="font-light text-base leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={150}>
              {about.image ? (
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image src={about.image} alt={about.imageAlt} fill style={{ objectFit: 'cover' }} />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-6">
                  {about.stats.map(s => (
                    <div key={s.label} className="p-8 flex flex-col justify-center"
                      style={{ backgroundColor: 'var(--color-bg2)', border: '1px solid var(--color-border)' }}>
                      <span className="font-cormorant italic block mb-2" style={{ fontSize: '3rem', color: 'var(--color-accent)', lineHeight: 1 }}>{s.number}</span>
                      <span className="eyebrow" style={{ fontSize: '0.6rem' }}>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Values */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg2)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">What Drives Us</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-16">Our Core Values</h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="p-10" style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}>
                  <span className="block text-3xl mb-6" style={{ color: 'var(--color-accent)' }}>{v.icon}</span>
                  <h3 className="font-cormorant text-2xl mb-4" style={{ color: 'var(--color-text)' }}>{v.title}</h3>
                  <p className="font-light text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Team */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">The People Behind the Food</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-16">Meet Our Team</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 100}>
                <div className="card-hover" style={{ border: '1px solid var(--color-border)' }}>
                  <div className="w-full aspect-square relative overflow-hidden flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg3)' }}>
                    {member.image ? (
                      <Image src={member.image} alt={member.name} fill style={{ objectFit: 'cover' }} />
                    ) : (
                      <span className="font-cormorant italic text-5xl" style={{ color: member.color, opacity: 0.6 }}>{member.initials}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-cormorant text-xl mb-1" style={{ color: 'var(--color-text)' }}>{member.name}</h3>
                    <p className="eyebrow" style={{ fontSize: '0.6rem', color: 'var(--color-accent)' }}>{member.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Timeline */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg2)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">Our Journey</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-20">Milestones</h2>
          </Reveal>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block" style={{ backgroundColor: 'var(--color-border)', transform: 'translateX(-50%)' }} />
            <div className="flex flex-col gap-16">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 80}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}>
                    <div className={i % 2 === 0 ? 'lg:text-right' : 'lg:order-2'}>
                      <span className="font-cormorant italic block mb-2" style={{ fontSize: '3.5rem', color: 'var(--color-accent)', lineHeight: 1 }}>{item.year}</span>
                      <h3 className="font-cormorant text-2xl" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                    </div>
                    <div className={i % 2 === 0 ? '' : 'lg:order-1'}>
                      <p className="font-light text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <h2 className="font-cormorant italic font-light text-white mb-6" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Let's Make Your Event Extraordinary
            </h2>
            <Link href="/contact" className="btn-outline-white">Get in Touch</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}