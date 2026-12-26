import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe2, ShieldCheck, Building2 } from 'lucide-react';
import { ABOUT_METRICS, LEADERSHIP_TEAM, type LeaderItem } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { LeaderPortrait } from '../components/MediaCrops';
import { LeaderProfileModal } from '../components/DetailModals';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeLeader, setActiveLeader] = useState<LeaderItem | null>(null);

  return (
    <>
      <PageBanner
        eyebrow="About ARCHORA"
        title="100% Dedicated to Healthcare Infrastructure."
        description="A founding team that has designed and delivered healthcare facilities at every scale, from primary care clinics to large NHS hospitals in the United Kingdom and accredited campuses across India."
        currentLabel="About"
        onNavigate={onNavigate}
      />

      {/* Metrics */}
      <section className="py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {ABOUT_METRICS.map((metric, idx) => {
              const cardStyles = [
                { surface: 'surface-gold-tint', text: 'text-gold-gradient' },
                { surface: 'surface-azure-tint', text: 'text-azure-gradient' },
                { surface: 'surface-teal-tint', text: 'text-teal-gradient' },
                { surface: 'surface-gold-tint', text: 'text-gold-gradient' },
              ][idx % 4];
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className={`${cardStyles.surface} glass-panel-hover rounded-2xl p-4 sm:p-7 h-full flex flex-col justify-between`}
                >
                  <div>
                    <div className={`text-[1.7rem] sm:text-[2.6rem] font-bold tracking-[-0.03em] ${cardStyles.text} tabular-nums leading-none`}>
                      {metric.value}
                    </div>
                    <h2 className="mt-2 sm:mt-3 text-[13.5px] sm:text-[15.5px] font-semibold text-white leading-snug">{metric.label}</h2>
                  </div>
                  <p className="mt-1.5 sm:mt-2.5 text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.58] text-slate-300/85">{metric.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real Leadership Portraits Gallery */}
      <section className="py-12 sm:py-18 lg:py-24 band-sapphire border-t border-sky-200/10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-[#5EEAD4] uppercase">
                Leadership Team
              </p>
              <h2 className="mt-2 sm:mt-2.5 text-[1.65rem] sm:text-[2.6rem] font-bold tracking-[-0.025em] text-white">
                Multidisciplinary <span className="text-gold-gradient">Principals</span>
              </h2>
              <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[15px] leading-[1.62] text-slate-300">
                One team. One point of accountability. Architects, NHS capital programme leaders, and
                practising clinicians guiding every square foot.
              </p>
            </div>
            <p className="text-[12px] font-mono text-[#7DD3FC]/85 shrink-0">
              Select any leader for full credentials &amp; bio
            </p>
          </div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <motion.article
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                onClick={() => setActiveLeader(leader)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveLeader(leader);
                  }
                }}
                className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer"
              >
                <div className="relative aspect-[4/4.1] border-b border-sky-200/12 overflow-hidden">
                  <LeaderPortrait
                    id={leader.portraitId}
                    name={leader.name}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="sm:min-h-[58px] pb-3 mb-3 border-b border-sky-200/12">
                      <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7DD3FC] leading-snug">
                        {leader.role}
                      </div>
                      <h3 className="mt-1 text-[19px] font-bold text-white group-hover:text-[#FAF0D4] transition-colors leading-snug">
                        {leader.name}
                      </h3>
                    </div>
                    <div className="text-[12px] font-semibold text-[#ECC878]">{leader.credential}</div>
                    <p className="mt-2 text-[13.5px] leading-[1.62] text-slate-200/90">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-sky-200/10 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-300/80">
                      {leader.specialties.map((spec, sIdx) => (
                        <span key={spec} className="inline-flex items-center gap-2">
                          {sIdx > 0 && <span className="text-sky-200/40" aria-hidden="true">·</span>}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#5EEAD4] group-hover:text-[#ECC878] transition-colors">
                      <span>View Full Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <LeaderProfileModal
        leader={activeLeader}
        onClose={() => setActiveLeader(null)}
        onConnect={() => onNavigate('/contact')}
      />

      {/* Philosophy & Pillars */}
      <section className="py-12 sm:py-18 lg:py-24 band-clinical border-t border-teal-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
            <div className="surface-gold-tint glass-panel-hover rounded-2xl p-5 sm:p-7 h-full flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ECC878]/40 bg-[#ECC878]/14 text-[#F5D68A]">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-semibold text-white">Single-Window Delivery</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-200/90">
                Most hospital projects suffer from fragmented architects, MEP consultants, and
                contractors blaming each other. ARCHORA replaces chaos with one accountable partner
                from feasibility DPR to Day-1 commissioning.
              </p>
            </div>
            <div className="surface-azure-tint glass-panel-hover rounded-2xl p-5 sm:p-7 h-full flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/14 text-[#7DD3FC]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-semibold text-white">Clinical-First Rigor</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-200/90">
                Every corridor width, negative-pressure room, scrub station, and emergency triage
                line is shaped around infection control, rapid trauma transit, and 24/7 nursing
                visibility.
              </p>
            </div>
            <div className="surface-teal-tint glass-panel-hover rounded-2xl p-5 sm:p-7 h-full flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/14 text-[#5EEAD4]">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-semibold text-white">Global &amp; NHS Benchmarks</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-200/90">
                Drawing on 18+ years of UK NHS capital programme leadership, we translate
                international HTM, FGI, and ISO cleanroom precision directly into Indian regulatory
                frameworks—NABH, NABL, NMC, and AERB.
              </p>
            </div>
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
            >
              <span>Connect With Our Principals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
