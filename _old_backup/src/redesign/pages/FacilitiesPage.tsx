import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import {
  FACILITIES,
  FACILITY_VERTICALS,
  type FacilityItem,
  type FacilityVertical,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { FacilityDetailModal } from '../components/DetailModals';

interface FacilitiesPageProps {
  activeVertical: FacilityVertical;
  onVerticalChange: (vertical: FacilityVertical) => void;
  onNavigate: (route: PageRoute) => void;
  onInquireFacility: (facilityType: string) => void;
}

const ORDERED_CATEGORIES = FACILITY_VERTICALS.filter(
  (v): v is Exclude<FacilityVertical, 'All Verticals'> => v !== 'All Verticals'
);

export function FacilitiesPage({
  activeVertical,
  onVerticalChange,
  onNavigate,
  onInquireFacility,
}: FacilitiesPageProps) {
  const [query, setQuery] = useState('');
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  const countByVertical = useMemo(() => {
    const map = new Map<string, number>();
    FACILITIES.forEach((f) => {
      map.set(f.vertical, (map.get(f.vertical) || 0) + 1);
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACILITIES.filter((item) => {
      const matchesVertical =
        activeVertical === 'All Verticals' || item.vertical === activeVertical;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.vertical.toLowerCase().includes(q) ||
        item.accreditation.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesVertical && matchesQuery;
    });
  }, [activeVertical, query]);

  const groupedSections = useMemo(() => {
    return ORDERED_CATEGORIES.map((category) => ({
      category,
      items: filtered.filter((f) => f.vertical === category),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  return (
    <>
      <PageBanner
        eyebrow="35 Facility Types · 7 Official Verticals"
        title="Healthcare Architecture Across Every Clinical Classification."
        description="Explore ARCHORA’s complete facility matrix (F-01 through F-35), organized across all 7 clinical verticals with statutory Indian and global accreditation alignment from Day 1."
        currentLabel="Facilities"
        onNavigate={onNavigate}
      />

      <section className="py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Search + Count Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-[#7DD3FC] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by facility, code (F-14), or norm (NABL, AERB)..."
                aria-label="Search healthcare facility types"
                className="w-full rounded-xl bg-[#0a1830]/90 border border-sky-200/18 pl-11 pr-4 py-3 text-[14px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#ECC878] transition-colors"
              />
            </div>

            <div className="text-[13.5px] text-slate-300/85 tabular-nums">
              Showing <span className="text-[#ECC878] font-semibold">{filtered.length}</span> of{' '}
              {FACILITIES.length} specialized facility types
            </div>
          </div>

          {/* Filter Verticals with Official Type Counts */}
          <div
            className="mt-5 sm:mt-6 flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-2 pb-1 sm:pb-0"
            role="tablist"
            aria-label="Filter by healthcare vertical"
          >
            {FACILITY_VERTICALS.map((vertical) => {
              const isActive = activeVertical === vertical;
              const count =
                vertical === 'All Verticals'
                  ? FACILITIES.length
                  : countByVertical.get(vertical) || 0;
              return (
                <button
                  key={vertical}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onVerticalChange(vertical)}
                  className={`relative px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isActive
                      ? 'text-[#07101f] border-transparent'
                      : 'text-slate-200 border-sky-200/14 bg-[#0a1830]/80 hover:border-[#38BDF8]/50 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facilities-page-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#F8E5B4] via-[#ECC673] to-[#CC973D] shadow-[0_8px_22px_-8px_rgba(236,200,120,0.55)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{vertical}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#07101f]/75' : 'text-[#7DD3FC]/80'
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grouped Official Sections (Matching archora.in/facilities structure!) */}
          {groupedSections.length === 0 ? (
            <div className="mt-12 glass-panel rounded-2xl p-10 text-center">
              <p className="text-[15px] text-slate-200">
                No facilities match “{query}”. Clear your search or select another vertical.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  onVerticalChange('All Verticals');
                }}
                className="mt-4 inline-flex items-center rounded-full border border-[#ECC878]/50 px-5 py-2 text-[13px] font-semibold text-[#F8E5B4] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-9 sm:mt-12 space-y-10 sm:space-y-16">
              {groupedSections.map((group, gIdx) => {
                const hue = [
                  { badge: 'border-[#38BDF8]/35 bg-[#38BDF8]/14 text-[#7DD3FC]', code: 'text-[#7DD3FC]', dot: 'bg-[#38BDF8]', rule: 'from-[#38BDF8]/40' },
                  { badge: 'border-[#2DD4BF]/35 bg-[#2DD4BF]/14 text-[#5EEAD4]', code: 'text-[#5EEAD4]', dot: 'bg-[#2DD4BF]', rule: 'from-[#2DD4BF]/40' },
                  { badge: 'border-[#ECC878]/35 bg-[#ECC878]/14 text-[#F8E5B4]', code: 'text-[#ECC878]', dot: 'bg-[#ECC878]', rule: 'from-[#ECC878]/40' },
                  { badge: 'border-sky-300/35 bg-sky-400/14 text-sky-200', code: 'text-sky-300', dot: 'bg-sky-300', rule: 'from-sky-300/40' },
                  { badge: 'border-teal-300/35 bg-teal-400/14 text-teal-200', code: 'text-teal-300', dot: 'bg-teal-300', rule: 'from-teal-300/40' },
                  { badge: 'border-amber-300/35 bg-amber-400/14 text-amber-200', code: 'text-amber-300', dot: 'bg-amber-300', rule: 'from-amber-300/40' },
                  { badge: 'border-[#38BDF8]/35 bg-[#38BDF8]/14 text-[#7DD3FC]', code: 'text-[#7DD3FC]', dot: 'bg-[#38BDF8]', rule: 'from-[#38BDF8]/40' },
                ][gIdx % 7];
                return (
                  <div key={group.category} className="space-y-4 sm:space-y-6">
                    {/* Architectural Section Heading + Count + Hairline Rule */}
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                        <h2 className="text-[1.25rem] sm:text-[1.85rem] font-bold tracking-[-0.02em] text-white">
                          {group.category}
                        </h2>
                        <span className={`rounded-full border ${hue.badge} px-2.5 sm:px-3 py-0.5 font-mono text-[11px] sm:text-[11.5px] font-semibold tabular-nums`}>
                          {group.items.length} {group.items.length === 1 ? 'type' : 'types'}
                        </span>
                      </div>
                      <div className={`h-px flex-1 bg-gradient-to-r ${hue.rule} to-transparent hidden sm:block`} />
                    </div>

                    {/* Responsive Cards Grid matching clean horizontal alignment */}
                    <div
                      className={`grid gap-3 sm:gap-4 items-stretch ${
                        group.items.length === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : group.items.length === 4
                            ? 'grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4'
                            : 'grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                      }`}
                    >
                      {group.items.map((facility, idx) => (
                        <motion.article
                          key={facility.code}
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{ duration: 0.35, delay: (idx % 5) * 0.04 }}
                          onClick={() => setSelectedFacility(facility)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedFacility(facility);
                            }
                          }}
                          className="group glass-panel glass-panel-hover rounded-2xl p-4 sm:p-6 h-full flex flex-col justify-between cursor-pointer"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className={`font-mono text-[12px] font-semibold ${hue.code} tabular-nums`}>
                                {facility.code}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-sky-200/50 group-hover:text-[#ECC878] group-hover:translate-x-0.5 transition-all" />
                            </div>

                            <h3 className="mt-4 text-[17.5px] sm:text-[18.5px] font-bold tracking-[-0.015em] text-white group-hover:text-[#F8E5B4] transition-colors leading-[1.28]">
                              {facility.title}
                            </h3>

                            <div className="mt-3 flex items-start gap-2 text-[12px] leading-[1.45] text-slate-200/90">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 rounded-full ${hue.dot} shrink-0`}
                                aria-hidden="true"
                              />
                              <span>{facility.accreditation}</span>
                            </div>
                          </div>

                          <div className="mt-6 pt-3.5 border-t border-sky-200/10 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-300 group-hover:text-[#ECC878] transition-colors">
                              View Details
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 truncate max-w-[110px] text-right">
                              {facility.scale}
                            </span>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Consultation Banner */}
          <div className="mt-10 sm:mt-16 surface-gold-tint rounded-2xl sm:rounded-3xl p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            <div>
              <p className="text-[11.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#ECC878]">
                Custom Clinical Typology
              </p>
              <h3 className="mt-2 text-[1.4rem] sm:text-[1.7rem] font-bold text-white">
                Planning a Multi-Facility Campus or Hybrid Model?
              </h3>
              <p className="mt-1.5 text-[14.5px] text-slate-200/90 max-w-xl">
                Our principals routinely combine hospitals, diagnostic wings, labs, and teaching
                blocks into one unified, accreditation-ready masterplan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Consult Our Principals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <FacilityDetailModal
        facility={selectedFacility}
        onClose={() => setSelectedFacility(null)}
        onInquire={(type) => onInquireFacility(type)}
      />
    </>
  );
}
