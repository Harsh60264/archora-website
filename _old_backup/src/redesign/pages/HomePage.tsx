import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  ABOUT_METRICS,
  CORE_SERVICES,
  FACILITY_VERTICALS,
  PROJECT_CASE_STUDIES,
  type FacilityVertical,
  type ProjectCaseStudy,
  type JournalArticle,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { HeroSection } from '../components/HeroSection';
import { ProjectPhoto } from '../components/MediaCrops';

interface HomePageProps {
  articles: JournalArticle[];
  onNavigate: (route: PageRoute, facilityFilter?: FacilityVertical) => void;
  onExploreMasterplans: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onReadArticle: (article: JournalArticle) => void;
}

export function HomePage({
  articles,
  onNavigate,
  onExploreMasterplans,
  onSelectProject,
  onReadArticle,
}: HomePageProps) {
  const publishedArticles = articles.filter((a) => a.status !== 'draft');
  return (
    <>
      <HeroSection
        onBookConsultation={() => onNavigate('/contact')}
        onExploreMasterplans={onExploreMasterplans}
        onSelectDockItem={(route, filter) => onNavigate(route, filter)}
      />

      {/* Executive Proof Strip */}
      <section className="relative py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {ABOUT_METRICS.map((metric, idx) => {
              const cardStyles = [
                { surface: 'surface-gold-tint', text: 'text-gold-gradient', label: 'text-[#FAF2DE]' },
                { surface: 'surface-azure-tint', text: 'text-azure-gradient', label: 'text-[#EBF7FF]' },
                { surface: 'surface-teal-tint', text: 'text-teal-gradient', label: 'text-[#E6FCF8]' },
                { surface: 'surface-gold-tint', text: 'text-gold-gradient', label: 'text-[#FAF2DE]' },
              ][idx % 4];
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className={`${cardStyles.surface} glass-panel-hover rounded-2xl p-4 sm:p-6 h-full flex flex-col justify-between`}
                >
                  <div>
                    <div className={`text-[1.65rem] sm:text-[2.45rem] font-bold tracking-[-0.03em] ${cardStyles.text} tabular-nums leading-none`}>
                      {metric.value}
                    </div>
                    <div className={`mt-2 sm:mt-3 text-[13.5px] sm:text-[15px] font-semibold ${cardStyles.label} leading-snug`}>{metric.label}</div>
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.55] text-slate-300/85">{metric.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Snapshot linking to /services */}
      <section className="relative py-12 sm:py-18 lg:py-24 band-sapphire border-t border-sky-200/10">
        <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-50" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#5EEAD4] uppercase">
                End-to-End Delivery
              </p>
              <h2 className="mt-2 sm:mt-3 text-[1.6rem] sm:text-[2.45rem] lg:text-[2.6rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
                Single-Window <span className="text-gold-gradient">Hospital Infrastructure.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#ECC878] hover:text-[#FAF0D4] transition-colors cursor-pointer shrink-0"
            >
              <span>Explore All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 items-stretch">
            {CORE_SERVICES.slice(0, 6).map((service, idx) => {
              const accents = [
                { num: 'text-[#ECC878]', ring: 'hover:border-[#ECC878]/45' },
                { num: 'text-[#7DD3FC]', ring: 'hover:border-[#38BDF8]/45' },
                { num: 'text-[#5EEAD4]', ring: 'hover:border-[#2DD4BF]/45' },
              ][idx % 3];
              return (
                <motion.button
                  key={service.number}
                  type="button"
                  onClick={() => onNavigate('/services')}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
                  className={`group text-left glass-panel glass-panel-hover ${accents.ring} rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between cursor-pointer`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[12px]">
                      <span className={`font-mono font-semibold ${accents.num} tabular-nums shrink-0`}>{service.number}</span>
                      <span className="text-sky-200/70 truncate text-right">{service.standards}</span>
                    </div>
                    <h3 className="mt-4 text-[17px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-300/90">
                      {service.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7 Verticals / 35 Facility Types Portal */}
      <section className="relative py-12 sm:py-18 lg:py-24 band-clinical border-t border-teal-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="surface-azure-tint rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <div className="max-w-2xl">
                <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#7DD3FC] uppercase">
                  35 Facility Typologies · 7 Verticals
                </p>
                <h2 className="mt-2 sm:mt-3 text-[1.5rem] sm:text-[2.45rem] font-bold tracking-[-0.025em] leading-[1.14] text-white">
                  From Boutique Clinics to <span className="text-azure-gradient">500+ Bed Teaching Campuses.</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/facilities', 'All Verticals')}
                className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse All 35 Facilities</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 items-stretch">
              {FACILITY_VERTICALS.filter((v) => v !== 'All Verticals').map((vertical, vIdx) => {
                const verticalAccents = [
                  'text-[#7DD3FC]',
                  'text-[#5EEAD4]',
                  'text-[#ECC878]',
                  'text-[#38BDF8]',
                  'text-[#2DD4BF]',
                  'text-[#F5D68A]',
                  'text-[#7DD3FC]',
                ];
                return (
                  <button
                    key={vertical}
                    type="button"
                    onClick={() => onNavigate('/facilities', vertical)}
                    className="group text-left rounded-xl border border-sky-200/15 bg-[#091830]/75 px-3.5 py-3.5 sm:px-4 sm:py-4 h-full flex flex-col justify-between hover:border-[#ECC878]/55 hover:bg-[#102749]/90 transition-all cursor-pointer"
                  >
                    <div className="text-[12.5px] sm:text-[13.5px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors leading-snug">
                      {vertical}
                    </div>
                    <div className={`mt-2.5 inline-flex items-center gap-1 text-[12px] font-medium ${verticalAccents[vIdx % verticalAccents.length]}`}>
                      <span>Explore</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => onNavigate('/facilities', 'All Verticals')}
                className="group text-left rounded-xl border border-[#ECC878]/45 bg-gradient-to-br from-[#ECC878]/[0.2] via-[#C9963E]/[0.1] to-[#38BDF8]/[0.06] px-4 py-4 h-full flex flex-col justify-between hover:border-[#F8E5B4]/75 hover:from-[#ECC878]/[0.28] transition-all cursor-pointer"
              >
                <div className="text-[13.5px] font-semibold text-[#FAF0D4] leading-snug">
                  All 35 Facility Types
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-[#ECC878]">
                  <span>View Matrix</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies Preview */}
      <section className="relative py-12 sm:py-18 lg:py-24 band-sapphire border-t border-sky-200/10">
        <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-50" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div>
              <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#ECC878] uppercase">
                Selected Commissions
              </p>
              <h2 className="mt-2 sm:mt-3 text-[1.6rem] sm:text-[2.6rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
                Representative <span className="text-azure-gradient">Case Studies.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#ECC878] hover:text-[#FAF0D4] transition-colors cursor-pointer shrink-0"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {(() => {
            const heroProj = PROJECT_CASE_STUDIES.find((p) => p.isHero) || PROJECT_CASE_STUDIES[0];
            const restProjs = PROJECT_CASE_STUDIES.filter((p) => p.id !== heroProj.id);
            return (
              <div className="mt-7 sm:mt-10 space-y-4 sm:space-y-5">
                <article
                  onClick={() => onSelectProject(heroProj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(heroProj);
                    }
                  }}
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ECC878]/35 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] min-h-[280px] sm:min-h-[340px] flex flex-col justify-between bg-[#081529] cursor-pointer"
                >
                  <div className="absolute inset-0">
                    <ProjectPhoto id={heroProj.imageId} alt={heroProj.title} className="w-full h-full" />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(6,16,32,0.95) 0%, rgba(7,19,38,0.78) 52%, rgba(7,19,38,0.3) 100%)',
                      }}
                    />
                  </div>
                  <div className="relative z-10 p-5 sm:p-7 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-[#D94646] to-[#B91C1C] text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                        Hero Project
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#0E4A7A]/90 border border-[#38BDF8]/40 text-[#E0F2FE] text-[11.5px] font-semibold">
                        {heroProj.highlightTag}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071529]/85 border border-[#ECC878]/35 px-3 py-1 text-[11px] font-medium text-[#FAF0D4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5B041]" />
                      {heroProj.statusBadge}
                    </span>
                  </div>
                  <div className="relative z-10 p-5 sm:p-7 pt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7DD3FC]">
                        {heroProj.location}
                      </div>
                      <h3 className="mt-1.5 text-[1.5rem] sm:text-[2.1rem] font-bold text-white group-hover:text-[#FAF0D4] transition-colors leading-tight">
                        {heroProj.title}
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {heroProj.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="text-[15px] sm:text-[17px] font-bold text-[#5EEAD4] tabular-nums">{m.value}</div>
                            <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-slate-300/75">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ECC878] shrink-0">
                      <span>View Full Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                  {restProjs.map((project) => (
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
                      className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer"
                    >
                      <div className="relative aspect-[16/9] border-b border-sky-200/12">
                        <ProjectPhoto id={project.imageId} alt={project.title} className="w-full h-full" />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061020]/70 via-transparent to-[#061020]/30" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0E4A7A]/90 border border-[#38BDF8]/40 text-[#E0F2FE] text-[10.5px] font-semibold">
                          {project.highlightTag}
                        </span>
                      </div>
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                            {project.location}
                          </div>
                          <h3 className="mt-2 text-[17.5px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors leading-snug">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-[13px] leading-[1.58] text-slate-300/90 line-clamp-2">
                            {project.summary}
                          </p>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-sky-200/10 flex items-center justify-between text-[12.5px] font-semibold text-[#ECC878]">
                          <span>View Details</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Why Specialist + Journal Split Preview */}
      <section className="relative py-12 sm:py-18 lg:py-24 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <div className="lg:col-span-5 surface-gold-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#ECC878] uppercase">
                Why Choose ARCHORA
              </p>
              <h2 className="mt-2 sm:mt-3 text-[1.45rem] sm:text-[2.1rem] font-bold tracking-[-0.025em] leading-[1.16] text-white">
                Built for Day-1 Accreditation, Not Post-Build Fixes.
              </h2>
              <ul className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3 text-[13.5px] sm:text-[14px] text-slate-200">
                {[
                  '100% healthcare exclusive architectural practice',
                  '18+ years UK NHS & Indian regulatory insight',
                  'Zero cross-contamination zoning from schematic stage',
                  'Single-window accountability through handover',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/why-us')}
              className="mt-6 sm:mt-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#ECC878] hover:text-[#FAF0D4] cursor-pointer"
            >
              <span>Compare vs. General Architects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 surface-azure-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[12px] font-semibold tracking-[0.16em] text-[#7DD3FC] uppercase">
                  From the ARCHORA Journal
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/journal')}
                  className="text-[13px] font-semibold text-[#ECC878] hover:text-[#FAF0D4] cursor-pointer whitespace-nowrap"
                >
                  All {publishedArticles.length} Issues →
                </button>
              </div>

              <div className="mt-6 divide-y divide-sky-200/12">
                {publishedArticles.slice(0, 3).map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="group w-full text-left py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="text-[12px] text-slate-300/80">
                        <span className="font-mono font-semibold text-[#ECC878]">Issue {article.number}</span>
                        <span className="mx-1.5 text-sky-200/40">·</span>
                        <span className="text-[#5EEAD4]">{article.category}</span>
                        <span className="mx-1.5 text-sky-200/40">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-1.5 text-[16px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors leading-snug">
                        {article.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]/80 group-hover:text-[#ECC878] mt-1 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Global CTA Banner */}
      <section className="relative py-12 sm:py-18 lg:py-24 band-gold-cta border-t border-[#ECC878]/20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cad-grid-fine opacity-45" />
        <div className="relative z-10 mx-auto max-w-[1000px] px-4 sm:px-6 text-center">
          <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#5EEAD4] uppercase">
            Start Your Project
          </p>
          <h2 className="mt-2 sm:mt-3 text-[1.65rem] sm:text-[2.7rem] lg:text-[2.85rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
            Planning a <span className="text-gold-gradient">Hospital, Diagnostic Hub,</span> or Medical Campus?
          </h2>
          <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[17px] leading-[1.6] text-slate-200/90 max-w-2xl mx-auto">
            Schedule a complimentary consultation with our healthcare principals for site feasibility,
            NABH roadmap review, and turnkey execution budgeting.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="btn-azure w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
            >
              <span>Meet Leadership Team</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
