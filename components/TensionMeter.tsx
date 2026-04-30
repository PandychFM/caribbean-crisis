'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const tensionData = [
  { day: 'Окт 14', level: 20, event: 'U-2: угроза выявлена' },
  { day: 'Окт 16', level: 45, event: 'ExComm: старт закрытой игры' },
  { day: 'Окт 18', level: 55, event: 'Молчание Кеннеди на встрече' },
  { day: 'Окт 22', level: 80, event: 'Телевизионный ультиматум' },
  { day: 'Окт 23', level: 85, event: 'Карантин как сигнал силы' },
  { day: 'Окт 24', level: 95, event: 'Корабли тормозят ход' },
  { day: 'Окт 25', level: 88, event: 'Словесная дуэль в ООН' },
  { day: 'Окт 26', level: 92, event: 'Мягкое письмо Хрущёва' },
  { day: 'Окт 27', level: 99, event: 'Жёсткое письмо и пик' },
  { day: 'Окт 28', level: 30, event: 'Компромисс без капитуляции' },
]

export default function TensionMeter() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [activePoint, setActivePoint] = useState<number | null>(null)
  const [animatedLevels, setAnimatedLevels] = useState<number[]>(tensionData.map(() => 0))

  useEffect(() => {
    const timers = tensionData.map((d, i) =>
      setTimeout(() => {
        setAnimatedLevels(prev => {
          const next = [...prev]
          next[i] = d.level
          return next
        })
      }, i * 120)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  const width = 700
  const height = 220
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  const getX = (i: number) => padding.left + (i / (tensionData.length - 1)) * chartW
  const getY = (level: number) => padding.top + chartH - (level / 100) * chartH

  const pathData = tensionData.map((d, i) =>
    `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(animatedLevels[i])}`
  ).join(' ')

  const areaData = `${pathData} L ${getX(tensionData.length - 1)} ${padding.top + chartH} L ${getX(0)} ${padding.top + chartH} Z`

  const getTensionColor = (level: number) => {
    if (level >= 90) return '#8B1A10'
    if (level >= 70) return '#C0392B'
    if (level >= 50) return '#E67E22'
    return '#27AE60'
  }

  const getTensionLabel = (level: number) => {
    if (level >= 95) return 'КРИТИЧЕСКИЙ'
    if (level >= 80) return 'ОПАСНЫЙ'
    if (level >= 60) return 'ВЫСОКИЙ'
    if (level >= 40) return 'УМЕРЕННЫЙ'
    return 'НИЗКИЙ'
  }

  return (
    <div className="bg-white rounded-sm border border-cream-200 shadow-paper p-6 my-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-1">ИНДИКАТОР ПСИХОЛОГИЧЕСКОГО ДАВЛЕНИЯ</div>
          <h3 className="heading-serif text-lg text-warmgray-900">Температура сигналов по дням</h3>
        </div>
        {activePoint !== null && (
          <div className="text-right">
            <div
              className="text-mono text-xs font-bold"
              style={{ color: getTensionColor(tensionData[activePoint].level) }}
            >
              {getTensionLabel(tensionData[activePoint].level)}
            </div>
            <div className="text-sans text-xs text-warmgray-500">{tensionData[activePoint].event}</div>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full"
          style={{ minWidth: '320px' }}
        >
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C0392B" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#C0392B" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#27AE60" />
              <stop offset="70%" stopColor="#C0392B" />
              <stop offset="90%" stopColor="#8B1A10" />
              <stop offset="100%" stopColor="#27AE60" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[25, 50, 75, 100].map(level => (
            <g key={level}>
              <line
                x1={padding.left} y1={getY(level)}
                x2={padding.left + chartW} y2={getY(level)}
                stroke="#E0DDD8" strokeWidth="1" strokeDasharray="4 4"
              />
              <text
                x={padding.left - 6} y={getY(level) + 4}
                textAnchor="end"
                fontSize="9"
                fill="#9C9790"
                fontFamily="IBM Plex Mono"
              >
                {level}
              </text>
            </g>
          ))}

          {/* Danger zone */}
          <rect
            x={padding.left} y={getY(90)}
            width={chartW} height={getY(0) - getY(90)}
            fill="rgba(192,57,43,0.04)"
          />
          <text
            x={padding.left + chartW - 4}
            y={getY(95)}
            textAnchor="end"
            fontSize="8"
            fill="rgba(192,57,43,0.4)"
            fontFamily="IBM Plex Mono"
          >
            ЗОНА ОПАСНОСТИ
          </text>

          {/* Area fill */}
          <path d={areaData} fill="url(#areaGrad)" />

          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Points */}
          {tensionData.map((d, i) => (
            <g
              key={i}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setActivePoint(i)}
              onMouseLeave={() => setActivePoint(null)}
            >
              <circle
                cx={getX(i)} cy={getY(animatedLevels[i])}
                r={activePoint === i ? 7 : 5}
                fill={getTensionColor(d.level)}
                stroke="white"
                strokeWidth="2"
                style={{ transition: 'r 0.2s ease' }}
              />
              {/* Day label */}
              <text
                x={getX(i)} y={height - 8}
                textAnchor="middle"
                fontSize="8"
                fill={activePoint === i ? '#1E1C18' : '#9C9790'}
                fontFamily="IBM Plex Mono"
              >
                {d.day.split(' ')[1]}
              </text>

              {/* Tooltip */}
              {activePoint === i && (
                <g>
                  <rect
                    x={Math.min(getX(i) - 50, width - padding.right - 100)}
                    y={getY(animatedLevels[i]) - 36}
                    width="100"
                    height="28"
                    rx="3"
                    fill="#1E1C18"
                  />
                  <text
                    x={Math.min(getX(i), width - padding.right - 50) + 0}
                    y={getY(animatedLevels[i]) - 22}
                    textAnchor="middle"
                    fontSize="9"
                    fill="white"
                    fontFamily="DM Sans"
                  >
                    {d.event}
                  </text>
                  <text
                    x={Math.min(getX(i), width - padding.right - 50) + 0}
                    y={getY(animatedLevels[i]) - 11}
                    textAnchor="middle"
                    fontSize="8"
                    fill={getTensionColor(d.level)}
                    fontFamily="IBM Plex Mono"
                  >
                    {d.level}%
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* X-axis */}
          <text
            x={padding.left} y={height - 2}
            fontSize="8"
            fill="#9C9790"
            fontFamily="IBM Plex Mono"
          >
            14
          </text>
          <text
            x={padding.left + chartW}
            y={height - 2}
            textAnchor="end"
            fontSize="8"
            fill="#9C9790"
            fontFamily="IBM Plex Mono"
          >
            28 октября
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-cream-200">
        {[
          { color: '#27AE60', label: 'Фоновое давление (0–40)' },
          { color: '#E67E22', label: 'Тревожный торг (40–70)' },
          { color: '#C0392B', label: 'Жёсткий сигнал (70–90)' },
          { color: '#8B1A10', label: 'Срыв управления (90+)' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
            <span className="text-mono text-[9px] text-warmgray-500">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
