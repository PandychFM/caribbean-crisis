'use client'

export default function Footer() {
  return (
    <footer
      className="py-16 px-6 border-t border-cream-200"
      style={{ background: '#FDFAF4' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg viewBox="0 0 32 32" className="w-7 h-7">
                <circle cx="16" cy="16" r="14" fill="none" stroke="#C0392B" strokeWidth="2" />
                <circle cx="16" cy="16" r="3" fill="#C0392B" />
                <line x1="16" y1="2" x2="16" y2="10" stroke="#C0392B" strokeWidth="1.5" />
                <line x1="16" y1="22" x2="16" y2="30" stroke="#C0392B" strokeWidth="1.5" />
                <line x1="2" y1="16" x2="10" y2="16" stroke="#C0392B" strokeWidth="1.5" />
                <line x1="22" y1="16" x2="30" y2="16" stroke="#C0392B" strokeWidth="1.5" />
              </svg>
              <div>
                <div className="font-display text-sm font-bold text-warmgray-900">ДУЭЛЬ НЕРВОВ</div>
                <div className="text-mono text-[9px] text-warmgray-400 tracking-widest">КЕННЕДИ · ХРУЩЁВ · 1962</div>
              </div>
            </div>
            <p className="text-sans text-sm text-warmgray-500 leading-relaxed">
              Интерактивный проект о психологической войне двух лидеров в дни Карибского кризиса.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-4 uppercase">Разделы</div>
            <ul className="space-y-2">
              {[
                ['Психофронт', '#context'],
                ['Лента сигналов', '#timeline'],
                ['Карта давления', '#map'],
                ['Два лидера', '#figures'],
                ['Архив переписки', '#documents'],
                ['Уроки дуэли', '#legacy'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sans text-sm text-warmgray-500 hover:text-red-soviet transition-colors animated-underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sources */}
          <div>
            <div className="text-mono text-[9px] tracking-widest text-warmgray-400 mb-4 uppercase">Источники</div>
            <ul className="space-y-2">
              {[
                'Переписка Кеннеди—Хрущёва (октябрь 1962)',
                'Архив национальной безопасности США',
                'РГАНИ — Российский государственный архив',
                'John F. Kennedy Presidential Library',
                'Robert Kennedy «Thirteen Days»',
              ].map((source, i) => (
                <li key={i} className="text-sans text-xs text-warmgray-400 flex items-start gap-2">
                  <span className="text-red-soviet mt-0.5">·</span>
                  {source}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-cream-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-mono text-[9px] text-warmgray-400 tracking-widest">
            © 2026 · ОБРАЗОВАТЕЛЬНЫЙ ПРОЕКТ · ПСИХОЛОГИЧЕСКАЯ ИСТОРИЯ КРИЗИСА
          </p>
          <div className="flex items-center gap-3">
            <span className="stamp text-warmgray-400 border-warmgray-300 text-[8px]">
              DOSSIER
            </span>
            <span className="stamp text-red-soviet border-red-soviet text-[8px]">
              1962 · 13 ДНЕЙ
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
