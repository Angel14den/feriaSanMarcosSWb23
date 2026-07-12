export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ink-900/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-fog-100 tracking-tight text-lg">
          Feria<span className="text-cyan-400">.SW</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-fog-300">
          <a href="#destacados" className="hover:text-cyan-300 transition-colors">
            Desarrollo
          </a>
          <a href="#ux" className="hover:text-amber-300 transition-colors">
            Experiencia de Usuario
          </a>
        </nav>
        <span className="stamp text-[11px] text-fog-300/70 border border-white/10 rounded-full px-3 py-1">
          10 PROYECTOS
        </span>
      </div>
    </header>
  )
}
