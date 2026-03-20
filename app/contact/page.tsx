'use client'
export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { siteConfig } from '@/lib/siteConfig'
import { useInView } from '@/hooks/useInView'

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

interface FormData {
  name: string; email: string; phone: string; eventType: string
  guestCount: string; eventDate: string; venue: string
  packageInterest: string; budgetRange: string; hearAboutUs: string; notes: string
}

const INITIAL: FormData = {
  name: '', email: '', phone: '', eventType: '', guestCount: '',
  eventDate: '', venue: '', packageInterest: '', budgetRange: '', hearAboutUs: '', notes: '',
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [submitted, setSubmitted] = useState(false)

  const set = (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <style>{`
        .contact-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid var(--color-border);
          padding: 14px 0;
          font-size: 15px;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          color: var(--color-text);
          outline: none;
          transition: border-color 0.2s ease;
          display: block;
        }
        .contact-input:focus {
          border-bottom-color: var(--color-primary);
        }
        .contact-input::placeholder {
          color: var(--color-muted);
          font-weight: 300;
        }
        .contact-label {
          display: block;
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 400;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-muted);
          margin-bottom: 4px;
        }
        .contact-field {
          margin-bottom: 2.5rem;
        }
      `}</style>

      {/* Hero */}
      <section
        className="relative flex items-center justify-center text-center"
        style={{ minHeight: '45vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
          <p className="eyebrow mb-5" style={{ color: '#C8A96E' }}>Let's Begin</p>
          <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            Plan Your Event With Us
          </h1>
          <p className="font-light mt-6 text-base leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Tell us about your vision. We'll respond within 24 hours with a tailored proposal.
          </p>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '5rem', alignItems: 'start' }}>

            {/* LEFT — Contact Info */}
            <Reveal>
              <div>
                <p className="eyebrow mb-4">Get in Touch</p>
                <h2 className="font-cormorant italic font-light leading-tight mb-6" style={{ fontSize: '2.8rem', color: 'var(--color-text)' }}>
                  We'd Love to<br />Hear From You
                </h2>
                <p className="font-light text-sm leading-relaxed mb-12" style={{ color: 'var(--color-muted)' }}>
                  Whether you have a fully formed vision or just the seed of an idea, our events team is here to guide you from concept to the final course.
                </p>

                <div className="flex flex-col gap-8 mb-12">
                  {[
                    { icon: '◎', label: 'Address',  value: '142 Grand Avenue, Suite 300\nNew York, NY 10013' },
                    { icon: '◈', label: 'Phone',    value: '(212) 555-0184' },
                    { icon: '◉', label: 'Email',    value: 'hello@feastandco.com' },
                    { icon: '◷', label: 'Hours',    value: 'Mon – Fri: 9:00am – 6:00pm\nSat: 10:00am – 4:00pm' },
                  ].map(c => (
                    <div key={c.label} className="flex items-start gap-4">
                      <span style={{ color: 'var(--color-accent)', fontSize: '1rem', marginTop: '2px', flexShrink: 0 }}>{c.icon}</span>
                      <div>
                        <p className="eyebrow mb-1" style={{ fontSize: '0.6rem' }}>{c.label}</p>
                        <p className="font-light text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--color-muted)' }}>{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                {siteConfig.contact.mapEmbedUrl ? (
                <iframe
                  src={siteConfig.contact.mapEmbedUrl}
                  width="100%"
                  height="220"
                  style={{ border: '1px solid var(--color-border)', display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  className="w-full flex items-center justify-center"
                  style={{ height: '220px', backgroundColor: 'var(--color-bg3)', border: '1px solid var(--color-border)' }}
                >
                  <span className="font-cormorant italic text-xl opacity-20" style={{ color: 'var(--color-text)' }}>
                    Map Placeholder
                  </span>
                </div>
              )}

                <div className="flex items-center gap-6 mt-8" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                  {['Instagram', 'Facebook', 'Pinterest'].map(s => (
                    <a key={s} href="#" className="eyebrow transition-colors duration-200" style={{ fontSize: '0.6rem', color: 'var(--color-muted)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}>
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* RIGHT — Full Inquiry Form */}
            <Reveal delay={150}>
              {submitted ? (
                <div
                  className="p-16 text-center"
                  style={{ backgroundColor: 'var(--color-bg2)', border: '1px solid var(--color-border)' }}
                >
                  <span className="block text-4xl mb-6" style={{ color: 'var(--color-accent)' }}>✦</span>
                  <h3 className="font-cormorant italic text-3xl mb-4" style={{ color: 'var(--color-text)' }}>
                    Thank You, {form.name.split(' ')[0]}
                  </h3>
                  <p className="font-light text-sm leading-relaxed max-w-sm mx-auto" style={{ color: 'var(--color-muted)' }}>
                    Your inquiry has been received. A member of our events team will be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <div style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', padding: '3rem 3.5rem' }}>
                  <p className="eyebrow mb-10">Inquiry Form</p>

                  <form onSubmit={handleSubmit}>

                    {/* Row 1: Name + Email */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 3rem' }}>
                      <div className="contact-field">
                        <label className="contact-label">Full Name *</label>
                        <input required type="text" className="contact-input" placeholder="Jane Smith" value={form.name} onChange={set('name')} />
                      </div>
                      <div className="contact-field">
                        <label className="contact-label">Email Address *</label>
                        <input required type="email" className="contact-input" placeholder="jane@email.com" value={form.email} onChange={set('email')} />
                      </div>
                    </div>

                    {/* Row 2: Phone + Event Type */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 3rem' }}>
                      <div className="contact-field">
                        <label className="contact-label">Phone Number</label>
                        <input type="tel" className="contact-input" placeholder="(212) 555-0100" value={form.phone} onChange={set('phone')} />
                      </div>
                      <div className="contact-field">
                        <label className="contact-label">Event Type *</label>
                        <select required className="contact-input" value={form.eventType} onChange={set('eventType')}>
                          <option value="" disabled>Select event type</option>
                          <option>Wedding</option>
                          <option>Corporate Event</option>
                          <option>Private Party</option>
                          <option>Gala / Fundraiser</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Guest Count + Event Date */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 3rem' }}>
                      <div className="contact-field">
                        <label className="contact-label">Estimated Guest Count *</label>
                        <select required className="contact-input" value={form.guestCount} onChange={set('guestCount')}>
                          <option value="" disabled>Select range</option>
                          <option>Under 50</option>
                          <option>50 – 100</option>
                          <option>100 – 200</option>
                          <option>200 – 500</option>
                          <option>500+</option>
                        </select>
                      </div>
                      <div className="contact-field">
                        <label className="contact-label">Event Date *</label>
                        <input required type="date" className="contact-input" value={form.eventDate} onChange={set('eventDate')} />
                      </div>
                    </div>

                    {/* Venue — full width */}
                    <div className="contact-field">
                      <label className="contact-label">Venue / Location</label>
                      <input type="text" className="contact-input" placeholder="The Plaza Hotel, New York" value={form.venue} onChange={set('venue')} />
                    </div>

                    {/* Row 4: Package + Budget */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 3rem' }}>
                      <div className="contact-field">
                        <label className="contact-label">Package Interest</label>
                        <select className="contact-input" value={form.packageInterest} onChange={set('packageInterest')}>
                          <option value="" disabled>Select package</option>
                          <option>Silver — $45/person</option>
                          <option>Gold — $75/person</option>
                          <option>Platinum — Custom</option>
                          <option>Not Sure Yet</option>
                        </select>
                      </div>
                      <div className="contact-field">
                        <label className="contact-label">Approximate Budget</label>
                        <select className="contact-input" value={form.budgetRange} onChange={set('budgetRange')}>
                          <option value="" disabled>Select range</option>
                          <option>Under $5,000</option>
                          <option>$5,000 – $10,000</option>
                          <option>$10,000 – $25,000</option>
                          <option>$25,000 – $50,000</option>
                          <option>$50,000+</option>
                        </select>
                      </div>
                    </div>

                    {/* How did you hear — full width */}
                    <div className="contact-field">
                      <label className="contact-label">How Did You Hear About Us?</label>
                      <select className="contact-input" value={form.hearAboutUs} onChange={set('hearAboutUs')}>
                        <option value="" disabled>Select one</option>
                        <option>Google Search</option>
                        <option>Instagram</option>
                        <option>Friend or Family Referral</option>
                        <option>Venue Recommendation</option>
                        <option>Wedding Planner</option>
                        <option>Previous Client</option>
                        <option>Other</option>
                      </select>
                    </div>

                    {/* Notes — full width */}
                    <div className="contact-field">
                      <label className="contact-label">Additional Notes & Special Requests</label>
                      <textarea
                        className="contact-input"
                        placeholder="Tell us about your vision, any dietary needs, theme ideas, or anything else we should know..."
                        rows={5}
                        style={{ resize: 'none', minHeight: '140px' }}
                        value={form.notes}
                        onChange={set('notes')}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        backgroundColor: 'var(--color-primary)',
                        color: '#fff',
                        border: 'none',
                        padding: '1.3rem',
                        fontFamily: "'Jost', sans-serif",
                        fontSize: '0.72rem',
                        fontWeight: 400,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        marginTop: '0.5rem',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                    >
                      Send My Inquiry
                    </button>
                    <p className="text-center mt-5 font-light" style={{ fontSize: '0.72rem', color: 'var(--color-muted)', fontFamily: "'Jost', sans-serif" }}>
                      We respond to all inquiries within 24 hours. Your information is never shared.
                    </p>
                  </form>
                </div>
              )}
            </Reveal>

          </div>
        </div>
      </section>
    </>
  )
}
