'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const mapLocations = [
  {
    id: 'cuba',
    lat: 22.0,
    lng: -79.5,
    color: '#27AE60',
    label: 'Куба',
    type: 'key',
    description: 'Куба стала рычагом психологического давления: именно через неё Хрущёв менял баланс страха в переговорах с Вашингтоном.',
    details: ['Плацдарм операции «Анадырь»', 'Р-12 и Р-14 как аргумент торга', 'Сигнал уязвимости США у собственных границ', 'Центр всей переговорной динамики'],
  },
  {
    id: 'washington',
    lat: 38.9,
    lng: -77.0,
    color: '#1A3A5C',
    label: 'Вашингтон',
    type: 'usa',
    description: 'В Белом доме формировалась публичная жёсткость Кеннеди и закрытая стратегия выхода без потери лица.',
    details: ['ExComm как центр анализа рисков', 'Сдерживание «ястребов» внутри системы', 'Подготовка телевизионных сигналов', 'Запуск тайного канала с Москвой'],
  },
  {
    id: 'moscow',
    lat: 55.75,
    lng: 37.62,
    color: '#C0392B',
    label: 'Москва',
    type: 'ussr',
    description: 'Кремль чередовал демонстрацию жёсткости и готовность к компромиссу, чтобы не допустить образа поражения СССР.',
    details: ['Решения Хрущёва и Президиума', 'Два письма с разным тоном', 'Контроль реакции военных', 'Поиск формулы «уступить, не капитулировать»'],
  },
  {
    id: 'turkey',
    lat: 39.9,
    lng: 32.8,
    color: '#E67E22',
    label: 'Турция',
    type: 'usa',
    description: 'Турецкие «Юпитеры» стали скрытым козырем Москвы и главным предметом закрытого психологического торга.',
    details: ['Символ уязвимости СССР у границ', 'Публично не связывались с Кубой', 'Закрытая уступка США', 'Ключ к финальному компромиссу'],
  },
  {
    id: 'quarantine',
    lat: 24.5,
    lng: -67.0,
    color: '#6B6760',
    label: 'Линия карантина',
    type: 'both',
    description: 'Морская линия была психологическим барьером: пересечение означало бы прямую проверку воли лидеров в реальном времени.',
    details: ['Точка «кто уступит первым»', 'Сигнал решимости без первого выстрела', 'Остановка советских судов 24 октября', 'Пик взаимного наблюдения'],
  },
]

