import { useState } from 'react';
import {
  FileBarChart2,
  Compass,
  ShieldCheck,
  Stamp,
  Layers,
  Cpu,
  Wind,
  HardHat,
  Stethoscope,
  ClipboardCheck,
  ArrowRight,
  Check,
  Globe2,
  Building2,
} from 'lucide-react';
import {
  CORE_SERVICES,
  GLOBAL_SERVICES_TIER_A,
  INDIA_TURNKEY_TIER_B,
  PROCESS_STEPS,
  READINESS_CHECKLIST,
  type ServiceItem,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import type { CmsServiceItem } from '../lib/archoraStore';
import { PageBanner } from '../components/PageBanner';
import { ServiceDetailModal } from '../components/DetailModals';

const SERVICE_ICONS = [
  FileBarChart2,
  Compass,
  ShieldCheck,
  Stamp,
  Layers,
  Cpu,
  Wind,
  HardHat,
  Stethoscope,
  ClipboardCheck,
];

interface ServicesPageProps {
  services?: CmsServiceItem[];
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ services, onNavigate }: ServicesPageProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [checkedIds, setCheckedIds] = useState<string[]>(['site', 'nabh']);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const activeStep = PROCESS_STEPS[activeStepIndex];
  const tierAServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'A')
      : GLOBAL_SERVICES_TIER_A;
  const tierBServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'B')
      : INDIA_TURNKEY_TIER_B;

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="One Brand · Two Delivery Models"
        title="Ten Healthcare Disciplines. Clear Global & India Scope."
        description="Core healthcare architecture, clinical zoning, MEP engineering, and advisory services are delivered worldwide, including India, Africa, and international markets. Turnkey execution and statutory licensing are available across India through ARCHORA execution partners."
        currentLabel="Services"
        onNavigate={onNavigate}
      />

      {/* Two-Tier Delivery Architecture Overview */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Tier A */}
            <div className="rounded border border-[#C6D8EC] bg-[#EDF3FA] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    <Globe2 className="w-4 h-4" />
                    Tier A · Global Core
                  </span>
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0B2545]">
                    Available Worldwide
                  </span>
                </div>
                <h2 className="mt-3 text-[1.4rem] font-bold text-[#0B2545]">
                  Architecture, Planning &amp; Engineering Advisory
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#334155]">
                  Delivered remotely across India, Africa, the Gulf, and international markets in
                  collaboration with your local Architect of Record (AoR).
                </p>
                <ul className="mt-5 space-y-2.5">
                  {tierAServices.map((item) => (
                    <li key={item.number + item.title} className="flex items-start gap-2.5 text-[13.5px] text-[#0B2545]">
                      <span className="font-mono text-[11.5px] font-bold text-[#0F4C9C] pt-0.5 shrink-0">
                        {item.number}
                      </span>
                      <span>
                        <strong className="font-semibold">{item.title}</strong>
                        <span className="text-[#475569]">, {item.standards}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-5 border-t border-[#C6D8EC]">
                <button
                  type="button"
                  onClick={() => onNavigate('/markets/africa')}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F4C9C] hover:text-[#0B2545] cursor-pointer"
                >
                  <span>See Africa &amp; International Delivery Model</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tier B */}
            <div className="rounded border border-[#DCE4EF] bg-[#F4F7FB] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0B2545]">
                    <Building2 className="w-4 h-4" />
                    Tier B · Execution Extension
                  </span>
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                    India Only
                  </span>
                </div>
                <h2 className="mt-3 text-[1.4rem] font-bold text-[#0B2545]">
                  Turnkey Construction, Modular Suites &amp; Licensing
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#334155]">
                  Delivered exclusively in India through ARCHORA execution partners for promoters
                  seeking single-window design-to-handover accountability.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {tierBServices.map((item) => (
                    <li key={item.number + item.title} className="flex items-start gap-2.5 text-[13.5px] text-[#0B2545]">
                      <span className="font-mono text-[11.5px] font-bold text-[#0B2545] pt-0.5 shrink-0">
                        {item.number}
                      </span>
                      <span>
                        <strong className="font-semibold">{item.title}</strong>
                        <span className="text-[#475569]">, {item.standards}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-5 border-t border-[#DCE4EF]">
                <button
                  type="button"
                  onClick={() => onNavigate('/markets/india')}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B2545] hover:text-[#0F4C9C] cursor-pointer"
                >
                  <span>See India Turnkey &amp; Licensing Model</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed 10 Interactive Disciplines */}
      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
              Detailed Scope Index · 01 to 10
            </p>
            <h2 className="mt-2.5 text-[1.85rem] sm:text-[2.3rem] font-bold tracking-[-0.025em] text-[#0B2545]">
              Inspect Every Discipline in Detail.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {CORE_SERVICES.slice(0, 9).map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Compass;
              return (
                <article
                  key={service.number}
                  onClick={() => setActiveService(service)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveService(service);
                    }
                  }}
                  className="group arch-card arch-card-hover p-6 h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                        <Icon className="w-5 h-5" strokeWidth={1.7} />
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-[#64748B] tabular-nums">
                        {service.number} / 10
                      </span>
                    </div>

                    <h3 className="mt-5 text-[17.5px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-[12px] font-medium text-[#0369A1]">
                      {service.deliverables}
                    </p>
                    <ul className="mt-3.5 space-y-1.5">
                      {service.scopePoints.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[12.5px] leading-[1.5] text-[#334155]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#0F4C9C] mt-0.5 shrink-0" strokeWidth={2.5} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E6EDF5] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0F4C9C]">
                      <span>View Full Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-[11.5px] font-mono text-[#64748B] truncate max-w-[130px] text-right">
                      {service.typicalTimeline}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Capstone Discipline 10 */}
          {CORE_SERVICES[9] && (() => {
            const capstone = CORE_SERVICES[9];
            const CapstoneIcon = SERVICE_ICONS[9];
            return (
              <article
                onClick={() => setActiveService(capstone)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveService(capstone);
                  }
                }}
                className="group mt-5 rounded border border-[#C6D8EC] bg-white hover:border-[#0F4C9C] transition-colors p-6 sm:p-9 cursor-pointer"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                        <CapstoneIcon className="w-5 h-5" strokeWidth={1.7} />
                      </div>
                      <span className="text-[11.5px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0F4C9C]">
                        Discipline 10 · End-to-End Commissioning
                      </span>
                    </div>
                    <h3 className="mt-4 text-[1.45rem] sm:text-[1.75rem] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors">
                      {capstone.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569] max-w-2xl">
                      {capstone.tagline} {capstone.description}
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#0369A1]">
                      {capstone.deliverables}
                    </span>
                    <span className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-[13.5px] font-semibold whitespace-nowrap">
                      <span>View Full Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })()}
        </div>
      </section>

      {/* Interactive 6-Step Delivery Timeline + Readiness Checklist */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 space-y-12">
          {/* Timeline */}
          <div className="arch-card p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                  Project Lifecycle
                </p>
                <h2 className="mt-2 text-[1.65rem] sm:text-[2rem] font-bold tracking-[-0.025em] text-[#0B2545]">
                  6-Step Delivery Timeline
                </h2>
              </div>
              <p className="text-[13.5px] text-[#64748B]">
                Select any phase to inspect duration and handover deliverable.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-stretch">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left rounded p-3.5 h-full flex flex-col justify-start transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#0B2545] border-[#0B2545] text-white'
                        : 'bg-[#F4F7FB] border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0B2545]'
                    }`}
                  >
                    <div
                      className={`font-mono text-[11.5px] font-semibold tabular-nums ${
                        isActive ? 'text-[#93C5FD]' : 'text-[#0F4C9C]'
                      }`}
                    >
                      {step.number}
                    </div>
                    <div className="mt-1.5 text-[13px] font-semibold leading-snug">{step.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-[#DCE4EF] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="text-[12px] font-semibold text-[#0F4C9C] tabular-nums">
                  Stage {activeStep.number} · {activeStep.duration}
                </div>
                <h3 className="mt-1.5 text-[1.3rem] font-bold text-[#0B2545]">{activeStep.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">{activeStep.summary}</p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center justify-between gap-4 lg:justify-end">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    Handover Milestone
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-[#0B2545]">{activeStep.milestone}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-primary inline-flex items-center gap-2 rounded px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Start Stage 01</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="rounded border border-[#DCE4EF] bg-[#F4F7FB] p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                  Interactive Scope Builder
                </p>
                <h2 className="mt-2 text-[1.5rem] sm:text-[1.85rem] font-bold tracking-[-0.02em] text-[#0B2545]">
                  Healthcare Project Readiness Checklist
                </h2>
              </div>
              <span className="text-[13px] font-mono font-semibold text-[#0F4C9C] tabular-nums">
                {checkedIds.length} of {READINESS_CHECKLIST.length} Selected
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
              {READINESS_CHECKLIST.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    className={`text-left rounded p-4 h-full border transition-colors cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-[#EDF3FA] border-[#0F4C9C] text-[#0B2545]'
                        : 'bg-white border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C]/60'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded border shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#0F4C9C] border-[#0F4C9C] text-white'
                          : 'border-[#94A3B8] bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-medium leading-snug">{item.label}</div>
                      <div className="mt-1 text-[11.5px] text-[#64748B] font-mono">{item.phase}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13.5px] text-[#475569]">
                Ready to review your selected scope with a senior healthcare architect?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="btn-navy inline-flex items-center justify-center gap-2 rounded px-6 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              >
                <span>Schedule a Feasibility Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onConsult={() => onNavigate('/contact')}
      />
    </div>
  );
}
