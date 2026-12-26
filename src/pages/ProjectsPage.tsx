import { useState } from 'react';
import { ArrowUpRight, Compass, ArrowRight, MapPin } from 'lucide-react';
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { ProjectPhoto } from '../components/MediaCrops';

interface ProjectsPageProps {
  projects?: ProjectCaseStudy[];
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onExploreMasterplans: () => void;
}

const SCALE_FILTERS = ['All Projects', '250–500+ Beds', '100–250 Beds', '10–50 Beds', 'Renovation'];

export function ProjectsPage({
  projects,
  onNavigate,
  onSelectProject,
  onExploreMasterplans,
}: ProjectsPageProps) {
  const [scaleFilter, setScaleFilter] = useState('All Projects');

  const sourceProjects = projects && projects.length > 0 ? projects : PROJECT_CASE_STUDIES;
  const visibleProjects =
    scaleFilter === 'All Projects'
      ? sourceProjects
      : sourceProjects.filter((p) => p.scaleTag === scaleFilter);

  const heroProject =
    scaleFilter === 'All Projects' ? visibleProjects.find((p) => p.isHero) : undefined;
  const gridProjects = heroProject
    ? visibleProjects.filter((p) => p.id !== heroProject.id)
    : visibleProjects;

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Selected Projects Portfolio"
        title="Scalable Clinical Infrastructure. Proven Delivery."
        description="From full turnkey 300-bed multispecialty campuses and regional hospitals to urban redevelopments and NABH-compliant commercial suite conversions."
        currentLabel="Projects"
        onNavigate={onNavigate}
      />

      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          {/* Scale Spectrum Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 items-stretch">
            {[
              { range: '10 – 50 Beds', desc: 'Hospital redevelopments, day-care surgery, eye/dental & renovation suites.' },
              { range: '100 – 250 Beds', desc: 'Multi-speciality acute care hospitals with laminar OTs & ICUs.' },
              { range: '300 – 500+ Beds', desc: 'Flagship turnkey multispecialty hospitals & NMC teaching campuses.' },
            ].map((band) => (
              <div key={band.range} className="rounded border border-[#DCE4EF] bg-[#F4F7FB] p-5 flex flex-col justify-between">
                <div className="text-[1.25rem] sm:text-[1.4rem] font-bold text-[#0B2545] tabular-nums">
                  {band.range}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">{band.desc}</p>
              </div>
            ))}
          </div>

          {/* Filter & 3D Explorer Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#DCE4EF]">
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {SCALE_FILTERS.map((filter) => {
                const isActive = scaleFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setScaleFilter(filter)}
                    className={`px-4 py-2 rounded text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#0B2545] border-[#0B2545] text-white'
                        : 'bg-white border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onExploreMasterplans}
              className="btn-outline inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 text-[13px] font-semibold cursor-pointer shrink-0"
            >
              <Compass className="w-4 h-4 text-[#0F4C9C]" />
              <span>Inspect 3D Sample Masterplan</span>
            </button>
          </div>

          {/* Flagship Featured Project */}
          {heroProject && (
            <article
              onClick={() => onSelectProject(heroProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(heroProject);
                }
              }}
              className="group relative mt-8 rounded-sm border border-[#D6E0EC] overflow-hidden cursor-pointer min-h-[380px] sm:min-h-[420px] lg:min-h-[450px] flex flex-col justify-between bg-[#081C38]"
            >
              <div className="absolute inset-0">
                <ProjectPhoto
                  id={heroProject.imageId}
                  customImageUrl={heroProject.customImageUrl}
                  alt={heroProject.title}
                  className="w-full h-full"
                  overlayClassName="bg-gradient-to-t from-[#081C38]/96 via-[#081C38]/58 to-[#081C38]/32"
                />
              </div>

              <div className="relative z-10 p-5 sm:p-8 flex flex-wrap items-center justify-between gap-2 text-[11.5px] sm:text-[12px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#93C5FD]">
                    Flagship Project
                  </span>
                  <span aria-hidden="true" className="text-white/45">·</span>
                  <span className="text-slate-100 font-medium">{heroProject.highlightTag}</span>
                </div>
                <span className="text-slate-200 font-medium">{heroProject.statusBadge}</span>
              </div>

              <div className="relative z-10 p-5 sm:p-8 lg:p-10 pt-14 text-white">
                <div className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[0.1em] text-[#BFDBFE]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{heroProject.location}</span>
                </div>

                <h2 className="mt-2 max-w-2xl text-[1.65rem] sm:text-[2.45rem] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                  {heroProject.title}
                </h2>

                <div className="mt-6 pt-5 border-t border-white/20 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
                    {heroProject.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-[1.15rem] sm:text-[1.35rem] font-bold text-white tabular-nums leading-tight">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-slate-300">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <span className="inline-flex items-center justify-center gap-2 rounded bg-white text-[#0B2545] px-5 py-2.5 text-[13px] font-semibold shrink-0 group-hover:bg-[#EDF3FA] transition-colors">
                    <span>View Full Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Projects Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group arch-card arch-card-hover overflow-hidden flex flex-col justify-between cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DCE4EF]">
                  <ProjectPhoto
                    id={project.imageId}
                    customImageUrl={project.customImageUrl}
                    alt={project.title}
                    className="w-full h-full"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#64748B]">
                      <span className="font-semibold text-[#0F4C9C]">{project.highlightTag}</span>
                      <span>{project.statusBadge}</span>
                    </div>
                    <div className="mt-3 text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                      {project.location}
                    </div>
                    <h3 className="mt-1 text-[17.5px] font-bold text-[#0B2545] leading-snug group-hover:text-[#0F4C9C] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#E6EDF5] flex items-center justify-between text-[12.5px] font-semibold text-[#0F4C9C]">
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-12 rounded border border-[#C6D8EC] bg-[#EDF3FA] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-[1.4rem] font-bold text-[#0B2545]">
                Have a Site or Brownfield Shell Ready for Evaluation?
              </h3>
              <p className="mt-2 text-[14.5px] text-[#334155] max-w-xl">
                Our team prepares feasibility massing studies, bed-mix projections, and compliance
                blueprints tailored to your exact site dimensions, across India, Africa, and globally.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-3.5 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Schedule Site Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