export default function MapSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const [activeLocation, setActiveLocation] = useState<string | null>('cuba')
  const [mapReady, setMapReady] = useState(false)
  const leafletMapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  useEffect(() => {
    // Dynamic import of Leaflet
    const initMap = async () => {
      if (typeof window === 'undefined') return

      const L = (await import('leaflet')).default

      // Load Leaflet CSS from CDN to avoid TypeScript module resolution issues
      if (typeof document !== 'undefined') {
        const cssLink = document.createElement('link')
        cssLink.rel = 'stylesheet'
        cssLink.href = 'https://unpkg.com/leaflet/dist/leaflet.css'
        document.head.appendChild(cssLink)
      }

      if (!mapRef.current || leafletMapRef.current) return

      const map = L.map(mapRef.current, {
        center: [25, -40],
        zoom: 3,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
      })

      leafletMapRef.current = map

      // Vintage tile style
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/light_nochrome/{z}/{x}/{y}{r}.png',
        { subdomains: 'abcd', maxZoom: 10 }
      ).addTo(map)

      // Add zoom control in custom position
      L.control.zoom({ position: 'bottomright' }).addTo(map)

      // Draw blockade circle around Cuba
      L.circle([22.0, -79.5], {
        color: '#C0392B',
        fillColor: '#C0392B',
        fillOpacity: 0.05,
        weight: 1.5,
        dashArray: '6, 4',
        radius: 800000,
      }).addTo(map)

      // Missile range circles
      L.circle([22.0, -79.5], {
        color: '#C0392B',
        fillColor: 'transparent',
        weight: 1,
        dashArray: '4, 6',
        radius: 2000000, // 2000 km - R-12
        opacity: 0.3,
      }).addTo(map).bindPopup('<div class="text-mono text-xs">Р-12: радиус 2 000 км</div>')

      L.circle([22.0, -79.5], {
        color: '#8B1A10',
        fillColor: 'transparent',
        weight: 1,
        dashArray: '2, 8',
        radius: 4500000, // 4500 km - R-14
        opacity: 0.2,
      }).addTo(map)

      // Add markers
      mapLocations.forEach(loc => {
        const size = loc.type === 'key' ? 20 : 14
        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              width:${size}px;height:${size}px;
              background:${loc.color};
              border:2px solid white;
              border-radius:50%;
              box-shadow:0 2px 8px rgba(0,0,0,0.25);
              cursor:pointer;
              transition:transform 0.2s;
            " class="map-marker" data-id="${loc.id}"></div>
          `,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        })

        const marker = L.marker([loc.lat, loc.lng], { icon })
          .addTo(map)
          .bindTooltip(loc.label, {
            permanent: false,
            direction: 'top',
            className: 'custom-tooltip'
          })
          .on('click', () => setActiveLocation(loc.id))

        markersRef.current.push(marker)
      })

      // Add connecting line Cuba <-> USSR
      L.polyline(
        [[22.0, -79.5], [55.75, 37.62]],
        { color: '#C0392B', weight: 1.5, dashArray: '6 4', opacity: 0.4 }
      ).addTo(map)

      // Add connecting line Cuba <-> USA
      L.polyline(
        [[22.0, -79.5], [38.9, -77.0]],
        { color: '#1A3A5C', weight: 1.5, dashArray: '4 6', opacity: 0.4 }
      ).addTo(map)

      setMapReady(true)
    }

    initMap()

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove()
        leafletMapRef.current = null
      }
    }
  }, [])

  const activeData = mapLocations.find(l => l.id === activeLocation)

  return (
    <section
      id="map"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FDFAF4 0%, #FAF3E0 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="divider-ornament mb-6 max-w-xs mx-auto">
            <span className="text-mono text-[10px] tracking-widest text-red-soviet">III</span>
          </div>
          <h2 className="heading-display text-4xl md:text-6xl text-warmgray-900 mb-6">
            Карта <em className="text-red-soviet">давления</em>
          </h2>
          <p className="text-sans text-warmgray-600 max-w-xl mx-auto">
            География кризиса как язык сигналов между Кеннеди и Хрущёвым.
          </p>
        </div>

        {/* Map + Info layout */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Map */}
          <div className="lg:col-span-2">
            <div
              className="rounded-sm overflow-hidden shadow-card-hover border border-cream-200 relative"
              style={{ height: '500px' }}
            >
              <div ref={mapRef} style={{ width: '100%', height: '100%' }} />

              {/* Map overlay legend */}
              <div className="absolute bottom-4 left-4 bg-cream-50/95 backdrop-blur-sm p-3 rounded-sm shadow-paper border border-cream-200 z-[1000]">
                <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-2">ЛЕГЕНДА</div>
                <div className="space-y-1.5">
                  {[
                    { color: '#1A3A5C', label: 'Сигналы Вашингтона' },
                    { color: '#C0392B', label: 'Сигналы Москвы' },
                    { color: '#E67E22', label: 'Скрытый торг' },
                    { color: '#6B6760', label: 'Точка проверки воли' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                      <span className="text-sans text-xs text-warmgray-600">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="space-y-4">
            {/* Location selector */}
            <div className="bg-white rounded-sm border border-cream-200 shadow-paper overflow-hidden">
              <div className="p-4 border-b border-cream-200">
                <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-1">КЛЮЧЕВЫЕ ТОЧКИ</div>
              </div>
              <div>
                {mapLocations.map(loc => (
                  <button
                    key={loc.id}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors border-b border-cream-100 last:border-0 ${
                      activeLocation === loc.id ? 'bg-cream-100' : 'hover:bg-cream-50'
                    }`}
                    onClick={() => {
                      setActiveLocation(loc.id)
                      if (leafletMapRef.current) {
                        leafletMapRef.current.setView([loc.lat, loc.lng], 5, { animate: true })
                      }
                    }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: loc.color }} />
                    <span className="text-sans text-sm text-warmgray-700">{loc.label}</span>
                    {activeLocation === loc.id && (
                      <svg className="w-3 h-3 ml-auto text-red-soviet" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Active location details */}
            {activeData && (
              <div
                className="bg-white rounded-sm border border-cream-200 shadow-paper p-5 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: activeData.color }} />
                  <h3 className="heading-serif text-lg text-warmgray-900">{activeData.label}</h3>
                </div>
                <p className="text-sans text-sm text-warmgray-600 leading-relaxed mb-4">
                  {activeData.description}
                </p>
                <div className="space-y-1.5">
                  {activeData.details.map((d, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div
                        className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                        style={{ background: activeData.color }}
                      />
                      <span className="text-sans text-xs text-warmgray-600">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Missile range note */}
        <div className="mt-8 p-4 bg-cream-100 border-l-4 border-red-soviet rounded-sm">
          <div className="flex items-start gap-3">
            <span className="text-red-soviet text-lg">⚠</span>
            <div>
              <p className="text-sans text-sm text-warmgray-700 font-medium mb-1">Зоны поражения</p>
              <p className="text-sans text-xs text-warmgray-600">
                Пунктирные окружности показывают не только военную дальность Р-12 и Р-14, но и психологическую дальность сигнала:
                сколько времени у лидеров оставалось на решение и кто мог вынудить другого отступить первым.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
