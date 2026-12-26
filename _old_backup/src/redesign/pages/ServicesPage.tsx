import { useState } from 'react';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import {
  CORE_SERVICES,
  PROCESS_STEPS,
  READINESS_CHECKLIST,
  type ServiceItem,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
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
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [checkedIds, setCheckedIds] = useState<string[]>(['site', 'nabh']);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const activeStep = PROCESS_STEPS[activeStepIndex];

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <PageBanner
        eyebrow="Integrated Services · 01 to 10"
        title="Ten Healthcare Disciplines. Zero Coordination Gaps."
        description="Every stage from feasibility DPRs and statutory approvals to structural design, MEP engineering, modular OTs, equipment planning, and turnkey commissioning is governed inside one accountable practice."
        currentLabel="Services"
        onNavigate={onNavigate}
      />

      {/* All 10 Official ARCHORA Services */}
      <section className="py-10 sm:py-16 lg:py-24 band-sapphire border-t border-sky-200/10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Disciplines 01–09 in clean 3x3 grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {CORE_SERVICES.slice(0, 9).map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Compass;
              const palette = [
                {
                  iconBox: 'border-[#38BDF8]/35 bg-[#38BDF8]/[0.12] text-[#7DD3FC] group-hover:border-[#ECC878]/55 group-hover:bg-[#ECC878]/15 group-hover:text-[#ECC878]',
                  link: 'text-[#7DD3FC] group-hover:text-[#ECC878]',
                  watermark: 'text-sky-200/[0.045] group-hover:text-[#38BDF8]/[0.1]',
                },
                {
                  iconBox: 'border-[#ECC878]/35 bg-[#ECC878]/[0.12] text-[#F5D68A] group-hover:border-[#38BDF8]/55 group-hover:bg-[#38BDF8]/15 group-hover:text-[#7DD3FC]',
                  link: 'text-[#ECC878] group-hover:text-[#FAF0D4]',
                  watermark: 'text-[#ECC878]/[0.05] group-hover:text-[#ECC878]/[0.11]',
                },
                {
                  iconBox: 'border-[#2DD4BF]/35 bg-[#2DD4BF]/[0.12] text-[#5EEAD4] group-hover:border-[#ECC878]/55 group-hover:bg-[#ECC878]/15 group-hover:text-[#ECC878]',
                  link: 'text-[#5EEAD4] group-hover:text-[#ECC878]',
                  watermark: 'text-teal-200/[0.045] group-hover:text-[#2DD4BF]/[0.1]',
                },
              ][idx % 3];
              return (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                  onClick={() => setActiveService(service)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveService(service);
                    }
                  }}
                  className="group relative overflow-hidden glass-panel glass-panel-hover rounded-2xl p-5 sm:p-7 h-full flex flex-col justify-between cursor-pointer"
                >
                  {/* Subtle monumental CAD watermark number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute top-3 right-4 sm:right-5 font-mono text-[3.1rem] sm:text-[4.5rem] font-bold leading-none ${palette.watermark} transition-colors tabular-nums`}
                  >
                    {service.number}
                  </span>

                  <div className="relative z-10">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${palette.iconBox} transition-colors`}>
                      <Icon className="w-5 h-5" strokeWidth={1.65} />
                    </div>

                    <h2 className="mt-6 text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] text-white group-hover:text-[#F8E5B4] transition-colors leading-snug">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-slate-300/90">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-[11.5px] font-mono text-[#7DD3FC]/90">
                      {service.deliverables}
                    </p>
                    <ul className="mt-3.5 space-y-1.5">
                      {service.scopePoints.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[12.5px] leading-[1.5] text-slate-300/85"
                        >
                          <Check className="w-3.5 h-3.5 text-[#5EEAD4] mt-0.5 shrink-0" strokeWidth={2.5} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-sky-200/10 flex items-center justify-between gap-3">
                    <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.09em] ${palette.link} transition-colors`}>
                      <span>View Full Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-[11.5px] font-mono text-slate-400 truncate max-w-[130px] text-right">
                      {service.typicalTimeline}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Discipline 10 — Signature Full-Width Capstone Card (Zero Orphan Grid!) */}
          {CORE_SERVICES[9] && (() => {
            const capstone = CORE_SERVICES[9];
            const CapstoneIcon = SERVICE_ICONS[9];
            return (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5 }}
                onClick={() => setActiveService(capstone)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveService(capstone);
                  }
                }}
                className="group relative overflow-hidden mt-4 sm:mt-5 surface-gold-tint glass-panel-hover rounded-2xl sm:rounded-3xl p-5 sm:p-9 lg:p-10 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-2 right-4 sm:right-10 font-mono text-[4.5rem] sm:text-[8rem] font-bold leading-none text-[#ECC878]/[0.08] group-hover:text-[#ECC878]/[0.14] transition-colors tabular-nums"
                >
                  {capstone.number}
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ECC878]/50 bg-[#ECC878]/18 text-[#F8E5B4]">
                        <CapstoneIcon className="w-5 h-5" strokeWidth={1.65} />
                      </div>
                      <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#ECC878]">
                        Capstone Discipline 10 · End-to-End Accountability
                      </span>
                    </div>

                    <h2 className="mt-4 text-[1.45rem] sm:text-[1.85rem] font-bold tracking-[-0.02em] text-white group-hover:text-[#F8E5B4] transition-colors">
                      {capstone.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-[1.62] text-slate-200/90 max-w-2xl">
                      {capstone.tagline} {capstone.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-3">
                    <span className="text-[12px] font-mono text-[#7DD3FC]">
                      {capstone.deliverables}
                    </span>
                    <span className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold whitespace-nowrap">
                      <span>View Full Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })()}
        </div>
      </section>

      {/* Interactive 6-Step Delivery Timeline */}
      <section className="py-10 sm:py-16 lg:py-24 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="surface-azure-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.16em] text-[#5EEAD4] uppercase">
                  Turnkey Methodology
                </p>
                <h2 className="mt-2 text-[1.65rem] sm:text-[2.1rem] font-bold tracking-[-0.025em] text-white">
                  6-Step Delivery Timeline
                </h2>
              </div>
              <p className="text-[13.5px] text-slate-300/85">
                Select any phase to inspect timeline and handover deliverable.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-stretch">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left rounded-xl p-3.5 h-full flex flex-col justify-start transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-br from-[#ECC878]/22 via-[#C9963E]/12 to-[#38BDF8]/8 border-[#ECC878]/65 text-white shadow-[0_8px_24px_-8px_rgba(236,200,120,0.3)]'
                        : 'bg-[#091830]/75 border-sky-200/12 text-slate-300 hover:border-[#38BDF8]/40 hover:text-white'
                    }`}
                  >
                    <div className={`font-mono text-[12px] font-semibold tabular-nums ${isActive ? 'text-[#ECC878]' : 'text-[#7DD3FC]/80'}`}>
                      {step.number}
                    </div>
                    <div className="mt-1.5 text-[13px] font-semibold leading-snug">{step.title}</div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 pt-6 border-t border-sky-200/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7">
                <div className="text-[12px] font-semibold text-[#ECC878] tabular-nums">
                  Stage {activeStep.number} · {activeStep.duration}
                </div>
                <h3 className="mt-1.5 text-[1.35rem] font-semibold text-white">{activeStep.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-200/90">{activeStep.summary}</p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center justify-between gap-4 lg:justify-end">
                <div>
                  <div className="text-[11.5px] uppercase tracking-[0.1em] text-[#5EEAD4]">
                    Handover Milestone
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-white">{activeStep.milestone}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Start Stage 01</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Interactive Scope Readiness Selector */}
          <div className="mt-6 sm:mt-10 surface-teal-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.16em] text-[#ECC878] uppercase">
                  Interactive Scope Builder
                </p>
                <h2 className="mt-2 text-[1.5rem] sm:text-[1.9rem] font-bold tracking-[-0.02em] text-white">
                  Healthcare Project Readiness Checklist
                </h2>
              </div>
              <span className="text-[13px] font-mono font-semibold text-[#5EEAD4] tabular-nums">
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
                    className={`text-left rounded-xl p-4 h-full border transition-all cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-[#ECC878]/16 border-[#ECC878]/60 text-white'
                        : 'bg-[#08192f]/75 border-teal-200/14 text-slate-200 hover:border-[#5EEAD4]/45'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-md border shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#ECC878] border-[#ECC878] text-[#07101f]'
                          : 'border-sky-200/30 bg-transparent'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-medium leading-snug">{item.label}</div>
                      <div className="mt-1 text-[11.5px] text-teal-200/75 font-mono">{item.phase}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-teal-200/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13.5px] text-slate-200/90">
                Ready to discuss your selected scope with ARCHORA’s engineering desk?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold cursor-pointer"
              >
                <span>Request Tailored Proposal</span>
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
    </>
  );
}
