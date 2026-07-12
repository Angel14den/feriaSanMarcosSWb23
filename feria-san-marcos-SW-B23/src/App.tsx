import { Code2, Palette } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import ProjectSection from './components/ProjectSection'
import { devProjects, uxProjects } from './data/projects'

function App() {
  return (
    <div id="top" className="bg-ink-900 bg-grid text-fog-100 font-body antialiased min-h-screen">
      <Header />

      <ProjectSection
        id="destacados"
        eyebrow="SECCIÓN 01"
        eyebrowIcon={<Code2 size={14} strokeWidth={2.25} />}
        accent="cyan"
        title="Proyectos Destacados de Desarrollo"
        description="Soluciones de software integrales: desde inteligencia artificial y gestión de datos hasta plataformas comunitarias y sistemas administrativos completos."
        projects={devProjects}
      />

      <ProjectSection
        id="ux"
        className="border-t border-white/5 bg-ink-950/60 md:py-28"
        eyebrow="SECCIÓN 02"
        eyebrowIcon={<Palette size={14} strokeWidth={2.25} />}
        accent="amber"
        title={
          <>
            Proyectos de Experiencia de Usuario
            <span className="block text-fog-300 text-lg font-body font-normal mt-2">
              Curso de UX
            </span>
          </>
        }
        description="Proyectos con enfoque integral en diseño centrado en el usuario, aplicados al caso de reserva de clases en gimnasios: investigación, flujos, interfaces y validación con usuarios reales."
        projects={uxProjects}
      />

      <Footer />
    </div>
  )
}

export default App
