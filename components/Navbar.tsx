'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTheme, Theme } from '@/context/ThemeContext'
import { siteConfig } from '@/lib/siteConfig'

const LINKS = [
  { href: '/',         label: 'Home' },
  { href: '/packages', label: 'Packages' },
  { href: '/gallery',  label: 'Gallery' },
  { href: '/about',    label: 'About' },
  { href: '/faq',      label: 'FAQ' },
  { href: '/contact',  label: 'Contact' },
]

const SWATCHES: { id: Theme; color: string; label: string }[] = [
  { id: 'organic',  color: '#2D5016', label: 'Organic' },
  { id: 'blacktie', color: '#D4AF37', label: 'Black Tie' },
  { id: 'romance',  color: '#6B2737', label: 'Romance' },
  { id: 'modern',   color: '#1B2A4A', label: 'Modern' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      style={{
        backgroundColor: scrolled ? 'var(--color-bg)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            {siteConfig.logo.image ? (
              <Image
                src={siteConfig.logo.image}
                alt={siteConfig.logo.altText}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="object-contain"
              />
            ) : (
              <span
                className="font-cormorant italic text-3xl tracking-wide"
                style={{ color: 'var(--color-text)' }}
              >
                {siteConfig.name.includes('&')
                  ? <>
                      {siteConfig.name.split('&')[0]}
                      <span style={{ color: 'var(--color-accent)' }}>&amp;</span>
                      {siteConfig.name.split('&')[1]}
                    </>
                  : siteConfig.name
                }
              </span>
            )}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {LINKS.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link ${pathname === l.href ? 'active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: swatches + CTA */}
          <div className="flex items-center gap-5">
            <div className="hidden sm:flex items-center gap-2.5">
              {SWATCHES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setTheme(s.id)}
                  title={s.label}
                  className="w-4 h-4 rounded-full transition-all duration-200 flex-shrink-0"
                  style={{
                    backgroundColor: s.color,
                    outline: theme === s.id ? `2px solid ${s.color}` : '2px solid transparent',
                    outlineOffset: '2px',
                  }}
                />
              ))}
            </div>
            <Link href="/contact" className="hidden lg:block btn-primary text-sm py-3 px-6">
              Book Now
            </Link>
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setOpen(!open)}
            >
              <span className={`block w-6 h-px transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-text)' }} />
              <span className={`block w-6 h-px transition-all duration-300 ${open ? 'opacity-0' : ''}`} style={{ backgroundColor: 'var(--color-text)' }} />
              <span className={`block w-6 h-px transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-text)' }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-screen' : 'max-h-0'}`}
        style={{ backgroundColor: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}
      >
        <div className="section-container py-8 flex flex-col gap-6">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} className="nav-link text-base" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-2">
            {SWATCHES.map(s => (
              <button key={s.id} onClick={() => setTheme(s.id)} className="w-5 h-5 rounded-full"
                style={{ backgroundColor: s.color, outline: theme === s.id ? `2px solid ${s.color}` : '2px solid transparent', outlineOffset: '2px' }} />
            ))}
          </div>
          <Link href="/contact" className="btn-primary text-center mt-2" onClick={() => setOpen(false)}>
            Book Now
          </Link>
        </div>
      </div>
    </header>
  )
}