import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { CINEMA_EASE, LineReveal, Reveal } from './MotionPrimitives';

type FilterOption = 'All' | ProjectCategory;

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filterTabs: FilterOption[] = useMemo(
    () => ['All', ...PROJECT_CATEGORIES],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative border-t border-ivory/[0.08] bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-brass sm:text-[11px]">
                Selected Work
              </p>
            </Reveal>

            <h2 className="font-serif text-[clamp(2.35rem,4.8vw,4.1rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory">
              <LineReveal>Frames curated</LineReveal>
              <LineReveal delay={0.08} className="italic text-ivory/90">
                for feeling.
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="max-w-sm lg:text-right">
            <p className="font-sans text-sm font-light leading-[1.7] text-muted">
              Nature films, automotive &amp; motorcycle edits, cinematic cuts, and creative
              studies — ready for your final release links.
            </p>
          </Reveal>
        </div>

        {/* Clean Typographic Category Filter */}
        <Reveal delay={0.16}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-ivory/[0.08]"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative pb-3.5 font-sans text-xs tracking-[0.04em] transition-colors duration-300 ${
                    isActive ? 'text-ivory' : 'text-muted hover:text-ivory/85'
                  }`}
                >
                  <span>{tab}</span>
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-underline"
                      transition={{ duration: 0.35, ease: CINEMA_EASE }}
                      className="absolute bottom-[-1px] left-0 right-0 h-px bg-ivory"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Unobstructed Screening-Room Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const spanWide =
                activeFilter === 'All' && project.featured === true && idx < 4;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: CINEMA_EASE,
                  }}
                  className={`group flex flex-col ${
                    spanWide ? 'md:col-span-2' : 'md:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open ${project.title} in video player`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-offset-8"
                  >
                    {/* Clean Borderless Cinema Frame */}
                    <div
                      className={`relative w-full overflow-hidden bg-surface ${
                        spanWide
                          ? 'aspect-[16/9] lg:aspect-[21/9]'
                          : 'aspect-[16/9]'
                      }`}
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.thumbnailAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center brightness-[0.92] transition-all duration-700 ease-cinema group-hover:scale-[1.018] group-hover:brightness-100"
                      />

                      {/* Subtle dark hover veil + understated play glyph (no clutter at rest) */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/30">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/60 bg-obsidian/55 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:h-14 sm:w-14">
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        </span>
                      </div>
                    </div>

                    {/* Refined Editorial Caption Below Frame */}
                    <div className="mt-5 flex flex-col gap-2 border-b border-ivory/[0.08] pb-6 transition-colors duration-500 group-hover:border-ivory/25">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                        <span>
                          {project.index} / {project.category}
                          {project.isPlaceholder ? ' · Placeholder' : ''}
                        </span>
                        <span>
                          {project.aspectRatio} · {project.duration}
                        </span>
                      </div>

                      <h3 className="mt-1 font-serif text-2xl font-normal leading-[1.18] tracking-[-0.01em] text-ivory transition-colors duration-300 group-hover:text-brass sm:text-[1.75rem]">
                        {project.title}
                      </h3>

                      <p className="max-w-2xl font-sans text-sm font-light leading-[1.68] text-muted">
                        {project.shortDescription}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
