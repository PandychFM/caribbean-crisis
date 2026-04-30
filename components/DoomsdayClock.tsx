'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function DoomsdayClock() {
  const clockRef = useRef<SVGSVGElement>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  // Crisis minutes to midnight
  const crisisPhases = [
    { minutes: 7, label: 'Перед вскрытием ракет', date: 'Начало октября 1962', color: '#27AE60' },
    { minutes: 4, label: 'После речи Кеннеди', date: '22 октября 1962', color: '#E67E22' },
    { minutes: 2, label: 'Психологический пик', date: '27 октября 1962', color: '#8B1A10' },
    { minutes: 5, label: 'После компромисса', date: 'Ноябрь 1962', color: '#1A3A5C' },
  ]
  const [phaseIndex, setPhaseIndex] = useState(0)

  const currentPhase = crisisPhases[phaseIndex]

  const minuteAngle = (currentPhase.minutes / 60) * 360 - 90
  const secondHandAngle = -90 // always at 12 for dramatic effect

  const toRad = (deg: number) => (deg * Math.PI) / 180
  const cx = 100, cy = 100, r = 80

  const minuteX = cx + 65 * Math.cos(toRad(minuteAngle))
  const minuteY = cy + 65 * Math.sin(toRad(minuteAngle))

  const handleNextPhase = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setPhaseIndex(p => (p + 1) % crisisPhases.length)
    setTimeout(() => setIsAnimating(false), 600)
  }

  return (
    <div className="bg-white rounded-sm border border-cream-200 shadow-paper p-6">
      <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-1">ИНДЕКС ТОЧКИ НЕВОЗВРАТА</div>
      <h3 className="heading-serif text-lg text-warmgray-900 mb-6">Минут до срыва контроля</h3>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        {/* Clock SVG */}
        <div className="flex-shrink-0">
          <svg
            ref={clockRef}
            viewBox="0 0 200 200"
            width="180"
            height="180"
            className="drop-shadow-md"
          >
            {/* Outer ring */}
            <circle cx={cx} cy={cy} r={r + 8} fill="#1E1C18" />
            <circle cx={cx} cy={cy} r={r} fill="#2A2824" />

            {/* Tick marks */}
            {Array.from({ length: 60 }).map((_, i) => {
              const angle = (i / 60) * 360 - 90
              const isHour = i % 5 === 0
              const innerR = isHour ? r - 14 : r - 9
              const outerR = r - 4
              const x1 = cx + innerR * Math.cos(toRad(angle))
              const y1 = cy + innerR * Math.sin(toRad(angle))
              const x2 = cx + outerR * Math.cos(toRad(angle))
              const y2 = cy + outerR * Math.sin(toRad(angle))
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke={isHour ? '#9C9790' : '#4A4845'}
                  strokeWidth={isHour ? 2 : 0.8}
                />
              )
            })}

            {/* Hour numbers */}
            {[12, 3, 6, 9].map((num, i) => {
              const angle = (i / 4) * 360 - 90
              const numR = r - 24
              const x = cx + numR * Math.cos(toRad(angle))
              const y = cy + numR * Math.sin(toRad(angle))
              return (
                <text key={num} x={x} y={y + 4} textAnchor="middle"
                  fontSize="11" fill="#9C9790" fontFamily="IBM Plex Mono"
                >
                  {num}
                </text>
              )
            })}

            {/* Danger zone arc (last 5 minutes) */}
            {(() => {
              const startAngle = (55 / 60) * 360 - 90
              const endAngle = (60 / 60) * 360 - 90
              const startX = cx + (r - 4) * Math.cos(toRad(startAngle))
              const startY = cy + (r - 4) * Math.sin(toRad(startAngle))
              const endX = cx + (r - 4) * Math.cos(toRad(endAngle))
              const endY = cy + (r - 4) * Math.sin(toRad(endAngle))
              const innerStartX = cx + (r - 14) * Math.cos(toRad(startAngle))
              const innerStartY = cy + (r - 14) * Math.sin(toRad(startAngle))
              const innerEndX = cx + (r - 14) * Math.cos(toRad(endAngle))
              const innerEndY = cy + (r - 14) * Math.sin(toRad(endAngle))
              return (
                <path
                  d={`M ${startX} ${startY} A ${r - 4} ${r - 4} 0 0 1 ${endX} ${endY} L ${innerEndX} ${innerEndY} A ${r - 14} ${r - 14} 0 0 0 ${innerStartX} ${innerStartY} Z`}
                  fill="rgba(192,57,43,0.35)"
                />
              )
            })()}

            {/* Minute hand */}
            <line
              x1={cx} y1={cy}
              x2={minuteX} y2={minuteY}
              stroke={currentPhase.color}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            />

            {/* Center dot */}
            <circle cx={cx} cy={cy} r="5" fill={currentPhase.color} />
            <circle cx={cx} cy={cy} r="2.5" fill="#1E1C18" />

            {/* Minutes display */}
            <text
              x={cx} y={cy + 28}
              textAnchor="middle"
              fontSize="13"
              fill={currentPhase.color}
              fontFamily="IBM Plex Mono"
              fontWeight="bold"
            >
              {currentPhase.minutes} мин
            </text>
          </svg>
        </div>

        {/* Info panel */}
        <div className="flex-1 space-y-3">
          <div
            className="p-3 rounded-sm"
            style={{ background: `${currentPhase.color}12`, border: `1px solid ${currentPhase.color}30` }}
          >
            <div
              className="text-mono text-[9px] tracking-widest mb-1"
              style={{ color: currentPhase.color }}
            >
              {currentPhase.date.toUpperCase()}
            </div>
            <div className="heading-serif text-base text-warmgray-900">{currentPhase.label}</div>
            <div
              className="font-display text-4xl font-bold mt-1"
              style={{ color: currentPhase.color }}
            >
              {currentPhase.minutes}:{String(0).padStart(2, '0')}
            </div>
            <div className="text-sans text-xs text-warmgray-500 mt-1">до психологической полуночи</div>
          </div>

          {/* Phase list */}
          <div className="space-y-1">
            {crisisPhases.map((phase, i) => (
              <button
                key={i}
                onClick={() => setPhaseIndex(i)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-sm text-left transition-all ${
                  phaseIndex === i ? 'bg-cream-100' : 'hover:bg-cream-50'
                }`}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: phase.color }}
                />
                <div className="flex-1">
                  <div className="text-sans text-xs text-warmgray-700">{phase.label}</div>
                  <div className="text-mono text-[9px] text-warmgray-400">{phase.date}</div>
                </div>
                <div
                  className="text-mono text-xs font-bold"
                  style={{ color: phase.color }}
                >
                  {phase.minutes}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
