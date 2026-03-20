'use client'

import Link from 'next/link'

const QUICK_LINKS = ['Home', 'Packages', 'Gallery', 'About', 'FAQ', 'Contact']
const SERVICES = ['Wedding Catering', 'Corporate Events', 'Private Parties', 'Galas & Fundraisers', 'Add-On Services', 'Custom Menus']

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-bg2)', borderTop: '1px solid var(--color-border)' }}>
      <style>{`
        .footer-link { color: var(--color-muted); text-decoration: none; font-size: 0.875rem; font-weight: 300; transition: color 0.2s; }
        .footer-link:hover { color: var(--color-accent); }
        .footer-social { color: var(--color-muted); font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; transition: color 0.2s; }
        .footer-social:hover { color: var(--color-accent); }
      `}</style>
      <div className="section-container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <span className="font-cormorant italic text-3xl" style={{ color: 'var(--color-text)' }}>
                Feast <span style={{ color: 'var(--color-accent)' }}>&amp;</span> Co
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed font-light" style={{ color: 'var(--color-muted)' }}>
              Crafting unforgettable dining experiences for life's most meaningful moments. Serving the greater metropolitan area since 2008.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {['Instagram', 'Facebook', 'Pinterest'].map(s => (
                <a key={s} href="#" className="footer-social">{s}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="eyebrow mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(l => (
                <li key={l}>
                  <Link href={l === 'Home' ? '/' : `/${l.toLowerCase()}`} className="footer-link">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="eyebrow mb-6">Services</h4>
            <ul className="flex flex-col gap-3">
              {SERVICES.map(s => (
                <li key={s} className="text-sm font-light" style={{ color: 'var(--color-muted)' }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="eyebrow mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              {[
                { label: 'Address', value: '142 Grand Avenue, Suite 300\nNew York, NY 10013' },
                { label: 'Phone',   value: '(212) 555-0184' },
                { label: 'Email',   value: 'hello@feastandco.com' },
                { label: 'Hours',   value: 'Mon - Fri: 9am - 6pm\nSat: 10am - 4pm' },
              ].map(c => (
                <li key={c.label}>
                  <span className="eyebrow" style={{ fontSize: '0.6rem' }}>{c.label}</span>
                  <p className="mt-1 text-sm font-light leading-relaxed whitespace-pre-line" style={{ color: 'var(--color-muted)' }}>
                    {c.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="section-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-light" style={{ color: 'var(--color-muted)' }}>
            &copy; {new Date().getFullYear()} Feast &amp; Co. All rights reserved.
          </p>
          <p className="text-xs font-light" style={{ color: 'var(--color-muted)' }}>
            Crafted with care &middot; New York City
          </p>
        </div>
      </div>
    </footer>
  )
}
