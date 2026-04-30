'use client'
import dynamic from 'next/dynamic'
import CustomCursor from '@/components/CustomCursor'
import ScrollProgress from '@/components/ScrollProgress'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import ContextSection from '@/components/ContextSection'
import TimelineSection from '@/components/TimelineSection'
import FiguresSection from '@/components/FiguresSection'
import DocumentsSection from '@/components/DocumentsSection'
import LegacySection from '@/components/LegacySection'
import Footer from '@/components/Footer'
import TensionMeter from '@/components/TensionMeter'
import DoomsdayClock from '@/components/DoomsdayClock'

// Leaflet map must be imported dynamically (no SSR)
const MapSection = dynamic(() => import('@/components/MapSection'), {
  ssr: false,
  loading: () => (
    <div className="py-28 px-6" style={{ background: 'linear-gradient(180deg, #FDFAF4 0%, #FAF3E0 100%)' }}>
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-mono text-xs text-warmgray-400 tracking-widest">Загрузка карты сигналов…</div>
      </div>
    </div>
  ),
})

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navigation />

      <main>
        <HeroSection />
        <ContextSection />

        {/* Interlude: tension meter + doomsday clock */}
        <section className="py-20 px-6" style={{ background: '#FAF3E0' }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="divider-ornament mb-6 max-w-xs mx-auto">
                <span className="text-mono text-[10px] tracking-widest text-red-soviet">●</span>
              </div>
              <h2 className="heading-display text-3xl md:text-5xl text-warmgray-900 mb-4">
                Градус психологического давления
              </h2>
              <p className="text-sans text-warmgray-600 max-w-lg mx-auto">
                Как менялись уровень страха, сигналы лидеров и дистанция до точки невозврата.
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3">
                <TensionMeter />
              </div>
              <div className="lg:col-span-2">
                <DoomsdayClock />
              </div>
            </div>
          </div>
        </section>

        <TimelineSection />
        <MapSection />
        <FiguresSection />
        <DocumentsSection />
        <LegacySection />
      </main>

      <Footer />
    </>
  )
}
