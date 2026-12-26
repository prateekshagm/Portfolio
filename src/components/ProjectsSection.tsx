import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.07] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-lg min-w-0">
            <p className="text-sm font-medium text-[#8B92AB]">03. Selected Projects</p>
            <h2
              id="projects-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#F4F4F8] [text-wrap:balance]"
            >
              Applied work spanning deep learning, web apps, and IoT.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-white/[0.08] bg-[#0F101A] p-1 lg:self-end lg:flex-nowrap lg:shrink-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:text-sm ${
                    isActive
                      ? 'gradient-surface text-white'
                      : 'text-[#A6ACC4] hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
          data-testid="projects-grid"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0F101A] transition-all duration-300 hover:border-indigo-400/35"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0B12] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400"
              >
                <SafeImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackIcon={<Layers className="h-9 w-9" />}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F101A]/70 via-transparent to-transparent"
                />
              </button>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Quiet unboxed metadata row */}
                <div className="flex items-center gap-2 text-xs text-[#9AA1BA]">
                  <span className="font-mono tabular-nums text-indigo-300/90">
                    {project.index}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{project.subtitle}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-[#F4F4F8] sm:text-2xl">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left transition-colors duration-200 hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B0B5CA] sm:text-[15px]">
                  {project.summary}
                </p>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <p className="truncate text-xs text-[#8B92AB]">
                    {project.technologies.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    View Details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
