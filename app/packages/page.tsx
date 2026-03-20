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

const packages = [
  {
    name: 'Silver',
    price: '$45',
    unit: 'per person',
    guests: 'Up to 50 guests',
    desc: 'A beautifully executed experience for intimate gatherings. Perfect for private dinners, small corporate luncheons, and anniversary celebrations.',
    features: [
      '3-Course plated dinner (appetizer, entrée, dessert)',
      'White linen tablecloths and napkins',
      '2 professional, uniformed wait staff',
      '4 hours of on-site service',
      'Chef-curated seasonal menu',
      'Dietary & allergen accommodations',
      'Post-event cleanup',
    ],
    featured: false,
  },
  {
    name: 'Gold',
    price: '$75',
    unit: 'per person',
    guests: 'Up to 150 guests',
    desc: 'Our most-requested package -- a seamless, full-service experience that handles every detail so you can be fully present on your special day.',
    features: [
      '5-Course plated dinner with amuse-bouche',
      'Full linen & decor coordination',
      'Dedicated event manager on-site',
      'Bar setup, service & bartenders',
      '6 hours of on-site service',
      'Pre-event menu tasting session',
      'Custom menu design with Chef consultation',
      'Dietary & allergen accommodations',
      'Full setup, service & breakdown',
    ],
    featured: true,
  },
  {
    name: 'Platinum',
    price: 'Custom',
    unit: 'pricing',
    guests: '500+ guests',
    desc: 'A fully bespoke, white-glove experience for the events that demand nothing less than extraordinary. Every detail custom-designed around your vision.',
    features: [
      'Fully custom multi-course menu',
      'Premium bar program & sommelier',
      'Floral & décor coordination',
      'Day-of coordinator (dedicated to you)',
      'Unlimited service duration',
      'Multiple pre-event tastings',
      'Live cooking stations available',
      'Valet & logistics coordination',
      'White-glove staffing ratios',
    ],
    featured: false,
  },
]

const addOns = [
  { name: 'Champagne Toast', desc: 'Premium sparkling service for all guests at the designated toast moment.', price: '$8/person' },
  { name: 'Live Carving Station', desc: 'A theatric, interactive carving station staffed by a dedicated chef.', price: '$450' },
  { name: 'Passed Hors D\'oeuvres', desc: 'A butler-passed selection of 4 seasonal hors d\'oeuvres during cocktail hour.', price: '$18/person' },
  { name: 'Custom Wedding Cake', desc: 'A hand-crafted tiered cake designed in consultation with our pastry chef.', price: 'From $650' },
  { name: 'Floral Centerpieces', desc: 'Seasonal floral arrangements for each table, coordinated with your color palette.', price: 'From $120/table' },
  { name: 'Photo Booth Station', desc: 'A styled, staffed photo booth with unlimited prints and digital gallery.', price: '$800' },
]

export default function PackagesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-center justify-center text-center"
        style={{ minHeight: '52vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
          <p className="eyebrow mb-5" style={{ color: '#C8A96E' }}>Feast &amp; Co</p>
          <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            Our Catering Packages
          </h1>
          <p className="font-light mt-6 text-base leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Every package is a starting point -- not a ceiling. Our team works with you to personalise every detail.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 100}>
                <div
                  className="relative flex flex-col h-full card-hover"
                  style={{
                    backgroundColor: pkg.featured ? 'var(--color-primary)' : 'var(--color-card)',
                    border: `1px solid ${pkg.featured ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    padding: '2.5rem',
                  }}
                >
                  {pkg.featured && (
                    <div className="absolute top-0 right-0 px-4 py-2 text-xs tracking-widest uppercase" style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}>
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <p className="eyebrow mb-2" style={{ color: pkg.featured ? 'rgba(255,255,255,0.55)' : 'var(--color-accent)' }}>{pkg.name} Package</p>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-cormorant italic font-light" style={{ fontSize: '3rem', color: pkg.featured ? '#fff' : 'var(--color-text)', lineHeight: 1 }}>{pkg.price}</span>
                      <span className="text-sm font-light" style={{ color: pkg.featured ? 'rgba(255,255,255,0.55)' : 'var(--color-muted)' }}>{pkg.unit}</span>
                    </div>
                    <p className="text-xs tracking-widest uppercase mt-1 mb-4" style={{ color: pkg.featured ? 'rgba(255,255,255,0.5)' : 'var(--color-accent)', fontFamily: 'var(--font-jost)' }}>{pkg.guests}</p>
                    <p className="text-sm font-light leading-relaxed" style={{ color: pkg.featured ? 'rgba(255,255,255,0.7)' : 'var(--color-muted)' }}>{pkg.desc}</p>
                  </div>
                  <div className="flex-1 mb-8">
                    {pkg.features.map(f => (
                      <div key={f} className="flex items-start gap-3 py-3" style={{ borderBottom: `1px solid ${pkg.featured ? 'rgba(255,255,255,0.1)' : 'var(--color-border)'}` }}>
                        <span className="mt-0.5 flex-shrink-0" style={{ color: pkg.featured ? 'rgba(255,255,255,0.45)' : 'var(--color-accent)' }}>✓</span>
                        <span className="text-sm font-light leading-relaxed" style={{ color: pkg.featured ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className={pkg.featured ? 'btn-outline-white text-center block' : 'btn-outline text-center block'}>
                    Request {pkg.name}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Add-Ons */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg2)' }}>
        <div className="section-container">
          <Reveal>
            <p className="eyebrow text-center mb-4">Enhancements</p>
            <h2 className="section-title text-center text-5xl lg:text-6xl mb-6">Add-On Services</h2>
            <p className="text-center font-light text-base leading-relaxed max-w-xl mx-auto mb-16" style={{ color: 'var(--color-muted)' }}>
              Elevate any package with our curated list of premium add-ons.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {addOns.map((a, i) => (
              <Reveal key={a.name} delay={i * 80}>
                <div className="card-hover p-10" style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}>
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <h3 className="font-cormorant text-2xl" style={{ color: 'var(--color-text)' }}>{a.name}</h3>
                    <span className="font-cormorant italic text-xl flex-shrink-0" style={{ color: 'var(--color-accent)' }}>{a.price}</span>
                  </div>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'var(--color-muted)' }}>{a.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="section-container text-center">
          <Reveal>
            <h2 className="font-cormorant italic font-light text-white mb-6 leading-tight" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Ready to Build Your Perfect Menu?
            </h2>
            <p className="font-light text-base mb-10 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Get in touch and our team will craft a tailored proposal within 24 hours.
            </p>
            <Link href="/contact" className="btn-outline-white">Send an Inquiry</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
