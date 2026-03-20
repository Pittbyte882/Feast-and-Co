'use client'
export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { useInView } from '@/hooks/useInView'

/* ── reusable fade wrapper ── */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useInView()
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* ── data ── */
const eventTypes = [
  { num: '01', title: 'Weddings', desc: 'From intimate garden ceremonies to grand ballroom receptions -- we tailor every detail to your love story.' },
  { num: '02', title: 'Corporate Events', desc: 'Impress clients and reward teams with elevated service and menus designed for the boardroom and beyond.' },
  { num: '03', title: 'Private Parties', desc: "Birthdays, anniversaries, intimate dinners -- celebrate life milestones with food that leaves an impression." },
  { num: '04', title: 'Galas & Fundraisers', desc: "Sophisticated plated service, elegant passed hors doeuvres, and full bar packages for your premier events." },
]

const packages = [
  {
    name: 'Silver',
    price: '$45',
    unit: 'per person',
    desc: 'Ideal for intimate gatherings up to 50 guests.',
    features: ['3-Course plated dinner', 'White linen setup', '2 professional wait staff', '4 hours of service', 'Dietary accommodations'],
    cta: 'Request Silver',
    featured: false,
  },
  {
    name: 'Gold',
    price: '$75',
    unit: 'per person',
    desc: 'Our most popular choice for events up to 150 guests.',
    features: ['5-Course plated dinner', 'Full linen & decor coordination', 'Dedicated event manager', 'Bar setup & service', '6 hours of service', 'Custom menu tasting', 'Dietary accommodations'],
    cta: 'Request Gold',
    featured: true,
  },
  {
    name: 'Platinum',
    price: 'Custom',
    unit: 'pricing',
    desc: 'Bespoke, full-service for 500+ guest events.',
    features: ['Fully custom menu', 'Premium bar & sommelier', 'Décor & florals coordination', 'Day-of coordinator', 'Unlimited service hours', 'Pre-event tasting session', 'White-glove staffing'],
    cta: 'Request Platinum',
    featured: false,
  },
]

const testimonials = [
  { quote: 'Feast & Co transformed our wedding reception into an evening we will cherish forever. Every plate was perfection.', name: 'Sophia & James Harrington', event: 'Wedding -- The Plaza' },
  { quote: 'Our annual gala has never received more compliments. The service was impeccable and the food extraordinary.', name: 'Catherine Moore', event: 'Gala -- Metropolitan Museum' },
  { quote: 'We trust Feast & Co for every executive dinner and company event. They understand discretion, quality, and timing.', name: 'David Park', event: 'Corporate -- Goldman Sachs' },
]

