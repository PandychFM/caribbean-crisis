'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const figures = [
  {
    name: 'Джон Ф. Кеннеди',
    role: 'Президент США',
    side: 'usa',
    color: '#1A3A5C',
    initials: 'JFK',
    years: '1917–1963',
    description: 'Сделал ставку на контролируемую эскалацию: жёсткий публичный сигнал и параллельный поиск выхода через закрытые каналы.',
    quote: 'Наша задача — быть твёрдыми, не становясь слепыми.',
    decisions: [
      'Отказался от немедленного авиаудара',
      'Выбрал «карантин» как ограниченный сигнал силы',
      'Публично удерживал линию решимости',
      'Через закрытый канал согласовал компромисс по Турции'
    ],
    outcome: 'контролируемая жесткость',
  },
  {
    name: 'Никита Хрущёв',
    role: 'Первый секретарь ЦК КПСС',
    side: 'ussr',
    color: '#C0392B',
    initials: 'НХ',
    years: '1894–1971',
    description: 'Сначала повысил ставки, затем сменил тон и выбрал выход, в котором СССР мог отступить без образа поражения.',
    quote: 'Если оппонент не видит для себя выхода, он опаснее любого оружия.',
    decisions: [
      'Разместил ракеты как психологический контрбаланс',
      'Остановил корабли у линии карантина',
      'Отправил два письма с разной степенью жёсткости',
      'Принял демонтаж ракет при гарантиях по Кубе'
    ],
    outcome: 'демонстративная уступка',
  },
]

const outcomeColor: Record<string, string> = {
  'контролируемая жесткость': '#1A3A5C',
  'демонстративная уступка': '#C0392B',
}

export default function FiguresSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeFigure, setActiveFigure] = useState<number | null>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.figure-card')
      if (!cards) return

      gsap.fromTo(cards,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="figures"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF3E0 0%, #F0EDE8 100%)' }}
    >
      {/* Decorative */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{
          fontSize: '20vw',
          color: 'rgba(192,57,43,0.03)',
          fontFamily: 'Playfair Display, serif',
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: '-0.05em'
        }}
      >
        DUEL
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">IV</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Два лидера, <em className="text-red-soviet">одна партия нервов</em>
          </h2>
          <p className="text-sans text-warmgray-600 max-w-xl mx-auto">
            Публичная жёсткость и закрытая гибкость — ключевая психологическая механика кризиса.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6">
          {figures.map((figure, i) => {
            const isActive = activeFigure === i

            return (
              <div
                key={i}
                className={`figure-card card-lift cursor-pointer bg-white rounded-sm border transition-all duration-300 overflow-hidden ${
                  isActive ? 'border-warmgray-400 shadow-card-hover' : 'border-cream-200 shadow-paper'
                }`}
                onClick={() => setActiveFigure(isActive ? null : i)}
              >
                {/* Top colored band */}
                <div className="h-1.5" style={{ background: figure.color }} />

                <div className="p-6">
                  {/* Avatar + name */}
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-sm flex items-center justify-center text-lg font-display font-bold text-white flex-shrink-0"
                      style={{ background: figure.color }}
                    >
                      {figure.initials}
                    </div>
                    <div>
                      <div className="heading-serif text-base text-warmgray-900">{figure.name}</div>
                      <div className="text-sans text-xs text-warmgray-500 mt-0.5">{figure.role}</div>
                      <div className="text-mono text-[9px] text-warmgray-400 mt-0.5">{figure.years}</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sans text-sm text-warmgray-600 leading-relaxed mb-4">
                    {figure.description}
                  </p>

                  {/* Outcome badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className="text-mono text-[9px] tracking-widest px-2 py-1 rounded-sm"
                      style={{
                        background: `${outcomeColor[figure.outcome]}15`,
                        color: outcomeColor[figure.outcome]
                      }}
                    >
                      {figure.outcome.toUpperCase()}
                    </span>
                    <button className="text-mono text-[9px] text-warmgray-400 flex items-center gap-1">
                      {isActive ? 'СВЕРНУТЬ' : 'ЦИТАТА'}
                      <svg
                        className={`w-3 h-3 transition-transform ${isActive ? 'rotate-180' : ''}`}
                        viewBox="0 0 12 12" fill="none"
                      >
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>

                  {/* Expandable: quote + decisions */}
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={{ maxHeight: isActive ? '400px' : '0' }}
                  >
                    <div className="mt-4 pt-4 border-t border-cream-200 space-y-4">
                      {/* Quote */}
                      <blockquote
                        className="text-sans text-sm italic leading-relaxed quote-marks"
                        style={{ color: figure.color }}
                      >
                        {figure.quote}
                      </blockquote>

                      {/* Key decisions */}
                      <div>
                        <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-2">КЛЮЧЕВЫЕ РЕШЕНИЯ</div>
                        <ul className="space-y-1">
                          {figure.decisions.map((d, di) => (
                            <li key={di} className="flex items-start gap-2">
                              <div
                                className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                                style={{ background: figure.color }}
                              />
                              <span className="text-sans text-xs text-warmgray-600">{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
