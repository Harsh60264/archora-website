import { useState, useMemo } from 'react';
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
    <div className="bg-white">
      <PageBanner
        eyebrow="35 Facility Types · 7 Clinical Verticals"
        title="Healthcare Architecture Across Every Clinical Classification."
        description="Explore ARCHORA’s complete facility matrix (F-01 through F-35), aligned to global benchmarks (JCI, UK HTM/HBN, COHSASA, FGI) and Indian statutory frameworks (NABH, NABL, NMC, AERB)."
        currentLabel="Facilities"
        onNavigate={onNavigate}
      />

      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          {/* Search + Count Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-[#0F4C9C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by facility, code (F-14), or norm (JCI, NABL, AERB)..."
                aria-label="Search healthcare facility types"
                className="w-full rounded bg-white border border-[#CBD5E1] pl-10 pr-4 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]"
              />
            </div>

            <div className="text-[13.5px] text-[#475569] tabular-nums">
              Showing <span className="text-[#0B2545] font-semibold">{filtered.length}</span> of{' '}
              {FACILITIES.length} specialized facility types
            </div>
          </div>

          {/* Filter Verticals */}
          <div
            className="mt-5 flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-2 pb-1 sm:pb-0"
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
                  className={`px-3.5 py-2 rounded text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0B2545] border-[#0B2545] text-white'
                      : 'bg-[#F4F7FB] border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
                  }`}
                >
                  <span>{vertical}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#93C5FD]' : 'text-[#64748B]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grouped Official Sections */}
          {groupedSections.length === 0 ? (
            <div className="mt-12 arch-card p-10 text-center">
              <p className="text-[15px] text-[#334155]">
                No facilities match &ldquo;{query}&rdquo;. Clear your search or select another vertical.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  onVerticalChange('All Verticals');
                }}
                className="mt-4 btn-outline rounded px-5 py-2 text-[13px] font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-14">
              {groupedSections.map((group) => (
                <div key={group.category} className="space-y-5">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#0B2545]">
                    <h2 className="text-[1.3rem] sm:text-[1.6rem] font-bold tracking-[-0.02em] text-[#0B2545]">
                      {group.category}
                    </h2>
                    <span className="font-mono text-[12px] font-semibold text-[#0F4C9C] tabular-nums shrink-0">
                      {group.items.length} {group.items.length === 1 ? 'type' : 'types'}
                    </span>
                  </div>

                  <div
                    className={`grid gap-4 items-stretch ${
                      group.items.length === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : group.items.length === 4
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                    }`}
                  >
                    {group.items.map((facility) => (
                      <article
                        key={facility.code}
                        onClick={() => setSelectedFacility(facility)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedFacility(facility);
                          }
                        }}
                        className="group arch-card arch-card-hover p-5 h-full flex flex-col justify-between cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[12px] font-bold text-[#0F4C9C] tabular-nums">
                              {facility.code}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0F4C9C] group-hover:translate-x-0.5 transition-all" />
                          </div>

                          <h3 className="mt-3.5 text-[16.5px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors leading-snug">
                            {facility.title}
                          </h3>

                          <p className="mt-2.5 text-[12px] leading-[1.5] text-[#475569]">
                            {facility.accreditation}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-[#E6EDF5] flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-semibold text-[#0F4C9C]">
                            View Details
                          </span>
                          <span className="text-[11px] font-mono text-[#64748B] truncate max-w-[110px] text-right">
                            {facility.scale}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Consultation Banner */}
          <div className="mt-14 rounded border border-[#C6D8EC] bg-[#EDF3FA] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F4C9C]">
                Custom Clinical Typology
              </p>
              <h3 className="mt-2 text-[1.4rem] sm:text-[1.65rem] font-bold text-[#0B2545]">
                Planning a Multi-Facility Campus or Hybrid Model?
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#334155] max-w-xl">
                Our principals routinely combine hospitals, diagnostic wings, labs, and teaching
                blocks into one unified, accreditation-ready masterplan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-3.5 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Schedule a Feasibility Call</span>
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
    </div>
  );
}
