import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const tagClasses =
    project.accent === 'cyan'
      ? 'text-cyan-300 border-cyan-400/30 bg-cyan-400/5'
      : 'text-amber-300 border-amber-400/30 bg-amber-400/5'

  return (
    <article
      data-carousel-card
      className="card h-full rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="banner-wrap h-32 sm:h-36 md:h-40">
        <img
          src={project.banner}
          alt={`Banner ${project.name}`}
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/10 to-transparent" />
      </div>
      <div className="p-4 sm:p-5 md:p-6 flex flex-col gap-3 sm:gap-4 flex-1">
        <div className="flex items-center gap-3 -mt-12 sm:-mt-14 relative z-10">
          <div className="logo-chip w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={project.logo}
              alt={`Logo ${project.name}`}
              className="w-full h-full object-contain p-1.5"
              draggable={false}
            />
          </div>
          <h3 className="font-display font-semibold text-lg sm:text-xl mt-12 sm:mt-14">
            {project.name}
          </h3>
        </div>
        <p className="text-fog-300 text-sm leading-relaxed flex-1">{project.description}</p>
        <div>
          <span className={`stamp text-[11px] border rounded-full px-3 py-1 ${tagClasses}`}>
            {project.tag}
          </span>
        </div>
      </div>
    </article>
  )
}
