import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, ArrowRight, MapPin } from 'lucide-react';
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { ProjectPhoto } from '../components/MediaCrops';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onExploreMasterplans: () => void;
}

const SCALE_FILTERS = ['All Projects', '250–500+ Beds', '100–250 Beds', '10–50 Beds', 'Renovation'];

export function ProjectsPage({
  onNavigate,
  onSelectProject,
  onExploreMasterplans,
}: ProjectsPageProps) {
  const [scaleFilter, setScaleFilter] = useState('All Projects');

  const visibleProjects =
    scaleFilter === 'All Projects'
      ? PROJECT_CASE_STUDIES
      : PROJECT_CASE_STUDIES.filter((p) => p.scaleTag === scaleFilter);

  const heroProject =
    scaleFilter === 'All Projects' ? visibleProjects.find((p) => p.isHero) : undefined;
  const gridProjects = heroProject
    ? visibleProjects.filter((p) => p.id !== heroProject.id)
    : visibleProjects;

  return (
    <>
      <PageBanner
        eyebrow="Selected Projects Portfolio"
        title="Scalable Clinical Infrastructure. Proven Delivery."
        description="From full turnkey 300-bed multispecialty campuses and regional hospitals to urban redevelopments and NABH-compliant commercial suite conversions."
        currentLabel="Projects"
        onNavigate={onNavigate}
      />

      <section className="py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Scale Spectrum Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-7 sm:mb-10 items-stretch">
            {[
              { range: '10 – 50 Beds', desc: 'Hospital redevelopments, day-care surgery, eye/dental & renovation suites.', surface: 'surface-teal-tint', text: 'text-teal-gradient' },
              { range: '100 – 250 Beds', desc: 'Multi-speciality acute care hospitals with laminar OTs & ICUs.', surface: 'surface-azure-tint', text: 'text-azure-gradient' },
              { range: '300 – 500+ Beds', desc: 'Flagship turnkey multispecialty hospitals & NMC teaching campuses.', surface: 'surface-gold-tint', text: 'text-gold-gradient' },
            ].map((band) => (
              <div key={band.range} className={`${band.surface} glass-panel-hover rounded-2xl p-4.5 sm:p-6 h-full flex flex-col justify-between`}>
                <div className={`text-[1.25rem] sm:text-[1.45rem] font-bold ${band.text} tabular-nums`}>
                  {band.range}
                </div>
                <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[13.5px] leading-[1.55] text-slate-300/90">{band.desc}</p>
              </div>
            ))}
          </div>

          {/* Filter & 3D Explorer Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {SCALE_FILTERS.map((filter) => {
                const isActive = scaleFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setScaleFilter(filter)}
                    className={`px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F8E5B4] via-[#ECC673] to-[#CC973D] border-[#ECC878] text-[#07101f] shadow-[0_8px_20px_-8px_rgba(236,200,120,0.5)]'
                        : 'bg-[#0a1830]/80 border-sky-200/16 text-slate-200 hover:border-[#38BDF8]/50 hover:text-white'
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
              className="btn-azure inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#7DD3FC]" />
              <span>Launch 3D Masterplan Explorer</span>
            </button>
          </div>

          {/* Featured Full-Width HERO PROJECT Card (matching archora.in/projects) */}
          {heroProject && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => onSelectProject(heroProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(heroProject);
                }
              }}
              className="group relative mt-8 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ECC878]/35 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] cursor-pointer min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] flex flex-col justify-between bg-[#081529]"
            >
              {/* Real Full-Bleed Cropped Project Photo */}
              <div className="absolute inset-0">
                <ProjectPhoto
                  id={heroProject.imageId}
                  alt={heroProject.title}
                  className="w-full h-full"
                />
                {/* Editorial navy-sapphire gradient scrim for razor-sharp contrast */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(6,16,32,0.95) 0%, rgba(7,19,38,0.82) 48%, rgba(7,19,38,0.34) 100%)',
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,16,32,0.42) 0%, rgba(6,16,32,0.12) 42%, rgba(6,16,32,0.92) 100%)',
                  }}
                />
              </div>

              {/* Top Bar: Hero Badges + Live Status */}
              <div className="relative z-10 p-5 sm:p-8 flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-gradient-to-r from-[#D94646] to-[#B91C1C] text-white text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] shadow-lg">
                    Hero Project
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#0E4A7A]/90 border border-[#38BDF8]/45 backdrop-blur-md text-[#E0F2FE] text-[12px] font-semibold">
                    {heroProject.highlightTag}
                  </span>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#071529]/85 border border-[#ECC878]/35 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium text-[#FAF0D4]">
                  <span className="w-2 h-2 rounded-full bg-[#F5B041] shadow-[0_0_8px_rgba(245,176,65,0.9)]" />
                  <span>{heroProject.statusBadge}</span>
                </span>
              </div>

              {/* Bottom Bar: Location, Title, 4 Metrics & CTA */}
              <div className="relative z-10 p-5 sm:p-8 lg:p-10 pt-14">
                <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7DD3FC]">
                  <MapPin className="w-3.5 h-3.5 text-[#ECC878] shrink-0" />
                  <span>{heroProject.location}</span>
                </div>

                <h2 className="mt-2.5 max-w-2xl text-[1.75rem] sm:text-[2.55rem] lg:text-[2.95rem] font-bold tracking-[-0.025em] leading-[1.08] text-white group-hover:text-[#FAF0D4] transition-colors">
                  {heroProject.title}
                </h2>

                <div className="mt-6 sm:mt-8 pt-5 border-t border-sky-200/18 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
                    {heroProject.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-[1.1rem] sm:text-[1.35rem] font-bold text-[#5EEAD4] tabular-nums leading-tight">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[10.5px] font-mono uppercase tracking-[0.12em] text-slate-300/80">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <span className="btn-azure w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white shrink-0">
                    <span>View Full Details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          )}

          {/* 3-Column Ongoing Projects Grid */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
            {gridProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group relative rounded-2xl overflow-hidden border border-sky-200/18 hover:border-[#ECC878]/55 shadow-[0_20px_48px_-22px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[260px] sm:min-h-[290px] cursor-pointer bg-[#081529] transition-colors"
              >
                {/* Full-Bleed Cropped Real Photo */}
                <div className="absolute inset-0">
                  <ProjectPhoto
                    id={project.imageId}
                    alt={project.title}
                    className="w-full h-full"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,16,32,0.52) 0%, rgba(6,16,32,0.22) 38%, rgba(6,16,32,0.94) 100%)',
                    }}
                  />
                </div>

                {/* Top Badges */}
                <div className="relative z-10 p-4 sm:p-5 flex items-start justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#0E4A7A]/90 border border-[#38BDF8]/40 backdrop-blur-md text-[#E0F2FE] text-[11px] font-semibold leading-tight">
                    {project.highlightTag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071529]/85 border border-sky-200/20 backdrop-blur-md px-2.5 py-1 text-[10.5px] font-medium text-[#FAF0D4] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5B041]" />
                    <span>{project.statusBadge}</span>
                  </span>
                </div>

                {/* Bottom Details */}
                <div className="relative z-10 p-4 sm:p-5 pt-16">
                  <div className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
                    {project.location}
                  </div>
                  <h3 className="mt-1.5 text-[1.15rem] sm:text-[1.28rem] font-bold tracking-[-0.015em] text-white group-hover:text-[#FAF0D4] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <div className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#5EEAD4] group-hover:text-[#ECC878] transition-colors">
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 sm:mt-14 surface-gold-tint rounded-2xl sm:rounded-3xl p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            <div>
              <h3 className="text-[1.45rem] font-bold text-white">
                Have a Plot or Brownfield Shell Ready for Evaluation?
              </h3>
              <p className="mt-2 text-[14.5px] text-slate-200/90 max-w-xl">
                Our team prepares feasibility massing studies, bed-mix projections, and compliance
                blueprints tailored to your exact site dimensions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Schedule Site Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
