'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const documents = [
  {
    id: 'kennedy_speech',
    title: 'Обращение Кеннеди к нации',
    date: '22 октября 1962',
    classification: 'СОВЕРШЕННО СЕКРЕТНО',
    type: 'Публичный сигнал',
    color: '#1A3A5C',
    excerpt: 'Любая ядерная ракета, запущенная с Кубы, будет расценена как [ЗАСЕКРЕЧЕНО] и повлечёт [ЗАСЕКРЕЧЕНО].',
    redacted: ['нападение Советского Союза на США', 'полномасштабный ответ'],
    fullText: 'Кеннеди построил сообщение как психологический ультиматум: демонстрация решимости при сохранении возможности деэскалации через переговоры.',
    significance: 'Речь задала рамку кризиса: жёсткая публичная линия + окно для частных переговоров.',
  },
  {
    id: 'khrushchev_soft_letter',
    title: 'Первое письмо Хрущёва',
    date: '26 октября 1962',
    classification: 'СРОЧНО · СЕКРЕТНО',
    type: 'Личное послание',
    color: '#C0392B',
    excerpt: 'Если будет дана гарантия, что [ЗАСЕКРЕЧЕНО], то необходимость в этих средствах отпадёт.',
    redacted: ['Куба не станет объектом вторжения'],
    fullText: 'Тон письма был эмоциональным и менее формальным. Оно дало Вашингтону возможность ответить на мягкий вариант сделки.',
    significance: 'Критический психологический поворот: Москва показала готовность к компромиссу без публичной капитуляции.',
  },
  {
    id: 'khrushchev_hard_letter',
    title: 'Второе письмо Хрущёва',
    date: '27 октября 1962',
    classification: 'СОВЕРШЕННО СЕКРЕТНО',
    type: 'Жёсткий торг',
    color: '#E67E22',
    excerpt: 'Вы требуете убрать ракеты с Кубы, но сами держите [ЗАСЕКРЕЧЕНО]. Это вопрос [ЗАСЕКРЕЧЕНО].',
    redacted: ['американские «Юпитеры» в Турции', 'равновесия и взаимного уважения'],
    fullText: 'Второе письмо резко подняло ставки. Кеннеди ответил на более мягкое послание публично, а сложный пункт по Турции перевёл в закрытый канал.',
    significance: 'Ключевой момент психологической борьбы: как ответить, не выглядя слабым и не сорвав переговоры.',
  },
  {
    id: 'backchannel_note',
    title: 'Закрытая нота Добрынин—Р. Кеннеди',
    date: '27 октября 1962',
    classification: 'ГЛУБОКО СЕКРЕТНО',
    type: 'Тайный канал',
    color: '#6B6760',
    excerpt: 'Вашингтон сообщил через конфиденциальный канал: вопрос Турции может быть решён [ЗАСЕКРЕЧЕНО], если Москва [ЗАСЕКРЕЧЕНО].',
    redacted: ['без публичной привязки к Кубе', 'оперативно демонтирует ракеты'],
    fullText: 'Именно в закрытом диалоге была найдена формула, позволяющая обеим сторонам заявить о принципиальности и одновременно остановить эскалацию.',
    significance: 'Победа не силы, а формулировок: частный компромисс спас публичную репутацию обоих лидеров.',
  },
]

