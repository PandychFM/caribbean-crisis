'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const contextCards = [
  {
    icon: '🎭',
    color: '#1A3A5C',
    title: 'Публичный театр силы',
    text: 'Оба лидера говорили жёстко для своей аудитории: Кеннеди — для союзников и военных, Хрущёв — для партийной элиты и социалистического блока.',
    tag: 'ПСИХОЛОГИЯ ВЛАСТИ'
  },
  {
    icon: '♟',
    color: '#C0392B',
    title: 'Блеф на краю войны',
    text: 'Морской «карантин», движение кораблей и военная готовность были не только военными шагами, но и проверкой, кто первым дрогнет психологически.',
    tag: 'БРИНКМЕНШИП'
  },
  {
    icon: '📡',
    color: '#E67E22',
    title: 'Сигналы вместо выстрелов',
    text: 'Телевыступления, радиопослания и письма стали главным оружием: смысл имели не только слова, но и тон, скорость ответа и адресат.',
    tag: 'КОММУНИКАЦИЯ'
  },
  {
    icon: '🧠',
    color: '#6B6760',
    title: 'Страх потери лица',
    text: 'Главный риск для обоих лидеров — выглядеть слабыми. Компромисс был возможен только в форме, где каждая сторона сохраняла политическое достоинство.',
    tag: 'ВНУТРЕННЕЕ ДАВЛЕНИЕ'
  },
]

export default function ContextSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
        }
      )

      // Cards stagger
      const cards = cardsRef.current?.querySelectorAll('.context-card')
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 60, rotateY: -10 },
          {
            opacity: 1, y: 0, rotateY: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 75%' }
          }
        )
      }

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll('.stat-number')
      if (statNumbers) {
        gsap.fromTo(statsRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%' }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="context"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF3E0 0%, #FDFAF4 100%)' }}
    >
      {/* Decorative background text */}
      <div
        className="absolute top-0 left-0 text-mono font-bold pointer-events-none select-none"
        style={{ fontSize: '22vw', color: 'rgba(26,58,92,0.03)', lineHeight: 0.9, letterSpacing: '-0.05em' }}
      >
        SIGNAL<br />WAR
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20" ref={headingRef}>
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">I</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Психологический фронт
          </h2>
          <p className="text-sans text-lg text-warmgray-600 max-w-2xl mx-auto">
            Осенью 1962 года исход зависел не только от ракет.
            Ключевым полем боя стали восприятие, страх и контроль над эскалацией.
          </p>
        </div>

        {/* Stats bar */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 p-8 rounded-sm"
          style={{ background: '#1E1C18' }}
        >
          {[
            { number: '2', label: 'лидера у пульта решения', color: '#5B9BD5' },
            { number: '13', label: 'дней психологического давления', color: '#C0392B' },
            { number: '3', label: 'ключевых послания', color: '#E67E22' },
            { number: '1', label: 'ошибка до ядерной войны', color: '#27AE60' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="stat-number font-display text-3xl md:text-4xl font-bold mb-1"
                style={{ color: stat.color }}
              >
                {stat.number}
              </div>
              <div className="text-sans text-xs text-warmgray-400 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Context cards */}
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6">
          {contextCards.map((card, i) => (
            <div
              key={i}
              className="context-card card-lift group p-8 bg-white rounded-sm border border-cream-200 shadow-paper relative overflow-hidden"
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 transition-transform duration-500"
                style={{ background: card.color }}
              />

              {/* Tag */}
              <div
                className="text-mono text-[9px] tracking-widest mb-4 font-medium"
                style={{ color: card.color }}
              >
                {card.tag}
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="text-3xl w-12 h-12 flex items-center justify-center rounded-sm flex-shrink-0"
                  style={{ background: `${card.color}12` }}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 className="heading-serif text-xl text-warmgray-900 mb-3">{card.title}</h3>
                  <p className="text-body text-sm text-warmgray-600 leading-relaxed">{card.text}</p>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), ${card.color}08 0%, transparent 60%)` }}
              />
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-20 max-w-3xl mx-auto text-center">
          <blockquote className="heading-serif text-xl md:text-2xl text-warmgray-700 italic leading-relaxed quote-marks">
            Смысл каждого шага был в том, как его прочитает противник: слабость, решимость или приглашение к компромиссу.
          </blockquote>
          <cite className="block mt-4 text-mono text-xs text-warmgray-400 tracking-widest not-italic">
            — Логика психологической дуэли, октябрь 1962
          </cite>
        </div>
      </div>
    </section>
  )
}