export default function HomePage() {
  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 35%, #1a1208 70%, #0e0c08 100%)',
          }}
        />
        {/* Texture overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 40%, #c8a96e22 0%, transparent 50%), radial-gradient(circle at 75% 60%, #c8a96e18 0%, transparent 50%)' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="eyebrow text-sm mb-8" style={{ color: '#C8A96E' }}>
            Award-Winning Catering
          </p>
          <h1
            className="font-cormorant italic font-light text-white leading-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
          >
            Crafting Unforgettable<br />Dining Experiences
          </h1>
          <p className="font-jost font-light text-lg mb-12" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Weddings &nbsp;·&nbsp; Corporate Events &nbsp;·&nbsp; Private Parties &nbsp;·&nbsp; Galas
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/packages" className="btn-primary">Explore Packages</Link>
            <Link href="/contact" className="btn-outline-white">Plan Your Event</Link>
          </div>
        </div>
      </section>

      {/* Scroll indicator */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "-52px", position: "relative", zIndex: 10, pointerEvents: "none" }}>
        <div className="animate-bounce-slow">
          <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
            <rect x="1" y="1" width="18" height="30" rx="9" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
            <circle cx="10" cy="9" r="3" fill="rgba(255,255,255,0.5)"/>
          </svg>
        </div>
      </div>

      {/* ═══════════ EVENT TYPES ═══════════ */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">What We Do</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-16">
              Every Occasion, Elevated
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {eventTypes.map((e, i) => (
              <Reveal key={e.num} delay={i * 100}>
                <div
                  className="card-hover p-10"
                  style={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <span
                    className="font-cormorant italic block mb-6"
                    style={{ fontSize: '3.5rem', color: 'var(--color-accent)', opacity: 0.4, lineHeight: 1 }}
                  >
                    {e.num}
                  </span>
                  <h3
                    className="font-cormorant text-2xl mb-4"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {e.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    {e.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════════ PACKAGES PREVIEW ═══════════ */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg2)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">Our Packages</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-6">
              Tailored to Every Occasion
            </h2>
            <p className="text-center font-light text-base leading-relaxed max-w-xl mx-auto mb-16" style={{ color: 'var(--color-muted)' }}>
              Choose from our curated packages or speak with our team to build a fully bespoke experience.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 120}>
                <div
                  className={`relative flex flex-col h-full card-hover ${pkg.featured ? '' : ''}`}
                  style={{
                    backgroundColor: pkg.featured ? 'var(--color-primary)' : 'var(--color-card)',
                    border: `1px solid ${pkg.featured ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    padding: '2.5rem',
                  }}
                >
                  {pkg.featured && (
                    <div
                      className="absolute top-0 right-0 px-4 py-2 text-xs tracking-widest uppercase"
                      style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}
                    >
                      Most Popular
                    </div>
                  )}
                  <div className="mb-8">
                    <p
                      className="eyebrow mb-3"
                      style={{ color: pkg.featured ? 'rgba(255,255,255,0.6)' : 'var(--color-accent)' }}
                    >
                      {pkg.name} Package
                    </p>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span
                        className="font-cormorant italic font-light"
                        style={{ fontSize: '3rem', color: pkg.featured ? '#fff' : 'var(--color-text)' }}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className="text-sm font-light"
                        style={{ color: pkg.featured ? 'rgba(255,255,255,0.6)' : 'var(--color-muted)' }}
                      >
                        {pkg.unit}
                      </span>
                    </div>
                    <p
                      className="text-sm font-light leading-relaxed"
                      style={{ color: pkg.featured ? 'rgba(255,255,255,0.7)' : 'var(--color-muted)' }}
                    >
                      {pkg.desc}
                    </p>
                  </div>

                  <div className="flex-1 mb-8">
                    {pkg.features.map(f => (
                      <div
                        key={f}
                        className="flex items-center gap-3 py-3"
                        style={{ borderBottom: `1px solid ${pkg.featured ? 'rgba(255,255,255,0.15)' : 'var(--color-border)'}` }}
                      >
                        <span style={{ color: pkg.featured ? 'rgba(255,255,255,0.5)' : 'var(--color-accent)', fontSize: '1rem' }}>✓</span>
                        <span
                          className="text-sm font-light"
                          style={{ color: pkg.featured ? 'rgba(255,255,255,0.85)' : 'var(--color-muted)' }}
                        >
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className={pkg.featured ? 'btn-outline-white text-center block' : 'btn-outline text-center block'}
                    style={!pkg.featured ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : {}}
                  >
                    {pkg.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="text-center mt-14">
              <Link href="/packages" className="btn-primary">View All Packages &amp; Add-Ons</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════════ ABOUT STRIP ═══════════ */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image placeholder */}
            <Reveal>
              <div className="aspect-square w-full" style={{ backgroundColor: 'var(--color-bg3)' }}>
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-cormorant italic text-4xl opacity-20" style={{ color: 'var(--color-text)' }}>
                    Feast &amp; Co
                  </span>
                </div>
              </div>
            </Reveal>
            {/* Text */}
            <Reveal delay={150}>
              <div>
                <p className="eyebrow mb-5">Our Story</p>
                <h2 className="section-title text-5xl lg:text-6xl mb-8">
                  Passion on Every Plate
                </h2>
                <p className="font-light text-base leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                  Founded in 2008 by Executive Chef Margaux Laurent, Feast & Co was born from a simple belief -- that extraordinary food, presented beautifully and served with warmth, transforms any gathering into a memory.
                </p>
                <p className="font-light text-base leading-relaxed mb-12" style={{ color: 'var(--color-muted)' }}>
                  Over 15 years and 500+ events later, we remain a boutique operation by choice -- because we believe the most meaningful experiences are built on personal attention, seasonal ingredients, and genuine craft.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mb-12" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
                  {[
                    { num: '500+', label: 'Events Catered' },
                    { num: '15',   label: 'Years of Excellence' },
                    { num: '98%',  label: 'Client Satisfaction' },
                  ].map(s => (
                    <div key={s.label} className="text-center">
                      <span
                        className="font-cormorant italic block mb-2"
                        style={{ fontSize: '2.8rem', color: 'var(--color-accent)', lineHeight: 1 }}
                      >
                        {s.num}
                      </span>
                      <span className="eyebrow" style={{ fontSize: '0.6rem' }}>{s.label}</span>
                    </div>
                  ))}
                </div>

                <Link href="/about" className="btn-outline">
                  Learn Our Story
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg2)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">Client Stories</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-16">
              Words From Our Guests
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div
                  className="relative p-10 h-full card-hover"
                  style={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {/* Decorative quote */}
                  <span
                    className="absolute top-4 left-8 font-cormorant select-none pointer-events-none"
                    style={{ fontSize: '6rem', lineHeight: 1, color: 'var(--color-accent)', opacity: 0.08 }}
                  >
                    "
                  </span>
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} style={{ color: '#F59E0B', fontSize: '0.85rem' }}>★</span>
                    ))}
                  </div>
                  <p
                    className="font-cormorant italic text-xl leading-relaxed mb-8"
                    style={{ color: 'var(--color-text)' }}
                  >
                    "{t.quote}"
                  </p>
                  <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem' }}>
                    <p className="font-light text-sm font-jost" style={{ color: 'var(--color-text)' }}>
                      {t.name}
                    </p>
                    <p className="eyebrow mt-1" style={{ fontSize: '0.6rem', color: 'var(--color-muted)' }}>
                      {t.event}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <p className="eyebrow mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Start Planning Today
            </p>
            <h2
              className="font-cormorant italic font-light text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Your Perfect Event Begins<br />With a Single Conversation
            </h2>
            <p className="font-light text-base mb-12 max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Tell us about your vision and we'll craft a proposal tailored to your event, your taste, and your budget.
            </p>
            <Link href="/contact" className="btn-outline-white text-sm">
              Send Us an Inquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
