import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  X,
  Plus,
  Search,
  ChevronRight,
  ShieldCheck,
  Mail,
  Phone,
} from 'lucide-react';
import {
  WHY_FOUR_PILLARS,
  COMPARISON_ROWS,
  WHO_WE_WORK_WITH,
  FOUNDER_QUOTE,
  FAQ_CATEGORIES,
  WHY_US_FAQS,
  PRIVACY_POLICY_SECTIONS,
  HQ_DETAILS,
  type FaqCategoryId,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';

interface WhyUsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function WhyUsPage({ onNavigate }: WhyUsPageProps) {
  const [kcTab, setKcTab] = useState<'faqs' | 'privacy'>('faqs');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>('general');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(WHY_US_FAQS.map((faq) => [faq.id, true]))
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const groupedFaqs = useMemo(() => {
    return FAQ_CATEGORIES.map((category) => {
      const items = WHY_US_FAQS.filter((faq) => {
        if (faq.category !== category.id) return false;
        if (!normalizedQuery) return true;
        return (
          faq.question.toLowerCase().includes(normalizedQuery) ||
          faq.answer.toLowerCase().includes(normalizedQuery) ||
          category.label.toLowerCase().includes(normalizedQuery)
        );
      });
      return { ...category, items };
    }).filter((group) => group.items.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => groupedFaqs.reduce((acc, g) => acc + g.items.length, 0),
    [groupedFaqs]
  );

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToCategory = (categoryId: FaqCategoryId) => {
    setActiveCategory(categoryId);
    setKcTab('faqs');
    if (normalizedQuery) {
      setSearchQuery('');
    }
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`faq-cat-${categoryId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div className="bg-white">
      {/* 1. Hero / The Four Reasons */}
      <section className="relative pt-[98px] sm:pt-[110px] lg:pt-[122px] pb-14 sm:pb-18 band-navy blueprint-grid-light border-b border-[#163661]">
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-slate-300">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#93C5FD] font-medium">Why Us</span>
          </nav>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                Why ARCHORA
              </p>
              <h1 className="mt-2.5 text-[2.05rem] sm:text-[2.85rem] lg:text-[3.3rem] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                The Four Reasons Specialists Beat Generalists.
              </h1>
            </div>
            <p className="max-w-sm text-[14.5px] leading-[1.65] text-slate-200 lg:text-right">
              Every pillar reflects a deliberate decision about what kind of healthcare architecture
              practice ARCHORA is, and what we choose never to dilute.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_FOUR_PILLARS.map((pillar) => (
              <article key={pillar.number} className="bg-white border border-white/90 rounded-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11.5px] font-mono">
                    <span className="text-[#64748B]">{pillar.number}</span>
                    <span className="text-[#0F4C9C] font-semibold uppercase tracking-[0.08em]">
                      {pillar.label}
                    </span>
                  </div>
                  <div className="mt-5 text-[2.4rem] sm:text-[2.75rem] font-bold leading-none tracking-[-0.04em] text-[#081C38] tabular-nums">
                    {pillar.metric}
                  </div>
                  <div className="mt-4 h-[2px] w-10 bg-[#0F4C9C]" />
                  <h2 className="mt-4 text-[16.5px] font-bold leading-[1.3] text-[#081C38]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-[1.62] text-[#334155]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-slate-200 font-medium">
              Headquartered in Thane (Mumbai MMR) · Global delivery · Healthcare only since founding
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="btn-white inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[13px] font-semibold cursor-pointer shrink-0"
            >
              <span>See Our Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0F4C9C]" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. ARCHORA vs. a General Architect */}
      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                Side-by-Side Comparison
              </p>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.6rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B2545]">
                ARCHORA vs. a General Architect.
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-[1.65] text-[#475569] lg:text-right">
              The practical difference between a specialized hospital architect and a generalist
              learning clinical codes on your budget.
            </p>
          </div>

          {/* Mobile stacked cards */}
          <div className="mt-8 md:hidden space-y-3">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.criterion} className="arch-card overflow-hidden">
                <div className="px-4 py-3 border-b border-[#DCE4EF] bg-[#F4F7FB] text-[14px] font-semibold text-[#0B2545]">
                  {row.criterion}
                </div>
                <div className="divide-y divide-[#E6EDF5]">
                  <div className="px-4 py-3 flex items-center justify-between gap-3 bg-white">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B] shrink-0">
                      General
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[#475569] text-right">
                      <X className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                      {row.generalArchitect}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#EDF3FA]">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F4C9C] shrink-0">
                      ARCHORA
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B2545] text-right">
                      <Check className="w-3.5 h-3.5 text-[#0F4C9C] shrink-0" strokeWidth={2.6} />
                      {row.archora}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet matrix */}
          <div className="mt-10 hidden md:block overflow-hidden rounded border border-[#DCE4EF] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#DCE4EF]">
                    <th className="py-4.5 px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#64748B] bg-[#F8FAFC] w-[42%]">
                      Evaluation Criterion
                    </th>
                    <th className="py-4.5 px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#475569] bg-[#F1F5F9] border-l border-[#DCE4EF] w-[29%]">
                      General Architect
                    </th>
                    <th className="py-4.5 px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white bg-[#0B2545] border-l border-[#0B2545] w-[29%]">
                      ARCHORA
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EDF5]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-4 px-6 text-[14px] font-semibold text-[#0B2545]">
                        {row.criterion}
                      </td>
                      <td className="py-4 px-6 bg-[#F8FAFC] border-l border-[#E6EDF5]">
                        <div className="flex items-center gap-2.5 text-[13.5px] text-[#64748B]">
                          <X className="w-4 h-4 text-[#94A3B8] shrink-0" strokeWidth={2.2} />
                          <span>{row.generalArchitect}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 bg-[#EDF3FA]/65 border-l border-[#DCE4EF]">
                        <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-[#0B2545]">
                          <Check className="w-4 h-4 text-[#0F4C9C] shrink-0" strokeWidth={2.6} />
                          <span>{row.archora}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quote Strip */}
          <div className="mt-8 rounded border border-[#C6D8EC] bg-[#EDF3FA] px-6 py-6 sm:px-9 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <blockquote className="text-[15.5px] sm:text-[17px] leading-[1.55] text-[#0B2545] max-w-2xl">
              &ldquo;A general architect discovers accreditation requirements after construction.{' '}
              <span className="font-semibold text-[#0F4C9C]">
                ARCHORA builds them in from sketch one.&rdquo;
              </span>
            </blockquote>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-[13px] font-semibold cursor-pointer shrink-0"
            >
              <span>Talk to a Specialist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Who We Work With */}
      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                Who We Work With
              </p>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B2545]">
                Built for Every Healthcare Promoter.
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-[1.65] text-[#475569] lg:text-right">
              Whether you are starting from a greenfield plot or upgrading a critical clinical wing,
              every promoter works directly with our senior principals.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_WE_WORK_WITH.map((segment) => (
              <article
                key={segment.title}
                className="arch-card p-6 flex flex-col justify-between min-h-[200px]"
              >
                <div>
                  <h3 className="text-[17px] font-bold text-[#0B2545]">{segment.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
                    {segment.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(segment.route)}
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F4C9C] hover:text-[#0B2545] transition-colors cursor-pointer w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Founder Quote */}
      <section className="band-navy border-b border-[#163861]">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 py-16 sm:py-22 text-center">
          <blockquote className="text-[1.45rem] sm:text-[2rem] lg:text-[2.3rem] font-medium leading-[1.38] tracking-[-0.015em] text-white">
            &ldquo;{FOUNDER_QUOTE.quote}&rdquo;
          </blockquote>
          <div className="mt-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
            {FOUNDER_QUOTE.attribution}
          </div>
        </div>
      </section>

      {/* 5. Knowledge Centre: FAQs + Privacy Policy */}
      <section id="knowledge-centre" className="band-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                Knowledge Centre
              </p>
              <h2 className="mt-2.5 text-[1.9rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B2545]">
                Everything You Need to Know About Healthcare Infrastructure.
              </h2>
            </div>

            <div className="inline-flex items-center rounded border border-[#DCE4EF] bg-[#F4F7FB] p-1 w-fit shrink-0">
              <button
                type="button"
                onClick={() => setKcTab('faqs')}
                className={`px-4 py-2 rounded text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  kcTab === 'faqs'
                    ? 'bg-[#0B2545] text-white'
                    : 'text-[#475569] hover:text-[#0B2545]'
                }`}
              >
                {WHY_US_FAQS.length} FAQs
              </button>
              <button
                type="button"
                onClick={() => setKcTab('privacy')}
                className={`px-4 py-2 rounded text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  kcTab === 'privacy'
                    ? 'bg-[#0B2545] text-white'
                    : 'text-[#475569] hover:text-[#0B2545]'
                }`}
              >
                Privacy Policy
              </button>
            </div>
          </div>

          {kcTab === 'faqs' ? (
            <>
              <div className="mt-8 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  aria-label="Search knowledge centre questions"
                  className="w-full rounded border border-[#CBD5E1] bg-white px-4 py-3 pr-12 text-[14.5px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded text-[#64748B] hover:text-[#0B2545] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0F4C9C]" />
                )}
              </div>

              {normalizedQuery && (
                <p className="mt-3 text-[13px] font-medium text-[#0F4C9C]">
                  Showing {totalMatches} matching {totalMatches === 1 ? 'question' : 'questions'} for
                  &ldquo;{searchQuery.trim()}&rdquo;
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {FAQ_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => scrollToCategory(category.id)}
                      className={`px-3.5 py-2 rounded border text-[12px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#0B2545] bg-[#0B2545] text-white'
                          : 'border-[#DCE4EF] bg-[#F4F7FB] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-9 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
                <aside className="hidden lg:block sticky top-24 space-y-1.5">
                  {FAQ_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category.id;
                    const count = WHY_US_FAQS.filter((f) => f.category === category.id).length;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => scrollToCategory(category.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded border text-[12.5px] font-medium leading-snug flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isActive
                            ? 'border-[#C6D8EC] bg-[#EDF3FA] text-[#0B2545] font-semibold'
                            : 'border-transparent text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0B2545]'
                        }`}
                      >
                        <span>{category.label}</span>
                        <span className="text-[11.5px] font-mono text-[#64748B] shrink-0">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </aside>

                <div className="space-y-12 min-w-0">
                  {groupedFaqs.length === 0 ? (
                    <div className="arch-card p-10 text-center">
                      <p className="text-[16px] font-semibold text-[#0B2545]">
                        No questions matched your search.
                      </p>
                      <p className="mt-2 text-[14px] text-[#64748B]">
                        Try a different keyword or reach out directly to our advisory desk.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="mt-5 btn-primary rounded px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
                      >
                        Reset Search
                      </button>
                    </div>
                  ) : (
                    groupedFaqs.map((group) => (
                      <div key={group.id} id={`faq-cat-${group.id}`} className="scroll-mt-24">
                        <div className="pb-3 border-b border-[#0B2545]">
                          <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                            {group.label}
                          </h3>
                        </div>

                        <div className="divide-y divide-[#DCE4EF]">
                          {group.items.map((faq) => {
                            const isOpen = !!openFaqIds[faq.id] || !!normalizedQuery;
                            return (
                              <div key={faq.id} className="py-5">
                                <button
                                  type="button"
                                  onClick={() => toggleFaq(faq.id)}
                                  aria-expanded={isOpen}
                                  className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                                >
                                  <span className="text-[15.5px] sm:text-[16px] font-semibold leading-[1.42] text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors">
                                    {faq.question}
                                  </span>
                                  <span
                                    className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded border shrink-0 transition-transform duration-200 ${
                                      isOpen
                                        ? 'rotate-45 border-[#0F4C9C] bg-[#EDF3FA] text-[#0F4C9C]'
                                        : 'border-[#CBD5E1] text-[#64748B]'
                                    }`}
                                  >
                                    <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
                                  </span>
                                </button>
                                {isOpen && (
                                  <p className="pt-3 pr-2 sm:pr-10 text-[14.5px] leading-[1.72] text-[#475569]">
                                    {faq.answer}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-4 rounded border border-[#DCE4EF] bg-[#F4F7FB] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-[13.5px] text-[#334155]">
                            Still have questions?
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate('/contact')}
                            className="btn-outline inline-flex items-center justify-center gap-2 rounded px-4 py-2 text-[12.5px] font-semibold cursor-pointer w-fit"
                          >
                            <span>Talk to Our Team</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="mt-8 arch-card p-6 sm:p-10 max-w-4xl">
              <div className="flex items-center gap-3 pb-5 border-b border-[#DCE4EF]">
                <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[19px] font-bold text-[#0B2545]">Privacy Policy</h3>
                  <p className="text-[12.5px] text-[#64748B]">
                    ARCHORA Healthcare Architecture · Thane, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                {PRIVACY_POLICY_SECTIONS.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-[15.5px] font-bold text-[#0B2545]">{section.title}</h4>
                    <p className="mt-2 text-[14.5px] leading-[1.72] text-[#475569]">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center gap-4 text-[13.5px]">
                <a
                  href={`mailto:${HQ_DETAILS.email}`}
                  className="inline-flex items-center gap-2 text-[#0F4C9C] hover:text-[#0B2545] font-medium"
                >
                  <Mail className="w-4 h-4" />
                  <span>{HQ_DETAILS.email}</span>
                </a>
                <a
                  href={HQ_DETAILS.phoneHref}
                  className="inline-flex items-center gap-2 text-[#0F4C9C] hover:text-[#0B2545] font-medium"
                >
                  <Phone className="w-4 h-4" />
                  <span>{HQ_DETAILS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
