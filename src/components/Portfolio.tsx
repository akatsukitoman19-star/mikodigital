import { useState, useEffect } from 'react';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../data/agencyData';

interface PortfolioProps {
  onSelectProjectType?: (category: string) => void;
}

export default function Portfolio({ onSelectProjectType }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = ['All', ...SELECTED_PROJECTS.map((project) => project.category)];

  const visibleProjects =
    selectedCategory === 'All'
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const handleOpenProject = (project: ProjectItem) => {
    setPreviewMode('desktop');
    setActiveProject(project);
  };

  const handleStartSimilar = (category: string) => {
    setActiveProject(null);
    if (onSelectProjectType) {
      onSelectProjectType(category);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="border-t border-[#EAE1D9] bg-[#FFFEFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B5735F]">Our Work</p>
            <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
              Selected Projects
            </h2>
            <p className="mt-3 text-sm text-[#6E6661] sm:text-base">
              Visual website concepts demonstrating our layout craft across industries.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4EEE8] p-1.5"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#FFFEFC] text-[#35312F] shadow-sm'
                      : 'text-[#6E6661] hover:text-[#35312F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Preview Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE1D9] bg-[#FFFEFC] transition-all duration-200 hover:border-[#EBC1B2]"
              >
                {/* Browser Frame Mockup */}
                <div className="bg-[#F4EEE8]/75 p-4 pb-0 sm:p-5 sm:pb-0">
                  <div className="overflow-hidden rounded-t-xl border border-b-0 border-[#EAE1D9] bg-[#FFFEFC]">
                    <div className="flex items-center justify-between border-b border-[#EAE1D9] bg-[#FFFEFC] px-3.5 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#EBC1B2]" />
                        <span className="h-2 w-2 rounded-full bg-[#C98773]/75" />
                        <span className="h-2 w-2 rounded-full bg-[#89817C]/40" />
                      </div>
                      <span className="truncate text-[11px] font-medium text-[#6E6661]">
                        {project.conceptUrl}
                      </span>
                      <span className="w-6" aria-hidden="true" />
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6DDD3]/40">
                      {!hasFailed ? (
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F6DDD3] to-[#F4EEE8] p-6 text-center">
                          <span className="font-display text-xl font-semibold text-[#35312F]">
                            {project.category}
                          </span>
                          <span className="mt-1 text-xs text-[#6E6661]">Concept Project</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Clean Unboxed Metadata & Action */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#B5735F]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6E6661]">Concept Project</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-semibold text-[#35312F]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6661]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EAE1D9] pt-4">
                    <div className="flex items-center gap-1.5" aria-label="Concept colour palette">
                      {project.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-[#EAE1D9]"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#35312F] transition-colors hover:bg-[#F6DDD3]/70 whitespace-nowrap shrink-0"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B5735F]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Concept Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35312F]/45 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EAE1D9] bg-[#FFFEFC] p-5 shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE1D9] pb-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#B5735F]">
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#6E6661]">Concept Project</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1 text-2xl font-semibold text-[#35312F]"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EAE1D9] text-[#35312F] transition-colors hover:bg-[#F4EEE8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Responsive Preview Toggle */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#6E6661]">
                Interactive Layout Preview
              </span>
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#F4EEE8] p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewMode === 'desktop'
                      ? 'bg-[#FFFEFC] text-[#35312F] shadow-sm'
                      : 'text-[#6E6661] hover:text-[#35312F]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewMode === 'mobile'
                      ? 'bg-[#FFFEFC] text-[#35312F] shadow-sm'
                      : 'text-[#6E6661] hover:text-[#35312F]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex justify-center rounded-xl bg-[#F4EEE8] p-4 sm:p-6">
              <div
                className={`overflow-hidden rounded-xl border border-[#EAE1D9] bg-[#FFFEFC] transition-all duration-300 ${
                  previewMode === 'mobile' ? 'w-full max-w-[290px]' : 'w-full'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#EAE1D9] bg-[#F4EEE8]/60 px-3 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#EBC1B2]" />
                    <span className="h-2 w-2 rounded-full bg-[#C98773]/75" />
                    <span className="h-2 w-2 rounded-full bg-[#89817C]/40" />
                  </div>
                  <span className="truncate text-[11px] text-[#6E6661]">
                    {activeProject.conceptUrl}
                  </span>
                  <span className="w-4" aria-hidden="true" />
                </div>
                <div className={previewMode === 'mobile' ? 'aspect-[3/4]' : 'aspect-[16/10]'}>
                  <img
                    src={activeProject.imageUrl}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
                  Concept Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#35312F]">
                  {activeProject.summary}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
                  Included Structure
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#35312F]">
                  {activeProject.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C98773]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE1D9] pt-5">
              <p className="text-xs text-[#6E6661]">
                Demonstration concept built to showcase Miko Digital&apos;s design direction.
              </p>
              <button
                type="button"
                onClick={() => handleStartSimilar(activeProject.category)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#C98773] px-5 py-2.5 text-sm font-semibold text-[#231F1D] transition-colors hover:bg-[#B5735F] hover:text-[#FFFEFC]"
              >
                Start a Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
