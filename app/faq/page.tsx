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

const FAQS = [
  {
    q: 'What is the minimum guest count for your catering services?',
    a: 'Our Silver Package accommodates a minimum of 20 guests. For smaller, more intimate gatherings -- such as private dinner parties of 8-20 guests -- we offer a bespoke Chef\'s Table experience. Please contact us directly to discuss your needs and we\'ll tailor a solution for you.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'We recommend booking at least 3-6 months in advance for weddings and large galas, and 6-8 weeks for corporate events and private parties. Popular dates -- particularly spring and fall weekends -- can book out a full year ahead. We encourage you to reach out as soon as your date is confirmed.',
  },
  {
    q: 'Do you accommodate dietary restrictions and food allergies?',
    a: 'Absolutely. We take dietary needs very seriously. Our team accommodates gluten-free, dairy-free, vegan, vegetarian, kosher, halal, and all major allergen requirements. We ask that you provide a full list of dietary restrictions during the planning process so that we can design a menu that works beautifully for every guest at your table.',
  },
  {
    q: 'Can we request a menu tasting before our event?',
    a: 'Yes. A pre-event tasting session is included with our Gold and Platinum packages. For Silver package clients, tastings are available for an additional fee. We typically schedule tastings 4-6 weeks before the event date. Tastings take place at our kitchen studio and include a curated selection of your chosen menu items.',
  },
  {
    q: 'What is your deposit and cancellation policy?',
    a: 'We require a 30% non-refundable deposit to hold your event date, with the balance due 14 days prior to the event. Cancellations made more than 60 days before the event forfeit the deposit only. Cancellations within 60 days are subject to 50% of the total contract value. Cancellations within 14 days are subject to the full contract amount. We strongly recommend event insurance.',
  },
  {
    q: 'Do you provide rentals -- tables, linens, chairs, dishware?',
    a: 'Our packages include standard linen tablecloths and napkins. For full rental services -- including tables, chairs, charger plates, glassware, and specialty linens -- we partner with premium local rental companies and can manage the entire rental order on your behalf. Rental costs are passed through at cost plus a coordination fee.',
  },
  {
    q: 'What is your staff-to-guest ratio?',
    a: 'For plated dinners, we maintain a ratio of 1 server per 10-12 guests, ensuring attentive and unhurried service. For cocktail receptions and buffet-style events, ratios are adjusted accordingly. Our Platinum package includes white-glove staffing at a 1:8 ratio. All staff are fully trained, uniformed, and background-checked.',
  },
  {
    q: 'Do you travel outside of the city for events?',
    a: 'Yes. We regularly cater events throughout the tri-state area including the Hamptons, Hudson Valley, Connecticut, and New Jersey. Events beyond a 30-mile radius from midtown Manhattan are subject to a travel and logistics fee, which we will clearly outline in your proposal. International destination events are considered on a case-by-case basis.',
  },
  {
    q: 'Can you work with the venue\'s existing kitchen?',
    a: 'We are experienced working in a wide range of kitchen environments -- from fully equipped hotel kitchens to tented outdoor events with temporary cooking facilities. During our initial site visit, our team assesses the space and develops a service plan appropriate for the venue\'s infrastructure.',
  },
  {
    q: 'How do we get started?',
    a: 'Simply submit an inquiry through our Contact page with your event details -- date, guest count, venue, and any preliminary ideas. Our events team will respond within 24 hours to schedule a complimentary consultation call. From there, we\'ll develop a personalised proposal for your review.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  const { ref, visible } = useInView()

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s ease ${index * 60}ms, transform 0.6s ease ${index * 60}ms`,
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-start justify-between gap-6 py-7"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <span className="font-cormorant text-xl lg:text-2xl" style={{ color: 'var(--color-text)', lineHeight: 1.3 }}>
          {q}
        </span>
        <span
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-1 transition-transform duration-300"
          style={{
            border: '1px solid var(--color-border)',
            color: 'var(--color-accent)',
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            fontSize: '1.2rem',
            lineHeight: 1,
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? '600px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s ease',
        }}
      >
        <p className="font-light text-base leading-relaxed pb-7" style={{ color: 'var(--color-muted)' }}>
          {a}
        </p>
      </div>
    </div>
  )
}

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-center justify-center text-center"
        style={{ minHeight: '52vh', background: 'linear-gradient(135deg, #1a1208 0%, #2c1f0e 50%, #1a1208 100%)' }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
          <p className="eyebrow mb-5" style={{ color: '#C8A96E' }}>Got Questions?</p>
          <h1 className="font-cormorant italic font-light text-white leading-tight" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            Frequently Asked Questions
          </h1>
          <p className="font-light mt-6 text-base leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Everything you need to know before your first conversation with our team.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-28 lg:py-36" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div style={{ borderTop: '1px solid var(--color-border)' }}>
              {FAQS.map((faq, i) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>

            {/* Still have questions */}
            <Reveal>
              <div
                className="mt-16 p-10 text-center"
                style={{ backgroundColor: 'var(--color-bg2)', border: '1px solid var(--color-border)' }}
              >
                <p className="eyebrow mb-4">Still Have Questions?</p>
                <h3 className="font-cormorant italic text-3xl mb-4" style={{ color: 'var(--color-text)' }}>
                  We're Here to Help
                </h3>
                <p className="font-light text-sm leading-relaxed mb-8 max-w-md mx-auto" style={{ color: 'var(--color-muted)' }}>
                  Our events team is available Monday through Friday, 9am-6pm. We respond to all inquiries within 24 hours.
                </p>
                <Link href="/contact" className="btn-primary">Contact Our Team</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
