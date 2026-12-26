import { useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Globe2, Building2, Check } from 'lucide-react';
import {
  ABOUT_METRICS,
  COMPLIANCE_MATRIX,
  GLOBAL_SERVICES_TIER_A,
  INDIA_TURNKEY_TIER_B,
  INTERNATIONAL_DELIVERY_STEPS,
  LEADERSHIP_TEAM,
  PROJECT_CASE_STUDIES,
  QUOTABLE_ENGINEERING_FACT,
  STANDARD_COMPARISON_TABLE,
  type FacilityVertical,
  type JournalArticle,
  type LeaderItem,
  type ProjectCaseStudy,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import type { CmsServiceItem, HeroSlide, SiteSettings } from '../lib/archoraStore';
import { HeroSection } from '../components/HeroSection';
import { JournalCover, LeaderPortrait, ProjectPhoto } from '../components/MediaCrops';
import { LeaderProfileModal } from '../components/DetailModals';

interface HomePageProps {
  articles: JournalArticle[];
  heroSlides?: HeroSlide[];
  siteSettings?: SiteSettings;
  projects?: ProjectCaseStudy[];
  services?: CmsServiceItem[];
  leaders?: LeaderItem[];
  onNavigate: (route: PageRoute, facilityFilter?: FacilityVertical) => void;
  onExploreMasterplans: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onReadArticle: (article: JournalArticle) => void;
}

export function HomePage({
  articles,
  heroSlides,
  siteSettings,
  projects,
  services,
  leaders,
  onNavigate,
  onExploreMasterplans,
  onSelectProject,
  onReadArticle,
}: HomePageProps) {
  const [activeLeader, setActiveLeader] = useState<LeaderItem | null>(null);

  const previewArticles = useMemo(
    () => articles.filter((a) => a.status === 'published').slice(0, 3),
    [articles]
  );

  const leadArticle = previewArticles[0];
  const sideArticles = previewArticles.slice(1, 3);

  const projectList = projects && projects.length > 0 ? projects : PROJECT_CASE_STUDIES;
  const heroProject = projectList.find((p) => p.isHero) || projectList[0];
  const secondaryProjects = projectList.filter((p) => p.id !== heroProject?.id);

  const tierAServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'A')
      : GLOBAL_SERVICES_TIER_A;
  const tierBServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'B')
      : INDIA_TURNKEY_TIER_B;
  const teamList = leaders && leaders.length > 0 ? leaders : LEADERSHIP_TEAM;

  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Architectural Hero + Grounded 4-Column Index Strip */}
      <HeroSection
        slides={heroSlides}
        settings={siteSettings}
        onNavigate={onNavigate}
        onExploreMasterplans={onExploreMasterplans}
      />

      {/* 2. Deep Architectural Navy Proof Strip */}
      <section className="band-navy border-b border-[#163661]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {ABOUT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`${
                  idx >= 2 ? 'border-t border-white/15 pt-6 mt-6 lg:border-t-0 lg:pt-0 lg:mt-0' : ''
                } ${
                  idx % 2 === 1
                    ? 'pl-5 border-l border-white/15 lg:pl-8'
                    : 'pr-4 lg:pr-8'
                } ${
                  idx === 2 ? 'lg:pl-8 lg:border-l lg:border-white/15' : ''
                } ${idx === 0 ? 'lg:pl-0' : ''} ${idx === 3 ? 'lg:pr-0' : ''} lg:py-1`}
              >
                <div className="text-[1.95rem] sm:text-[2.65rem] font-bold tracking-[-0.035em] text-white tabular-nums leading-none">
                  {metric.value}
                </div>
                <div className="mt-2.5 text-[13px] sm:text-[13.5px] font-semibold text-[#93C5FD]">
                  {metric.label}
                </div>
                <p className="mt-1 text-[12px] sm:text-[12.5px] leading-[1.5] text-slate-200">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Architectural Thesis: Asymmetric Editorial Split */}
      <section className="band-white border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
                Why Specialization Matters
              </p>
              <h2
                className="mt-3.5 text-[2.1rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#081C38]"
                style={{ textWrap: 'balance' }}
              >
                Hospitals Are Not Commercial Buildings.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[16px] sm:text-[17.5px] leading-[1.72] text-[#334155] max-w-[60ch]">
                Whether you are commissioning a 60-bed specialist hospital in Nairobi, a tertiary
                campus in Lagos, or an NABH-accredited multispecialty hospital in Mumbai, generalist
                architects routinely underestimate infection control, medical gas zoning, pressure
                cascades, and future expansion spines. Those mistakes cost 20–30% in retrofits
                before a single patient is admitted.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-7 pt-8 border-t border-[#D6E0EC]">
                <div>
                  <span className="text-[11.5px] font-mono font-semibold text-[#0F4C9C] tabular-nums">
                    01
                  </span>
                  <h3 className="mt-2 text-[15px] font-bold text-[#081C38]">
                    Infection Control First
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#475569]">
                    Clean/dirty cores, CSSD barriers, and HEPA air-change hierarchies locked on Day 1.
                  </p>
                </div>
                <div>
                  <span className="text-[11.5px] font-mono font-semibold text-[#0F4C9C] tabular-nums">
                    02
                  </span>
                  <h3 className="mt-2 text-[15px] font-bold text-[#081C38]">
                    Bankable Bed Mix
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#475569]">
                    Departmental adjacencies sized for promoter ROI, staffing efficiency, and DFI lenders.
                  </p>
                </div>
                <div>
                  <span className="text-[11.5px] font-mono font-semibold text-[#0F4C9C] tabular-nums">
                    03
                  </span>
                  <h3 className="mt-2 text-[15px] font-bold text-[#081C38]">
                    Zero Retrofit Compliance
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#475569]">
                    Built around JCI, UK HTM/HBN, COHSASA, FGI, and NABH from schematic drawings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. One Brand, Two Delivery Models: Editorial Dossier Index */}
      <section className="band-white border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#081C38]">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
                One Brand · Two Delivery Models
              </p>
              <h2 className="mt-3 text-[2.05rem] sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.09] text-[#081C38]">
                Global Healthcare Architecture, Extended by India Turnkey Execution.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="btn-navy inline-flex items-center gap-2 rounded-sm px-5 py-3 text-[13.5px] font-semibold whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>View Full Services Matrix</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Tier A: Numbered Architectural Specification Rows (NO repetitive card wall) */}
          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#D6E0EC]">
              <div className="flex items-center gap-2.5">
                <Globe2 className="w-5 h-5 text-[#0F4C9C]" />
                <h3 className="text-[1.25rem] font-bold text-[#081C38]">
                  Tier A: Global Architecture &amp; Advisory
                </h3>
              </div>
              <span className="text-[12px] font-semibold text-[#0F4C9C] uppercase tracking-[0.1em]">
                Available Worldwide · India, Africa &amp; International
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 divide-y divide-[#D6E0EC]">
              {tierAServices.map((item) => (
                <article
                  key={item.number + item.title}
                  className="group py-6 sm:py-7 flex items-start gap-4 sm:gap-5 transition-colors"
                >
                  <span className="text-[1.25rem] sm:text-[1.5rem] font-mono font-semibold text-[#0F4C9C] tabular-nums leading-none pt-1 shrink-0 w-8 sm:w-10">
                    {item.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3">
                      <h4 className="text-[16.5px] sm:text-[17.5px] font-bold text-[#081C38] leading-snug group-hover:text-[#0F4C9C] transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[11px] sm:text-[11.5px] font-mono font-medium text-[#475569] shrink-0">
                        {item.scopeBadge}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.62] text-[#334155]">
                      {item.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
                      <span className="font-semibold text-[#081C38]">{item.deliverables}</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                      <span className="text-[#0369A1] font-medium">{item.standards}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4B. Tier B: Distinct Blueprint Tint Band (India Only) */}
      <section className="band-blue-tint blueprint-grid border-b border-[#C6D8EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-[#081C38]" />
              <h3 className="text-[1.25rem] sm:text-[1.4rem] font-bold text-[#081C38]">
                Tier B: Turnkey Execution &amp; Regulatory Delivery
              </h3>
            </div>
            <span className="text-[12px] font-semibold text-[#081C38] uppercase tracking-[0.1em]">
              India Only · Through Archora Execution Partners
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white border border-[#C6D8EC] divide-y md:divide-y-0 md:divide-x divide-[#D6E0EC]">
            {tierBServices.map((item) => (
              <article
                key={item.number + item.title}
                className="p-6 flex flex-col justify-between hover:bg-[#F7FAFE] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11.5px] font-mono">
                    <span className="font-semibold text-[#0F4C9C]">{item.number}</span>
                    <span className="text-[#64748B]">{item.scopeBadge}</span>
                  </div>
                  <h4 className="mt-3.5 text-[16px] font-bold text-[#081C38] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E2EAF3] text-[12px] text-[#0369A1] font-semibold">
                  {item.standards}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13.5px]">
            <button
              type="button"
              onClick={() => onNavigate('/markets/africa')}
              className="inline-flex items-center gap-2 font-semibold text-[#0F4C9C] hover:text-[#081C38] cursor-pointer"
            >
              <span>Explore Africa &amp; International Delivery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/markets/india')}
              className="inline-flex items-center gap-2 font-semibold text-[#081C38] hover:text-[#0F4C9C] cursor-pointer"
            >
              <span>Explore India Turnkey &amp; Licensing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Selected Real Commissions: Architectural Portfolio Showcase */}
      <section className="band-white border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
                Active &amp; Commissioned Portfolio
              </p>
              <h2 className="mt-3 text-[2.05rem] sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.09] text-[#081C38]">
                Selected Healthcare Commissions.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="btn-outline inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-[13.5px] font-semibold cursor-pointer self-start sm:self-auto"
            >
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Cinema-Scale Flagship Project (auto-height on mobile so zero text clips) */}
          {heroProject && (
            <button
              type="button"
              onClick={() => onSelectProject(heroProject)}
              className="group w-full text-left overflow-hidden bg-[#081C38] relative flex flex-col justify-between min-h-[390px] sm:min-h-[430px] lg:min-h-[480px] cursor-pointer"
            >
              <div className="absolute inset-0">
                <ProjectPhoto
                  id={heroProject.imageId}
                  customImageUrl={heroProject.customImageUrl}
                  alt={heroProject.title}
                  className="w-full h-full"
                  overlayClassName="bg-gradient-to-t from-[#081C38]/96 via-[#081C38]/58 to-[#081C38]/28"
                />
              </div>

              <div className="relative z-10 p-5 sm:p-10 lg:p-12 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] sm:text-[12px] text-white">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                  Flagship Commission
                </span>
                <span aria-hidden="true" className="text-white/45">·</span>
                <span className="text-slate-100">{heroProject.highlightTag}</span>
                <span aria-hidden="true" className="text-white/45">·</span>
                <span className="text-slate-200">{heroProject.statusBadge}</span>
              </div>

              <div className="relative z-10 p-5 sm:p-10 lg:p-12 pt-16 sm:pt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-white w-full">
                <div className="min-w-0">
                  <div className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#BFDBFE]">
                    {heroProject.location}
                  </div>
                  <h3 className="mt-2 text-[1.65rem] sm:text-[2.5rem] lg:text-[2.95rem] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                    {heroProject.title}
                  </h3>
                  <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-4 border-t border-white/25 pt-4 sm:pt-5">
                    {heroProject.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-[18px] sm:text-[22px] font-bold text-white tabular-nums leading-none">
                          {m.value}
                        </div>
                        <div className="mt-1.5 text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] text-slate-200">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center justify-center gap-2 rounded-sm bg-white text-[#081C38] px-5 py-3 text-[13.5px] font-semibold self-start lg:self-end shrink-0 group-hover:bg-[#E4EDF8] transition-colors">
                  <span>View Project Brief</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0F4C9C]" />
                </span>
              </div>
            </button>
          )}

          {/* Frameless Editorial Secondary Commissions */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-7 gap-y-10">
            {secondaryProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left flex flex-col cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0E2442]">
                  <ProjectPhoto
                    id={project.imageId}
                    customImageUrl={project.customImageUrl}
                    alt={project.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="pt-4 border-t-2 border-transparent group-hover:border-[#0F4C9C] transition-colors flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11.5px]">
                      <span className="font-semibold uppercase tracking-[0.08em] text-[#0F4C9C]">
                        {project.location}
                      </span>
                      <span className="font-mono text-[#94A3B8] tabular-nums">
                        0{idx + 2}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[18px] font-bold text-[#081C38] leading-snug group-hover:text-[#0F4C9C] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#64748B]">
                      {project.highlightTag} · {project.statusBadge}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0F4C9C]">
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Cross-Border AoR Delivery Timeline: Deep Navy Blueprint Plane */}
      <section className="band-navy blueprint-grid-light border-b border-[#163661]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              Cross-Border Execution Model
            </p>
            <h2 className="mt-3 text-[2.05rem] sm:text-[2.6rem] font-bold tracking-[-0.03em] leading-[1.09] text-white">
              How We Deliver Internationally With Local Architects of Record.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-slate-300">
              A four-stage workflow built for hospital promoters across Africa, the Gulf, and
              emerging healthcare markets, pairing specialist clinical design with local permit
              authority.
            </p>
          </div>

          <div className="mt-14 relative">
            {/* Horizontal Datum Connector (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-0 right-0 h-px bg-white/22"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative">
              {INTERNATIONAL_DELIVERY_STEPS.map((stage) => (
                <div key={stage.step} className="flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center justify-center bg-[#081C38] border border-[#93C5FD]/55 px-3 py-1.5 text-[12px] font-mono font-semibold text-[#93C5FD] tabular-nums mb-6">
                      STAGE {stage.step}
                    </div>
                    <h3 className="text-[17.5px] font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-slate-300">
                      {stage.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/15 text-[12.5px] text-slate-300">
                    <span className="font-semibold text-white">Output: </span>
                    <span className="text-[#93C5FD]">{stage.output}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dual-Track Compliance Schedule (Clean Hairline Rows, Not Tiny Boxes) */}
      <section className="band-mist border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
          <div className="max-w-2xl mb-10">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
              Accreditation &amp; Regulatory Readiness
            </p>
            <h2 className="mt-2.5 text-[1.9rem] sm:text-[2.35rem] font-bold tracking-[-0.025em] text-[#081C38]">
              Engineered to International &amp; Indian Healthcare Codes.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <div className="pb-3 border-b-2 border-[#0F4C9C] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F4C9C]">
                Global &amp; Africa Benchmarks
              </div>
              <dl className="divide-y divide-[#D6E0EC]">
                {COMPLIANCE_MATRIX.globalAfrica.map((item) => (
                  <div
                    key={item.code}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                  >
                    <dt className="text-[15px] font-bold text-[#081C38] shrink-0">{item.code}</dt>
                    <dd className="text-[13.5px] text-[#334155] sm:text-right">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="pb-3 border-b-2 border-[#081C38] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#081C38]">
                India Statutory &amp; Accreditation Standards
              </div>
              <dl className="divide-y divide-[#D6E0EC]">
                {COMPLIANCE_MATRIX.india.map((item) => (
                  <div
                    key={item.code}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                  >
                    <dt className="text-[15px] font-bold text-[#081C38] shrink-0">{item.code}</dt>
                    <dd className="text-[13.5px] text-[#334155] sm:text-right">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Senior Leadership Monograph */}
      <section className="band-white border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
                Leadership &amp; Clinical Bridge
              </p>
              <h2 className="mt-3 text-[2.05rem] sm:text-[2.6rem] font-bold tracking-[-0.03em] leading-[1.09] text-[#081C38]">
                Senior Healthcare Specialists Leading Every Commission.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F4C9C] hover:text-[#081C38] cursor-pointer"
            >
              <span>Full Practice Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {teamList.map((leader) => (
              <button
                key={leader.id || leader.name}
                type="button"
                onClick={() => setActiveLeader(leader)}
                className="group text-left flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3.6] sm:aspect-[3/3.3] w-full overflow-hidden border border-[#D6E0EC] bg-[#EDF3FA]">
                  <LeaderPortrait
                    id={leader.portraitId}
                    customImageUrl={leader.customImageUrl}
                    name={leader.name}
                    className="w-full h-full"
                  />
                </div>
                <div className="pt-4 border-t-2 border-transparent group-hover:border-[#0F4C9C] transition-colors flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#0F4C9C]">
                      {leader.role}
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-bold text-[#081C38]">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.58] text-[#475569] line-clamp-3">
                      {leader.bio}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0F4C9C]">
                    <span>Read Full Bio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Technical Standards Broadsheet Table: NABH vs. JCI vs. UK HBN */}
      <section className="band-mist border-b border-[#D6E0EC]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
          <div className="max-w-3xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
              Technical Standards Reference
            </p>
            <h2 className="mt-2.5 text-[1.9rem] sm:text-[2.35rem] font-bold tracking-[-0.025em] text-[#081C38]">
              Hospital Accreditation Comparison: NABH vs. JCI vs. UK HBN.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
              A quick architectural reference for promoters deciding which accreditation framework
              should govern their clinical brief, HVAC pressure design, and bed sizing.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto bg-white border border-[#D6E0EC]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#081C38] text-white">
                  <th className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.09em]">
                    Parameter
                  </th>
                  <th className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.09em]">
                    NABH (India)
                  </th>
                  <th className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.09em]">
                    JCI (Global &amp; Africa)
                  </th>
                  <th className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.09em]">
                    UK HTM / HBN (NHS)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2EAF3]">
                {STANDARD_COMPARISON_TABLE.map((row, idx) => (
                  <tr key={row.parameter} className={idx % 2 === 1 ? 'bg-[#F7FAFE]' : 'bg-white'}>
                    <td className="px-5 py-4 text-[13.5px] font-semibold text-[#081C38] align-top">
                      {row.parameter}
                    </td>
                    <td className="px-5 py-4 text-[13.5px] leading-[1.58] text-[#334155] align-top">
                      {row.nabh}
                    </td>
                    <td className="px-5 py-4 text-[13.5px] leading-[1.58] text-[#334155] align-top">
                      {row.jci}
                    </td>
                    <td className="px-5 py-4 text-[13.5px] leading-[1.58] text-[#334155] align-top">
                      {row.ukHbn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 border border-[#C6D8EC] bg-[#E9F1FA] px-5 py-4 flex items-start gap-3">
            <Check className="w-4 h-4 text-[#0F4C9C] mt-1 shrink-0" />
            <p className="text-[14px] leading-[1.65] text-[#081C38]">
              <strong className="font-semibold">Engineering Benchmark: </strong>
              {QUOTABLE_ENGINEERING_FACT}
            </p>
          </div>
        </div>
      </section>

      {/* 10. Journal Editorial Magazine Spread */}
      {leadArticle && (
        <section className="band-white border-b border-[#D6E0EC]">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0F4C9C]">
                  ARCHORA Journal
                </p>
                <h2 className="mt-2.5 text-[1.95rem] sm:text-[2.45rem] font-bold tracking-[-0.025em] text-[#081C38]">
                  Technical Briefs &amp; Planning Guides.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/journal')}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F4C9C] hover:text-[#081C38] cursor-pointer"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Dominant Lead Brief */}
              <button
                type="button"
                onClick={() => onReadArticle(leadArticle)}
                className="group lg:col-span-7 text-left cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/9.5] w-full overflow-hidden bg-[#0E2442]">
                  <JournalCover
                    coverId={leadArticle.coverId}
                    customImageUrl={leadArticle.customImageUrl}
                    alt={leadArticle.imageAlt || leadArticle.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="pt-5">
                  <div className="text-[12px] font-semibold text-[#0F4C9C]">
                    {leadArticle.category} · {leadArticle.readTime}
                  </div>
                  <h3 className="mt-2 text-[1.45rem] sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#081C38] leading-snug group-hover:text-[#0F4C9C] transition-colors">
                    {leadArticle.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569] line-clamp-3">
                    {leadArticle.excerpt}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F4C9C]">
                    <span>Read Technical Brief</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>

              {/* Stacked Secondary Briefs */}
              <div className="lg:col-span-5 divide-y divide-[#D6E0EC] border-t border-[#D6E0EC] pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:border-[#D6E0EC] lg:pl-10">
                {sideArticles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="group w-full text-left py-6 first:pt-0 last:pb-0 cursor-pointer block"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E2442] mb-4">
                      <JournalCover
                        coverId={article.coverId}
                        customImageUrl={article.customImageUrl}
                        alt={article.imageAlt || article.title}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="text-[11.5px] font-semibold text-[#0F4C9C]">
                      {article.category} · {article.readTime}
                    </div>
                    <h3 className="mt-1.5 text-[17px] font-bold text-[#081C38] leading-snug group-hover:text-[#0F4C9C] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#475569] line-clamp-2">
                      {article.excerpt}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 11. Bold Architectural Navy Closing CTA */}
      <section className="band-navy blueprint-grid-light">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                Start With a Clinical Feasibility Review
              </p>
              <h2 className="mt-3 text-[2.1rem] sm:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.1] text-white">
                Schedule a Feasibility Call.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.68] text-slate-300">
                30-minute scoping review with a senior healthcare architect covering site
                feasibility, bed-mix sizing, accreditation targets (JCI, HBN, COHSASA, or NABH),
                and phased delivery across India, Africa, or international markets.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="btn-white inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[14px] font-semibold cursor-pointer"
              >
                <span>Schedule a Feasibility Call</span>
                <ArrowRight className="w-4 h-4 text-[#0F4C9C]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/markets/africa')}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/35 px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-white/10 hover:border-white transition-colors cursor-pointer"
              >
                <span>Africa &amp; Global Desk</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <LeaderProfileModal
        leader={activeLeader}
        onClose={() => setActiveLeader(null)}
        onConnect={() => onNavigate('/contact')}
      />
    </div>
  );
}
