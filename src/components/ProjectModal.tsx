import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04040A]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0E0F18] shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#A6ACC4]">
            <span className="font-mono tabular-nums text-indigo-300">
              {project.index}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{project.roleLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{project.categoryLabel}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-[#D0D4E4] transition-colors hover:border-white/[0.25] hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto">
          <div className="relative h-56 w-full overflow-hidden bg-[#090A12] sm:h-72">
            <SafeImage
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              fallbackIcon={<Layers className="h-10 w-10" />}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F18]/65 via-transparent to-transparent"
            />
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F8] sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#C4C9DB]">
                {project.detailDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="font-display text-sm font-medium text-[#8B92AB]">
                  Key Highlights
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#D0D4E4]">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-blue-400"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 md:col-span-5">
                <div>
                  <h3 className="font-display text-sm font-medium text-[#8B92AB]">
                    Technologies & Focus
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F4F8]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <h3 className="font-display text-sm font-medium text-[#8B92AB]">
                    Takeaway
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B0B5CA]">
                    {project.outcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0B0C14] px-6 py-4">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-[#B0B5CA] transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous Project
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-[#B0B5CA] transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Next Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
