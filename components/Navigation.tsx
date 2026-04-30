'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const navLinks = [
  { href: '#hero', label: 'Дуэль' },
  { href: '#context', label: 'Психофронт' },
  { href: '#timeline', label: 'Сигналы' },
  { href: '#map', label: 'Карта давления' },
  { href: '#figures', label: 'Лидеры' },
  { href: '#documents', label: 'Переписка' },
  { href: '#legacy', label: 'Уроки' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.fromTo(nav,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
    )

    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      // Active section detection
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-md shadow-paper border-b border-cream-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="16" r="14" fill="none" stroke="#C0392B" strokeWidth="2" />
              <circle cx="16" cy="16" r="3" fill="#C0392B" />
              <line x1="16" y1="2" x2="16" y2="10" stroke="#C0392B" strokeWidth="1.5" />
              <line x1="16" y1="22" x2="16" y2="30" stroke="#C0392B" strokeWidth="1.5" />
              <line x1="2" y1="16" x2="10" y2="16" stroke="#C0392B" strokeWidth="1.5" />
              <line x1="22" y1="16" x2="30" y2="16" stroke="#C0392B" strokeWidth="1.5" />
            </svg>
          </div>
          <div>
            <div className="font-display text-sm font-bold text-warmgray-900 leading-none">ДУЭЛЬ НЕРВОВ</div>
            <div className="text-mono text-[10px] text-warmgray-400 tracking-widest">КЕННЕДИ · ХРУЩЁВ · 1962</div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sans text-sm px-3 py-1.5 rounded transition-all duration-200 relative group ${
                activeSection === link.href.slice(1)
                  ? 'text-red-soviet font-medium'
                  : 'text-warmgray-600 hover:text-warmgray-900'
              }`}
            >
              {activeSection === link.href.slice(1) && (
                <span className="absolute inset-0 bg-red-soviet/8 rounded" />
              )}
              {link.label}
            </a>
          ))}
        </div>

        {/* Classified stamp */}
        <div className="hidden lg:block">
          <span className="stamp text-red-soviet border-red-soviet text-[9px]">
            Досье
          </span>
        </div>

        {/* Mobile menu */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <div className={`w-5 h-0.5 bg-warmgray-800 transition-all mb-1.5 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-warmgray-800 transition-all mb-1.5 ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-warmgray-800 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-cream-50/98 backdrop-blur-md border-t border-cream-200 px-6 py-4">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-sans text-warmgray-700 border-b border-cream-200 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
