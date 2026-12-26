import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Globe2, ShieldCheck, Building2 } from 'lucide-react';
import { ABOUT_METRICS, LEADERSHIP_TEAM, type LeaderItem } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { LeaderPortrait } from '../components/MediaCrops';
import { LeaderProfileModal } from '../components/DetailModals';

interface AboutPageProps {
  leaders?: LeaderItem[];
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ leaders, onNavigate }: AboutPageProps) {
  const [activeLeader, setActiveLeader] = useState<LeaderItem | null>(null);
  const teamList = leaders && leaders.length > 0 ? leaders : LEADERSHIP_TEAM;

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="About ARCHORA"
        title="100% Dedicated to Healthcare Architecture."
        description="A multidisciplinary founding team that has planned and delivered healthcare facilities from boutique clinics to UK National Health Service hospitals and accredited campuses across India and Africa."
        currentLabel="About"
        onNavigate={onNavigate}
      />

      {/* Metrics */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
            {ABOUT_METRICS.map((metric) => (
              <div key={metric.label} className="border-t-2 border-[#0F4C9C] pt-4 flex flex-col justify-between">
                <div>
                  <div className="text-[2rem] sm:text-[2.4rem] font-bold tracking-[-0.03em] text-[#0B2545] tabular-nums leading-none">
                    {metric.value}
                  </div>
                  <h2 className="mt-2.5 text-[14px] sm:text-[15px] font-semibold text-[#0B2545] leading-snug">
                    {metric.label}
                  </h2>
                </div>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#64748B]">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Leadership Portraits Gallery */}
      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                Leadership Team
              </p>
              <h2 className="mt-2.5 text-[1.9rem] sm:text-[2.35rem] font-bold tracking-[-0.025em] text-[#0B2545]">
                Multidisciplinary Principals &amp; Clinical Advisors
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                Registered healthcare architects, UK NHS capital programme leaders, and practising
                clinicians guiding every commission across India, Africa, and international markets.
              </p>
            </div>
            <p className="text-[12.5px] font-medium text-[#64748B] shrink-0">
              Select any leader for full credentials &amp; bio
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {teamList.map((leader) => (
              <article
                key={leader.id || leader.name}
                onClick={() => setActiveLeader(leader)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveLeader(leader);
                  }
                }}
                className="group arch-card arch-card-hover overflow-hidden flex flex-col h-full cursor-pointer"
              >
                <div className="aspect-[4/3.8] border-b border-[#DCE4EF] overflow-hidden">
                  <LeaderPortrait
                    id={leader.portraitId}
                    customImageUrl={leader.customImageUrl}
                    name={leader.name}
                    className="w-full h-full"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="pb-3 mb-3 border-b border-[#E6EDF5]">
                      <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0F4C9C] leading-snug">
                        {leader.role}
                      </div>
                      <h3 className="mt-1 text-[18px] font-bold text-[#0B2545] leading-snug">
                        {leader.name}
                      </h3>
                    </div>
                    <div className="text-[12px] font-medium text-[#0369A1]">{leader.credential}</div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#475569]">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#E6EDF5] flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[#64748B]">
                      {leader.specialties.map((spec, sIdx) => (
                        <span key={spec} className="inline-flex items-center gap-2">
                          {sIdx > 0 && <span className="text-[#CBD5E1]" aria-hidden="true">·</span>}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0F4C9C]">
                      <span>View Full Profile</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeaderProfileModal
        leader={activeLeader}
        onClose={() => setActiveLeader(null)}
        onConnect={() => onNavigate('/contact')}
      />

      {/* Practice Pillars */}
      <section className="band-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="arch-card p-6 sm:p-7 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-[#0B2545]">Global Design Benchmarks</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                Drawing on 18+ years of UK NHS capital programme leadership, we apply JCI, HTM/HBN,
                FGI, COHSASA, and WHO facility benchmarks across India, Africa, and international
                commissions.
              </p>
            </div>
            <div className="arch-card p-6 sm:p-7 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-[#0B2545]">Clinical-First Rigor</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                Every corridor width, negative-pressure isolation suite, scrub station, and triage
                flow is shaped around infection control, emergency transit, and 24/7 clinical
                operations.
              </p>
            </div>
            <div className="arch-card p-6 sm:p-7 flex flex-col">
              <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-[#0B2545]">Two-Tier Accountability</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                Worldwide architecture and engineering consultancy delivered with your local
                Architect of Record, plus optional single-window turnkey execution across India.
              </p>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary inline-flex items-center gap-2 rounded px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
            >
              <span>Connect With Our Principals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
