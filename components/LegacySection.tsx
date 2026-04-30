'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const legacies = [
  {
    icon: '🎯',
    title: 'Жёсткость на публике, гибкость в тени',
    description: 'Обе стороны разделяли риторику для масс и реальные переговоры для выхода из кризиса.',
    year: 'ТАКТИКА',
    color: '#1A3A5C',
  },
  {
    icon: '🪞',
    title: 'Сохранение лица противника',
    description: 'Рабочий компромисс стал возможен только тогда, когда ни одна сторона не выглядела капитулировавшей.',
    year: 'ПРИНЦИП',
    color: '#C0392B',
  },
  {
    icon: '📨',
    title: 'Каналы связи важнее громких заявлений',
    description: 'Письма и закрытые переговоры оказались эффективнее, чем публичный обмен угрозами.',
    year: 'МЕХАНИКА',
    color: '#2E6DA4',
  },
  {
    icon: '⚖',
    title: 'Контроль эскалации — навык лидера',
    description: 'Ключевой вопрос не «кто сильнее», а «кто способен остановиться у края».',
    year: 'УРОК',
    color: '#E67E22',
  },
]

export default function LegacySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.legacy-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.legacy-grid', start: 'top 80%' }
        }
      )

      // Counter animation
      const counters = counterRef.current?.querySelectorAll('.count-num')
      if (counters) {
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target') || '0')
          gsap.fromTo({ val: 0 },
            { val: 0 },
            {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function() {
                counter.textContent = Math.round(this.targets()[0].val).toString()
              },
              scrollTrigger: { trigger: counterRef.current, start: 'top 80%' }
            }
          )
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF3E0 0%, #F0EDE8 100%)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">VI</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Уроки <em className="text-red-soviet">психологической дуэли</em>
          </h2>
          <p className="text-sans text-warmgray-600 max-w-xl mx-auto">
            Главный итог октября 1962: кризисы выигрывают не силой, а управлением восприятием и риском.
          </p>
        </div>

        {/* Big stats */}
        <div
          ref={counterRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-cream-200 mb-16 rounded-sm overflow-hidden border border-cream-200"
        >
          {[
            { target: 13, suffix: '', label: 'дней до развязки', color: '#C0392B' },
            { target: 2, suffix: '', label: 'письма Хрущёва за сутки', color: '#1A3A5C' },
            { target: 1, suffix: '', label: 'закрытая уступка по Турции', color: '#6B6760' },
            { target: 0, suffix: '', label: 'допустимых ошибок', color: '#27AE60' },
          ].map((item, i) => (
            <div key={i} className="bg-white px-6 py-8 text-center">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2" style={{ color: item.color }}>
                <span className="count-num" data-target={item.target}>0</span>{item.suffix}
              </div>
              <div className="text-sans text-xs text-warmgray-500 leading-tight">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Legacy cards */}
        <div className="legacy-grid grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {legacies.map((legacy, i) => (
            <div
              key={i}
              className="legacy-card card-lift bg-white p-6 rounded-sm border border-cream-200 shadow-paper text-center group relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: legacy.color }}
              />
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center text-2xl mx-auto mb-4"
                style={{ background: `${legacy.color}12` }}
              >
                {legacy.icon}
              </div>
              <div
                className="text-mono text-[9px] tracking-widest mb-2 font-medium"
                style={{ color: legacy.color }}
              >
                {legacy.year}
              </div>
              <h3 className="heading-serif text-base text-warmgray-900 mb-3">{legacy.title}</h3>
              <p className="text-sans text-sm text-warmgray-600 leading-relaxed">{legacy.description}</p>
            </div>
          ))}
        </div>

        {/* Final quote */}
        <div
          className="relative p-10 md:p-16 rounded-sm overflow-hidden"
          style={{ background: '#1E1C18' }}
        >
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 10px)'
            }}
          />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="text-mono text-[9px] tracking-[0.3em] text-warmgray-400 mb-6 uppercase">
              Главный вывод
            </div>

            <blockquote className="font-display text-2xl md:text-3xl text-cream-100 italic font-semibold leading-relaxed mb-8">
              «Кризис закончился не победой одной стороны, а тем, что обе стороны получили способ отступить без унижения.»
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-red-soviet/60" />
              <span className="text-mono text-xs text-warmgray-400">
                Психологический итог 1962
              </span>
              <div className="h-px w-12 bg-red-soviet/60" />
            </div>
          </div>
        </div>

        {/* Closing note */}
        <div className="mt-8 p-6 bg-warmgray-100 rounded-sm border-l-4 border-blue-navy">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-blue-navy/15 flex items-center justify-center text-blue-navy font-bold text-sm flex-shrink-0">
              FX
            </div>
            <div>
              <p className="text-sans text-sm font-medium text-warmgray-800 mb-1">
                Формула выхода из кризиса
              </p>
              <p className="text-sans text-sm text-warmgray-600 leading-relaxed">
                Кеннеди и Хрущёв остановили эскалацию, когда перешли от демонстрации силы к управлению интерпретациями:
                публично — твёрдость, в закрытом диалоге — обмен гарантиями и уступками.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
