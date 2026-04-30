'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const timelineEvents = [
  {
    date: '16 октября',
    day: 'День 1',
    side: 'usa',
    severity: 'high',
    title: 'ExComm: закрытый старт дуэли',
    description: 'Кеннеди собирает узкий круг советников. Главный вопрос — как надавить на СССР, не загнав себя в немедленную войну.',
    detail: 'Спор шёл не только о военной эффективности вариантов, но и о психологическом эффекте: что сочтёт Кремль решимостью, а что — паникой.',
    icon: '🧭',
  },
  {
    date: '18 октября',
    day: 'День 3',
    side: 'both',
    severity: 'high',
    title: 'Кеннеди слушает Громыко и молчит',
    description: 'На встрече в Белом доме Кеннеди не раскрывает, что уже знает о ракетах. Он сохраняет информационное преимущество как рычаг давления.',
    detail: 'Это был осознанный психологический ход: не спорить, а дать Москве сделать неверную публичную ставку.',
    icon: '🤝',
  },
  {
    date: '22 октября',
    day: 'День 7',
    side: 'usa',
    severity: 'critical',
    title: 'Телевизионный ультиматум Кеннеди',
    description: 'Кеннеди публично объявляет «карантин» Кубы. Речь адресована не только США, но и лично Хрущёву.',
    detail: 'Формула была рассчитана на восприятие: жёстко для мира, но без слова «блокада», чтобы оставить пространство для отступления без унижения.',
    icon: '📺',
  },
  {
    date: '24 октября',
    day: 'День 9',
    side: 'ussr',
    severity: 'critical',
    title: 'Хрущёв останавливает корабли',
    description: 'Советские суда у линии карантина снижают ход. Москва демонстрирует, что не ищет немедленного столкновения.',
    detail: 'Это был сигнал: СССР готов спорить жёстко, но не хочет быть инициатором необратимой эскалации.',
    icon: '⚓',
  },
  {
    date: '26 октября',
    day: 'День 11',
    side: 'ussr',
    severity: 'high',
    title: 'Первое письмо: мягкий тон',
    description: 'Хрущёв отправляет эмоциональное послание с готовностью к компромиссу при гарантиях ненападения на Кубу.',
    detail: 'Тон письма резко контрастировал с публичной риторикой — это дало Вашингтону шанс ответить на более гибкий сценарий.',
    icon: '✉',
  },
  {
    date: '27 октября',
    day: 'День 12',
    side: 'both',
    severity: 'maximum',
    title: 'Жёсткое письмо и пик напряжения',
    description: 'Второе письмо Хрущёва требует уже и вывода ракет США из Турции. В тот же день сбит американский U-2.',
    detail: 'Вашингтон выбирает психологически точный ответ: публично реагирует на мягкое письмо, а вопрос Турции уводит в закрытый канал.',
    icon: '☢',
  },
  {
    date: '28 октября',
    day: 'День 13',
    side: 'both',
    severity: 'resolved',
    title: 'Компромисс без капитуляции',
    description: 'Хрущёв объявляет о демонтаже ракет на Кубе. США дают гарантии ненападения и тайно соглашаются убрать «Юпитеры» из Турции.',
    detail: 'Кризис завершился там, где начался: в психологии лидерства. Оба сохранили лицо и избежали шага, после которого нет возврата.',
    icon: '🕊',
  },
]

const severityColors: Record<string, string> = {
  critical: '#C0392B',
  high: '#E67E22',
  maximum: '#8B1A10',
  resolved: '#27AE60',
}

const sideLabel: Record<string, { color: string, label: string }> = {
  usa: { color: '#1A3A5C', label: 'США' },
  ussr: { color: '#C0392B', label: 'СССР' },
  both: { color: '#6B6760', label: 'ОБА' },
}

export default function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeEvent, setActiveEvent] = useState<number | null>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { opacity: 0, x: i % 2 === 0 ? -60 : 60 },
          {
            opacity: 1, x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' }
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: '#FDFAF4' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">II</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Лента <em className="text-red-soviet">сигналов</em><br />между Москвой и Вашингтоном
          </h2>
          <p className="text-sans text-warmgray-600 max-w-xl mx-auto">
            Не просто события, а последовательность психологических ходов двух лидеров.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block timeline-line" />

          <div className="space-y-8">
            {timelineEvents.map((event, i) => {
              const isLeft = i % 2 === 0
              const isActive = activeEvent === i
              const sideInfo = sideLabel[event.side]
              const color = severityColors[event.severity]

              return (
                <div
                  key={i}
                  ref={el => { itemsRef.current[i] = el }}
                  className={`flex items-start gap-6 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className="flex-1">
                    <div
                      className={`card-lift cursor-pointer p-6 bg-white rounded-sm border transition-all duration-300 ${
                        isActive ? 'border-red-soviet shadow-card-hover' : 'border-cream-200 shadow-paper'
                      }`}
                      onClick={() => setActiveEvent(isActive ? null : i)}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className="text-mono text-[9px] tracking-widest font-medium px-2 py-0.5 rounded-sm"
                              style={{ background: `${sideInfo.color}15`, color: sideInfo.color }}
                            >
                              {sideInfo.label}
                            </span>
                            <span
                              className="text-mono text-[9px] tracking-widest"
                              style={{ color }}
                            >
                              {event.day.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-mono text-xs text-warmgray-400">{event.date}</div>
                        </div>
                        <div className="text-2xl">{event.icon}</div>
                      </div>

                      <h3 className="heading-serif text-lg text-warmgray-900 mb-2">{event.title}</h3>
                      <p className="text-sans text-sm text-warmgray-600 leading-relaxed">{event.description}</p>

                      {/* Expandable detail */}
                      <div
                        className="overflow-hidden transition-all duration-500"
                        style={{ maxHeight: isActive ? '200px' : '0' }}
                      >
                        <div className="mt-4 pt-4 border-t border-cream-200">
                          <p className="text-sans text-sm text-warmgray-700 leading-relaxed italic">
                            {event.detail}
                          </p>
                        </div>
                      </div>

                      {/* Expand button */}
                      <button
                        className="mt-3 text-mono text-[9px] tracking-widest flex items-center gap-1"
                        style={{ color }}
                      >
                        {isActive ? 'СВЕРНУТЬ' : 'ПОДРОБНЕЕ'}
                        <svg
                          className={`w-3 h-3 transition-transform ${isActive ? 'rotate-180' : ''}`}
                          viewBox="0 0 12 12" fill="none"
                        >
                          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </button>

                      {/* Severity indicator */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-sm"
                        style={{ background: color }}
                      />
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex flex-col items-center flex-shrink-0 w-8">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white shadow-paper z-10 transition-transform duration-300"
                      style={{
                        background: color,
                        transform: isActive ? 'scale(1.5)' : 'scale(1)'
                      }}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
