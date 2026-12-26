import { ArrowRight, Check, ChevronDown, Globe2, Building2 } from 'lucide-react';
import { useState } from 'react';
import {
  AFRICA_MARKET_PRIORITIES,
  COMPLIANCE_MATRIX,
  GLOBAL_SERVICES_TIER_A,
  INDIA_MARKET_PRIORITIES,
  INDIA_TURNKEY_TIER_B,
  INTERNATIONAL_DELIVERY_STEPS,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import type { CmsServiceItem } from '../lib/archoraStore';
import { PageBanner } from '../components/PageBanner';

interface MarketsPageProps {
  market: 'africa' | 'india';
  services?: CmsServiceItem[];
  onNavigate: (route: PageRoute) => void;
}

const AFRICA_FAQS = [
  {
    q: 'How does ARCHORA design hospitals in Kenya, Nigeria, Ghana, or Mozambique without a local branch office?',
    a: 'We deliver full specialist hospital planning, clinical zoning, Room Data Sheets, healthcare MEP schematics, medical equipment planning, and Revit BIM packages remotely, then collaborate directly with your registered local Architect of Record (AoR) and structural engineer for country-specific building codes and municipal permits.',
  },
  {
    q: 'Can you align our feasibility study and design to IFC, AfDB, or DFI lender requirements?',
    a: 'Yes. Our bankable Detailed Project Reports (DPRs) integrate catchment demand, phased bed-mix CapEx/OpEx modelling, and IFC/World Bank EHS safeguards so private equity sponsors, diaspora hospital founders, and development finance institutions can evaluate risk cleanly.',
  },
  {
    q: 'How do you handle unreliable grid power, water supply, and medical oxygen in African contexts?',
    a: 'We design resilient hospital utility spines from schematic stage, pairing solar-hybrid power backup, borehole/RO water storage, tropical passive envelope strategies, and on-site PSA oxygen generation with HTM 02-01 medical gas pipelines.',
  },
  {
    q: 'Which accreditation frameworks do you target for African hospitals?',
    a: 'Depending on promoter goals, we align layouts to Joint Commission International (JCI), COHSASA, SafeCare, UK NHS HTM/HBN, FGI, and WHO health facility standards.',
  },
];

const INDIA_FAQS = [
  {
    q: 'Can ARCHORA handle both architecture and turnkey execution in India?',
    a: 'Yes. Every commission starts with specialized healthcare architecture, clinical zoning, and NABH/NABL-aligned MEP engineering. For Indian doctor-promoters and hospital groups, we also offer single-window turnkey civil construction, modular OT/ICU installation, equipment procurement, and statutory licensing through ARCHORA execution partners.',
  },
  {
    q: 'Which Indian statutory approvals and accreditations are integrated into Day-1 drawings?',
    a: 'We design to NABH (6th Edition), NABL (ISO 15189), NMC/INC campus norms, AERB eLORA radiation shielding, PCPNDT waiting segregation, NBC 2016 fire egress, Fire NOC, MPCB/BMW consent, and Clinical Establishment registration.',
  },
  {
    q: 'Do you take up hospital conversions and brownfield redevelopments in Indian metro cities?',
    a: 'Yes. We actively execute floor conversions, commercial-to-hospital retrofits, and operational hospital expansions, resolving structural loads, lift cores, MEP risers, and fire exits without halting adjacent active floors.',
  },
];

export function MarketsPage({ market, services, onNavigate }: MarketsPageProps) {
  const isAfrica = market === 'africa';
  const priorities = isAfrica ? AFRICA_MARKET_PRIORITIES : INDIA_MARKET_PRIORITIES;
  const faqs = isAfrica ? AFRICA_FAQS : INDIA_FAQS;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const tierAServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'A')
      : GLOBAL_SERVICES_TIER_A;
  const tierBServices =
    services && services.length > 0
      ? services.filter((s) => s.tier === 'B')
      : INDIA_TURNKEY_TIER_B;

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow={isAfrica ? 'Regional Market · Africa & International' : 'Regional Market · India'}
        title={
          isAfrica
            ? 'Hospital Architecture & Advisory Across Africa.'
            : 'Healthcare Architecture & Turnkey Delivery in India.'
        }
        description={
          isAfrica
            ? 'Specialist hospital master planning, clinical zoning, MEP engineering, and bankable DPRs delivered remotely with your local Architect of Record, built for East, West, and Southern Africa.'
            : 'Specialized hospital planning engineered to NABH, NABL, NMC, and AERB norms from Day 1, paired with optional single-window turnkey execution across India.'
        }
        currentLabel={isAfrica ? 'Africa Market' : 'India Market'}
        onNavigate={onNavigate}
      />

      {/* Market Switcher Bar */}
      <div className="border-b border-[#DCE4EF] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/markets/africa')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded text-[13px] font-semibold transition-colors cursor-pointer border ${
                isAfrica
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-[#F4F7FB] text-[#334155] border-[#DCE4EF] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>Africa &amp; International</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/markets/india')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded text-[13px] font-semibold transition-colors cursor-pointer border ${
                !isAfrica
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-[#F4F7FB] text-[#334155] border-[#DCE4EF] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>India Market</span>
            </button>
          </div>
          <span className="text-[12.5px] text-[#64748B]">
            {isAfrica
              ? 'Serving Kenya · Nigeria · Ghana · Tanzania · Uganda · Rwanda · South Africa · Mozambique'
              : 'Headquartered in Mumbai Metropolitan Region (Thane) · Serving Pan-India'}
          </span>
        </div>
      </div>

      {/* Regional Priorities */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
              {isAfrica ? 'Designed for African Healthcare Realities' : 'Built for Indian Hospital Promoters'}
            </p>
            <h2 className="mt-2.5 text-[1.85rem] sm:text-[2.3rem] font-bold tracking-[-0.025em] text-[#0B2545]">
              {isAfrica
                ? 'Four Architectural Priorities for Emerging Markets.'
                : 'Four Priorities for Capital-Efficient Indian Hospitals.'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {priorities.map((item, idx) => (
              <article key={item.title} className="arch-card p-6 sm:p-7">
                <div className="text-[12px] font-mono font-bold text-[#0F4C9C] tabular-nums">
                  0{idx + 1}
                </div>
                <h3 className="mt-2.5 text-[18px] font-bold text-[#0B2545]">{item.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#475569]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Applicable Services Strip */}
      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
                {isAfrica ? 'Tier A · Remote Global Delivery' : 'Tier A + Tier B · Full India Scope'}
              </p>
              <h2 className="mt-2.5 text-[1.85rem] sm:text-[2.25rem] font-bold tracking-[-0.025em] text-[#0B2545]">
                {isAfrica
                  ? 'Disciplines Available Across Africa & Worldwide.'
                  : 'Architecture, Advisory & Turnkey Execution in India.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F4C9C] hover:text-[#0B2545] cursor-pointer"
            >
              <span>Full Services Page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(isAfrica ? tierAServices : [...tierAServices.slice(0, 2), ...tierBServices]).map(
              (item) => (
                <article key={item.number + item.title} className="arch-card p-6 bg-white">
                  <div className="flex items-center justify-between text-[11.5px] font-mono">
                    <span className="font-semibold text-[#0F4C9C]">{item.number}</span>
                    <span className="text-[#64748B]">{item.scopeBadge}</span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-bold text-[#0B2545]">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">{item.summary}</p>
                  <div className="mt-4 pt-3 border-t border-[#E6EDF5] text-[12px] font-medium text-[#0369A1]">
                    {item.standards}
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* Workflow + Accreditation */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
                Delivery Framework
              </p>
              <h2 className="mt-2.5 text-[1.8rem] font-bold tracking-[-0.025em] text-[#0B2545]">
                {isAfrica
                  ? 'Seamless Collaboration With Your Local Architect of Record.'
                  : 'Single-Window Delivery From Feasibility to Day-1 Handover.'}
              </h2>
              <div className="mt-7 divide-y divide-[#DCE4EF] border-t border-b border-[#DCE4EF]">
                {INTERNATIONAL_DELIVERY_STEPS.map((stage) => (
                  <div key={stage.step} className="py-5 flex gap-5">
                    <span className="font-mono text-[13px] font-bold text-[#0F4C9C] tabular-nums shrink-0 pt-0.5">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-bold text-[#0B2545]">{stage.title}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#475569]">
                        {stage.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded border border-[#C6D8EC] bg-[#EDF3FA] p-6 sm:p-7">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
                  {isAfrica ? 'Regional Accreditation Alignment' : 'Indian Regulatory Coverage'}
                </p>
                <h3 className="mt-2 text-[1.25rem] font-bold text-[#0B2545]">
                  {isAfrica
                    ? 'Global & African Standards Built Into Every Sheet'
                    : 'Statutory & Accreditation Codes Handled Early'}
                </h3>
                <ul className="mt-5 space-y-3">
                  {(isAfrica ? COMPLIANCE_MATRIX.globalAfrica : COMPLIANCE_MATRIX.india).map(
                    (std) => (
                      <li
                        key={std.code}
                        className="flex items-start gap-2.5 text-[14px] text-[#0B2545]"
                      >
                        <Check className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                        <span>
                          <strong className="font-semibold">{std.code}:</strong>{' '}
                          <span className="text-[#334155]">{std.label}</span>
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional FAQs */}
      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2.5 text-[1.8rem] sm:text-[2.15rem] font-bold tracking-[-0.025em] text-[#0B2545]">
            {isAfrica ? 'Africa & Cross-Border Delivery FAQs.' : 'India Delivery & Turnkey FAQs.'}
          </h2>

          <div className="mt-8 bg-white border border-[#DCE4EF] rounded divide-y divide-[#DCE4EF]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] font-semibold text-[#0B2545]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-[#0F4C9C] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-[14px] leading-[1.68] text-[#475569]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="band-navy">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-[1.75rem] sm:text-[2.15rem] font-bold tracking-[-0.025em] text-white">
              {isAfrica
                ? 'Planning a Hospital or Diagnostic Center in Africa?'
                : 'Planning a Hospital Project in India?'}
            </h2>
            <p className="mt-2 text-[15px] text-slate-300">
              30-minute scoping review with a senior healthcare architect covering feasibility,
              accreditation targets, and delivery scope.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="btn-white inline-flex items-center justify-center gap-2 rounded px-6 py-3.5 text-[14px] font-semibold self-start lg:self-auto cursor-pointer"
          >
            <span>Schedule a Feasibility Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