export default function DocumentsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeDoc, setActiveDoc] = useState<string | null>(null)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.doc-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.doc-grid', start: 'top 80%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const toggleReveal = (docId: string) => {
    setRevealed(prev => ({ ...prev, [docId]: !prev[docId] }))
  }

  return (
    <section
      id="documents"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: '#FDFAF4' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">V</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Архив <em className="text-red-soviet">психологической войны</em>
          </h2>
          <p className="text-sans text-warmgray-600 max-w-xl mx-auto">
            Речь, письма и закрытые ноты: документы, где лидеры давили друг на друга формулировками.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-light/10 border border-amber-light/30 rounded-sm">
            <span className="text-amber-alert text-sm">ℹ</span>
            <span className="text-sans text-xs text-warmgray-600">Нажмите на <span className="redacted px-1 py-0.5">ЗАСЕКРЕЧЕНО</span>, чтобы увидеть скрытые уступки</span>
          </div>
        </div>

        <div className="doc-grid grid md:grid-cols-2 gap-6">
          {documents.map((doc) => {
            const isActive = activeDoc === doc.id
            const isRevealed = revealed[doc.id]

            return (
              <div
                key={doc.id}
                className="doc-card bg-white rounded-sm border border-cream-200 shadow-paper overflow-hidden"
              >
                {/* Document header - like a real classified document */}
                <div
                  className="px-6 py-4 border-b border-cream-200"
                  style={{ background: `${doc.color}08` }}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div
                        className="text-mono text-[9px] tracking-[0.2em] font-medium mb-1"
                        style={{ color: doc.color }}
                      >
                        {doc.classification}
                      </div>
                      <div className="text-mono text-[9px] text-warmgray-400">{doc.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-mono text-[9px] text-warmgray-400">{doc.date}</div>
                      <div
                        className="w-8 h-8 rounded-sm mt-1 flex items-center justify-center text-white text-xs font-bold ml-auto"
                        style={{ background: doc.color }}
                      >
                        {doc.id.slice(0, 2).toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <h3 className="heading-serif text-lg text-warmgray-900">{doc.title}</h3>
                </div>

                {/* Document body */}
                <div className="p-6">
                  {/* Horizontal rule decoration */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-warmgray-200" />
                    <span className="text-mono text-[9px] text-warmgray-400">ВЫДЕРЖКА</span>
                    <div className="h-px flex-1 bg-warmgray-200" />
                  </div>

                  {/* Redactable text */}
                  <p className="text-body text-sm text-warmgray-700 leading-relaxed mb-4 font-mono">
                    {doc.excerpt.split('[ЗАСЕКРЕЧЕНО]').map((part, pi, arr) => (
                      <span key={pi}>
                        {part}
                        {pi < arr.length - 1 && (
                          <span
                            className={`redacted mx-1 px-2 py-0.5 cursor-pointer text-xs ${isRevealed ? 'revealed' : ''}`}
                            onClick={() => toggleReveal(doc.id)}
                            title="Нажмите для раскрытия"
                          >
                            {isRevealed ? (doc.redacted[pi] || '???') : 'ЗАСЕКРЕЧЕНО'}
                          </span>
                        )}
                      </span>
                    ))}
                  </p>

                  {/* Significance */}
                  <div className="bg-cream-100 rounded-sm p-3 mb-4">
                    <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-1">ИСТОРИЧЕСКОЕ ЗНАЧЕНИЕ</div>
                    <p className="text-sans text-xs text-warmgray-600 leading-relaxed">{doc.significance}</p>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      className="flex-1 py-2 text-mono text-[9px] tracking-widest border border-cream-200 rounded-sm text-warmgray-500 hover:border-warmgray-300 hover:text-warmgray-700 transition-colors"
                      onClick={() => toggleReveal(doc.id)}
                    >
                      {isRevealed ? '🔒 ЗАСЕКРЕТИТЬ' : '🔓 РАСКРЫТЬ'}
                    </button>
                    <button
                      className="flex-1 py-2 text-mono text-[9px] tracking-widest border rounded-sm transition-colors"
                      style={{
                        borderColor: isActive ? doc.color : undefined,
                        color: isActive ? doc.color : undefined,
                      }}
                      onClick={() => setActiveDoc(isActive ? null : doc.id)}
                    >
                      {isActive ? 'СВЕРНУТЬ' : 'ПОЛНЫЙ ТЕКСТ'}
                    </button>
                  </div>

                  {/* Full text */}
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={{ maxHeight: isActive ? '300px' : '0' }}
                  >
                    <div className="mt-4 pt-4 border-t border-cream-200">
                      <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-2">
                        РАСШИФРОВКА (НЕ ОФИЦИАЛЬНАЯ)
                      </div>
                      <p className="text-body text-sm text-warmgray-700 leading-relaxed italic">
                        {doc.fullText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom stamp */}
                <div className="px-6 pb-4 flex justify-end">
                  <span
                    className="stamp text-[9px]"
                    style={{ color: doc.color, borderColor: doc.color }}
                  >
                    {doc.classification.split(' · ')[0]}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
