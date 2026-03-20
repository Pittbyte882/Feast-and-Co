'use client'
export const dynamic = 'force-dynamic'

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

const team = [
  { name: 'Margaux Laurent',   role: 'Executive Chef & Founder',    initials: 'ML', color: '#C8A96E' },
  { name: 'Daniel Rousseau',   role: 'Culinary Director',           initials: 'DR', color: '#8B9E7A' },
  { name: 'Isabelle Chen',     role: 'Head of Events',              initials: 'IC', color: '#6B8CAE' },
  { name: 'Marcus Oyelaran',   role: 'Pastry Chef',                 initials: 'MO', color: '#B87333' },
]

const values = [
  {
    icon: '✦',
    title: 'Seasonal Ingredients',
    desc: 'We source exclusively from local farms and purveyors, building menus around what the season offers at its peak.',
  },
  {
    icon: '◈',
    title: 'Uncompromising Quality',
    desc: 'Every dish leaving our kitchen meets the same standard -- whether we are serving 12 or 1,200 guests.',
  },
  {
    icon: '◉',
    title: 'Personal Attention',
    desc: 'We deliberately limit our bookings to ensure every client receives the full focus of our team.',
  },
]

const timeline = [
  { year: '2008', title: 'Founded in Greenwich Village', desc: 'Chef Margaux Laurent leaves her position at a Michelin-starred restaurant to launch Feast & Co out of a rented commercial kitchen.' },
  { year: '2011', title: 'First Major Gala Contract', desc: 'Selected as exclusive caterer for the Whitney Museum\'s annual fundraising gala -- a relationship that continues to this day.' },
  { year: '2015', title: 'Expanded to Corporate Events', desc: 'A growing demand from the financial sector leads us to build a dedicated corporate events division under Director Isabelle Chen.' },
  { year: '2019', title: 'Catering Excellence Award', desc: 'Recognized by the New York Catering Association with the Award for Outstanding Events, voted by clients and peers.' },
  { year: '2022', title: '500th Event Milestone', desc: 'We celebrated our 500th event -- a private anniversary dinner -- the same way we celebrated our first: with complete dedication to the couple at the table.' },
  { year: '2024', title: 'Looking Forward', desc: 'Expanding our team and our add-on services while staying true to our founding principle: quality over quantity, always.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: '60vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}
      >
        <div className="section-container relative z-10 pt-36 pb-20">
          <div className="max-w-4xl">
            {/* Decorative vertical line */}
            <div className="flex items-start gap-10">
              <div className="hidden lg:block flex-shrink-0 w-px h-32 mt-2" style={{ backgroundColor: 'rgba(200,169,110,0.4)' }} />
              <div>
                <p className="eyebrow mb-6" style={{ color: '#C8A96E' }}>Our Story</p>
                <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)' }}>
                  Fifteen Years of<br />Crafting Memories
                </h1>
                <p className="font-light mt-8 text-base leading-relaxed max-w-xl" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  We are a boutique catering company rooted in the belief that remarkable food, presented beautifully and served with warmth, turns any gathering into a moment that lasts forever.
                </p>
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
                <p className="eyebrow mb-5">Who We Are</p>
                <h2 className="section-title text-4xl lg:text-5xl mb-8">Passion on Every Plate</h2>
                <p className="font-light text-base leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                  Feast & Co was founded in 2008 by Executive Chef Margaux Laurent -- a classically trained chef who left the formality of fine dining to bring that same level of craft to private events. Her vision was simple: every person at every table deserves an extraordinary meal.
                </p>
                <p className="font-light text-base leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                  We have grown deliberately over the years -- adding talent, expanding our capabilities, and deepening our relationships with local farms and purveyors. What has never changed is our commitment to being fully present for every client, every event.
                </p>
                <p className="font-light text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                  We remain a boutique operation by choice. Because the most meaningful dining experiences are built on personal attention, honest ingredients, and genuine craft -- not scale.
                </p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-6">
                {/* Stats */}
                {[
                  { num: '500+', label: 'Events Catered' },
                  { num: '15',   label: 'Years of Excellence' },
                  { num: '98%',  label: 'Client Satisfaction' },
                  { num: '4',    label: 'James Beard Nominees on Staff' },
                ].map(s => (
                  <div
                    key={s.label}
                    className="p-8 flex flex-col justify-center"
                    style={{ backgroundColor: 'var(--color-bg2)', border: '1px solid var(--color-border)' }}
                  >
                    <span className="font-cormorant italic block mb-2" style={{ fontSize: '3rem', color: 'var(--color-accent)', lineHeight: 1 }}>
                      {s.num}
                    </span>
                    <span className="eyebrow" style={{ fontSize: '0.6rem' }}>{s.label}</span>
                  </div>
                ))}
              </div>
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
                <div className="group card-hover" style={{ border: '1px solid var(--color-border)' }}>
                  {/* Photo placeholder */}
                  <div
                    className="w-full aspect-square flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: 'var(--color-bg3)' }}
                  >
                    <span
                      className="font-cormorant italic text-5xl"
                      style={{ color: member.color, opacity: 0.6 }}
                    >
                      {member.initials}
                    </span>
                  </div>
                  {/* Info */}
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
            {/* Center line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block"
              style={{ backgroundColor: 'var(--color-border)', transform: 'translateX(-50%)' }}
            />

            <div className="flex flex-col gap-16">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 80}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${i % 2 === 0 ? '' : 'lg:direction-rtl'}`}>
                    {/* Year side */}
                    <div className={`${i % 2 === 0 ? 'lg:text-right' : 'lg:order-2 lg:text-left'}`}>
                      <span
                        className="font-cormorant italic block mb-2"
                        style={{ fontSize: '3.5rem', color: 'var(--color-accent)', lineHeight: 1 }}
                      >
                        {item.year}
                      </span>
                      <h3 className="font-cormorant text-2xl" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                    </div>
                    {/* Dot -- only on desktop */}
                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-accent)', outline: '3px solid var(--color-bg2)', outlineOffset: '2px' }} />
                    </div>
                    {/* Text side */}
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

      {/* CTA */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <h2 className="font-cormorant italic font-light text-white mb-6 leading-tight" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Let's Make Your Event Extraordinary
            </h2>
            <p className="font-light text-base mb-10 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              We'd love to hear about your upcoming occasion.
            </p>
            <Link href="/contact" className="btn-outline-white">Get in Touch</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
