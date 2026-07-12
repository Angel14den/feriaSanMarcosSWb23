import type { ReactNode } from 'react'
import type { Project } from '../data/projects'
import Carousel from './Carousel'
import ProjectCard from './ProjectCard'

interface ProjectSectionProps {
  id: string
  eyebrow: string
  eyebrowIcon: ReactNode
  accent: 'cyan' | 'amber'
  title: ReactNode
  description: string
  projects: Project[]
  className?: string
}

export default function ProjectSection({
  id,
  eyebrow,
  eyebrowIcon,
  accent,
  title,
  description,
  projects,
  className = '',
}: ProjectSectionProps) {
  const eyebrowColor = accent === 'cyan' ? 'text-cyan-300' : 'text-amber-300'

  return (
    <section id={id} className={`relative py-10 sm:py-16 md:py-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <span className={`stamp text-xs inline-flex items-center gap-2 ${eyebrowColor}`}>
              {eyebrowIcon}
              {eyebrow}
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl mt-2 tracking-tight">
              {title}
            </h2>
          </div>
          <p className="text-fog-300 text-sm max-w-md">{description}</p>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-10 xl:px-16">
        <Carousel
          items={projects}
          getKey={(project) => project.slug}
          accent={accent}
          renderItem={(project) => <ProjectCard project={project} />}
        />
      </div>
    </section>
  )
}
