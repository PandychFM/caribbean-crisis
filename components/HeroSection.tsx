'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Initial reveal
      tl.fromTo(overlayRef.current,
        { scaleY: 1 },
        { scaleY: 0, duration: 1.2, ease: 'power4.inOut', transformOrigin: 'top' }
      )
      .fromTo(badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.2'
      )
      .fromTo(titleRef.current?.querySelectorAll('.word') || [],
        { opacity: 0, y: 80, rotateX: -20 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.12 },
        '-=0.3'
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.3'
      )
      .fromTo(counterRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.4)' },
        '-=0.2'
      )

      // Floating orbs
      gsap.to(orb1Ref.current, {
        y: -30, x: 20,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
      gsap.to(orb2Ref.current, {
        y: 20, x: -15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])


  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDFAF4 0%, #FAF3E0 40%, #F0EDE8 100%)' }}
    >
      {/* Cover overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-30"
        style={{ background: '#1E1C18' }}
      />

      {/* Background decorations */}
      <div
        ref={orb1Ref}
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,57,43,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(26,58,92,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1E1C18" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative lines */}
      <div className="absolute left-8 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, transparent, rgba(192,57,43,0.2), transparent)' }} />
      <div className="absolute right-8 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, transparent, rgba(26,58,92,0.15), transparent)' }} />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div ref={badgeRef} className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-red-soviet/40" />
          <span className="text-mono text-xs text-red-soviet tracking-[0.3em] uppercase">
            13 дней психологической дуэли · октябрь 1962
          </span>
          <div className="h-px w-16 bg-red-soviet/40" />
        </div>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="heading-display mb-6 overflow-hidden"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', perspective: '800px' }}
        >
          <span className="word inline-block mr-4 text-warmgray-900">Кеннеди</span>
          <br className="hidden sm:block" />
          <span className="word inline-block mr-4 relative">
            <span
              className="glitch-text relative z-10"
              data-text="vs Хрущёв"
              style={{ color: '#C0392B' }}
            >vs Хрущёв</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-sans text-lg md:text-xl text-warmgray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Это не просто история ракет на Кубе — это поединок двух лидеров,
          где каждое публичное слово, пауза и письмо были психологическим оружием.
        </p>

        {/* Countdown display */}
        <div ref={counterRef} className="flex items-center justify-center gap-3 md:gap-6 mb-14">
          {[
            { value: '2', label: 'лидера' },
            { value: '13', label: 'дней давления' },
            { value: '~', label: '' },
            { value: '1', label: 'ошибка до войны' },
          ].map((item, i) => (
            <div key={i} className={`text-center ${item.value === '~' ? 'text-red-soviet text-3xl' : ''}`}>
              {item.value !== '~' ? (
                <>
                  <div
                    className="font-display text-3xl md:text-5xl font-bold"
                    style={{ color: i === 0 ? '#C0392B' : i === 1 ? '#1A3A5C' : '#1E1C18' }}
                  >
                    {item.value}
                  </div>
                  <div className="text-mono text-[10px] text-warmgray-400 tracking-widest mt-1 uppercase">
                    {item.label}
                  </div>
                </>
              ) : (
                <span>×</span>
              )}
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#context"
            className="group relative inline-flex items-center gap-3 px-8 py-4 text-sans font-medium text-sm overflow-hidden rounded-sm"
            style={{ background: '#C0392B', color: 'white' }}
          >
            <span className="relative z-10">Войти в переговорную</span>
            <svg className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
            <div className="absolute inset-0 bg-red-dark translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
          </a>
          <a
            href="#timeline"
            className="inline-flex items-center gap-3 px-8 py-4 text-sans font-medium text-sm border border-warmgray-300 text-warmgray-700 hover:border-warmgray-600 hover:text-warmgray-900 transition-colors rounded-sm"
          >
            Лента сигналов
          </a>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-mono text-[10px] text-warmgray-400 tracking-widest">ЛИСТАЙТЕ</span>
        <div className="w-5 h-8 border border-warmgray-300 rounded-full flex items-start justify-center p-1">
          <div
            className="w-1 h-2 rounded-full bg-red-soviet"
            style={{
              animation: 'scrollBounce 2s ease-in-out infinite'
            }}
          />
        </div>
        <style>{`
          @keyframes scrollBounce {
            0%, 100% { transform: translateY(0); opacity: 1; }
            50% { transform: translateY(12px); opacity: 0.3; }
          }
        `}</style>
      </div>

      {/* Year decoration */}
      <div
        className="absolute right-12 bottom-12 text-mono text-[120px] font-bold pointer-events-none select-none"
        style={{ color: 'rgba(192,57,43,0.04)', lineHeight: 1 }}
      >
        1962
      </div>
    </section>
  )
}
