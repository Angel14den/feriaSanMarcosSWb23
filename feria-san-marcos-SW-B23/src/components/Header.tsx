import { Code2, Palette } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ink-900/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-14 sm:h-16 flex items-center justify-between gap-2">
        <a
          href="#top"
          className="font-display font-semibold text-fog-100 tracking-tight text-base sm:text-lg shrink-0"
        >
          Feria<span className="text-cyan-400">.SW</span>
        </a>

        <nav className="flex items-center gap-1 sm:gap-8 text-sm text-fog-300">
          <a
            href="#destacados"
            aria-label="Desarrollo"
            className="flex items-center gap-2 px-2.5 py-1.5 sm:px-0 sm:py-0 rounded-lg hover:text-cyan-300 hover:bg-white/5 sm:hover:bg-transparent transition-colors"
          >
            <Code2 size={16} strokeWidth={2.25} className="sm:hidden" />
            <span className="hidden sm:inline">Desarrollo</span>
          </a>
          <a
            href="#ux"
            aria-label="Experiencia de Usuario"
            className="flex items-center gap-2 px-2.5 py-1.5 sm:px-0 sm:py-0 rounded-lg hover:text-amber-300 hover:bg-white/5 sm:hover:bg-transparent transition-colors"
          >
            <Palette size={16} strokeWidth={2.25} className="sm:hidden" />
            <span className="hidden sm:inline">Experiencia de Usuario</span>
          </a>
        </nav>

        <span className="hidden xs:inline-flex stamp text-[10px] sm:text-[11px] text-fog-300/70 border border-white/10 rounded-full px-2.5 sm:px-3 py-1 shrink-0">
          10 PROYECTOS
        </span>
      </div>
    </header>
  )
}
