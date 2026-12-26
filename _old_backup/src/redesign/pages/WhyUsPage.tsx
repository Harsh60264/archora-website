import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const PILLAR_METRIC_STYLES = [
  'text-teal-gradient',
  'text-white',
  'text-azure-gradient',
  'text-gold-gradient',
];

const PILLAR_BAR_STYLES = [
  'from-[#5EEAD4] to-[#2DD4BF]/25',
  'from-sky-100/90 to-sky-300/20',
  'from-[#7DD3FC] to-[#0EA5E9]/25',
  'from-[#ECC878] to-[#C9963E]/25',
];

const SEGMENT_TOP_BARS = [
  'from-[#2DD4BF]/85 via-[#38BDF8]/65 to-transparent',
  'from-[#38BDF8]/85 via-[#ECC878]/55 to-transparent',
  'from-[#ECC878]/85 via-[#2DD4BF]/55 to-transparent',
  'from-[#7DD3FC]/85 via-[#2DD4BF]/55 to-transparent',
  'from-[#5EEAD4]/85 via-[#ECC878]/55 to-transparent',
  'from-[#ECC878]/85 via-[#38BDF8]/60 to-transparent',
];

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
    <>
      {/* 1. Hero / The Four Reasons */}
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-18 lg:pt-32 lg:pb-24 band-sapphire overflow-x-clip border-b border-sky-200/12">
        <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-45" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#ECC878]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Compact Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] font-medium text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#ECC878] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#7DD3FC]">Why Us</span>
          </nav>

          {/* Header Split */}
          <div className="mt-7 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-sky-200/12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11.5px] sm:text-[12px] font-semibold tracking-[0.2em] text-[#5EEAD4] uppercase">
                <span className="inline-block h-[1.5px] w-7 bg-[#5EEAD4]/80" />
                <span>Why ARCHORA</span>
              </div>
              <h1 className="mt-3 text-[2.05rem] sm:text-[2.9rem] lg:text-[3.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                The Four Reasons
                <span className="block italic font-normal text-teal-gradient mt-1">
                  Specialists Beat Generalists.
                </span>
              </h1>
            </div>
            <p className="max-w-sm text-[14px] sm:text-[15px] leading-[1.68] text-slate-300/90 lg:text-right">
              Every pillar reflects a decision we made about what kind of company ARCHORA would be,
              and what it would never be.
            </p>
          </div>

          {/* 4 Pillar Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WHY_FOUR_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
              >
                <span className="self-end text-[11.5px] font-mono text-slate-400/80">
                  {pillar.number}
                </span>
                <div className="mt-1">
                  <div
                    className={`text-[2.85rem] sm:text-[3.25rem] font-bold leading-none tracking-[-0.04em] ${PILLAR_METRIC_STYLES[idx]}`}
                  >
                    {pillar.metric}
                  </div>
                  <div className="mt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#7DD3FC]">
                    {pillar.label}
                  </div>
                  <div
                    className={`mt-4 h-[2px] w-10 rounded-full bg-gradient-to-r ${PILLAR_BAR_STYLES[idx]}`}
                  />
                  <h2 className="mt-5 text-[16.5px] font-bold leading-[1.32] text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.68] text-slate-300/90">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom strip */}
          <div className="mt-8 sm:mt-10 pt-6 border-t border-sky-200/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12.5px] sm:text-[13px] text-slate-400 font-medium tracking-[0.02em]">
              Headquartered in Thane · Global delivery · Healthcare only since founding
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5EEAD4]/40 bg-[#0d223f]/80 hover:border-[#ECC878]/70 hover:bg-[#143054] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] hover:text-[#FAF0D4] transition-colors cursor-pointer shrink-0"
            >
              <span>See Our Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. ARCHORA vs. a General Architect */}
      <section className="py-14 sm:py-20 lg:py-24 band-twilight border-b border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.18em] text-[#ECC878] uppercase">
                Side-by-Side Comparison
              </p>
              <h2 className="mt-2.5 text-[2rem] sm:text-[2.75rem] lg:text-[3.1rem] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                ARCHORA vs.
                <span className="block italic font-normal text-gold-gradient mt-0.5">
                  a General Architect.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-[14px] sm:text-[15px] leading-[1.65] text-slate-300/90 lg:text-right">
              The difference between a specialist and a generalist learning on your project, and
              your budget.
            </p>
          </div>

          {/* Mobile stacked cards */}
          <div className="mt-8 md:hidden space-y-3">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.criterion} className="glass-panel rounded-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-sky-200/12 bg-[#0b1c36]/80 text-[14px] font-semibold text-white">
                  {row.criterion}
                </div>
                <div className="grid grid-cols-1 divide-y divide-sky-200/10">
                  <div className="px-4 py-3 flex items-center justify-between gap-3 bg-rose-950/25">
                    <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-rose-300/90 shrink-0">
                      General Architect
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-rose-200 text-right">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 shrink-0">
                        <X className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </span>
                      {row.generalArchitect}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-3 bg-gradient-to-r from-[#0284c7]/20 to-[#2DD4BF]/12">
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-[#7DD3FC] shrink-0">
                      ARCHORA
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white text-right">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2DD4BF]/25 border border-[#5EEAD4]/60 text-[#5EEAD4] shrink-0">
                        <Check className="w-2.5 h-2.5" strokeWidth={2.6} />
                      </span>
                      {row.archora}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet matrix */}
          <div className="mt-10 hidden md:block glass-panel rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-sky-200/14">
                    <th className="py-5 px-7 text-[11.5px] font-mono uppercase tracking-[0.14em] text-slate-400 w-[44%]">
                      Evaluation Criterion
                    </th>
                    <th className="py-5 px-6 text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-rose-100 w-[28%] bg-gradient-to-r from-[#991b1b]/80 to-[#b91c1c]/80 border-l border-rose-400/25">
                      General Architect
                    </th>
                    <th className="py-5 px-6 text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-white w-[28%] bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9] border-l border-sky-300/35">
                      ARCHORA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.criterion}
                      className="border-b border-sky-200/10 last:border-b-0 transition-colors hover:bg-sky-200/[0.03]"
                    >
                      <td className="py-5 px-7 text-[14.5px] font-medium text-slate-100">
                        {row.criterion}
                      </td>
                      <td className="py-5 px-6 bg-rose-950/[0.2] border-l border-rose-400/12">
                        <div className="flex items-center gap-2.5 text-[14px] text-rose-200/90">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 shrink-0">
                            <X className="w-3 h-3" strokeWidth={2.5} />
                          </span>
                          <span>{row.generalArchitect}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 bg-gradient-to-r from-[#0ea5e9]/[0.12] to-[#2DD4BF]/[0.08] border-l border-sky-300/20">
                        <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2DD4BF]/25 border border-[#5EEAD4]/60 text-[#5EEAD4] shrink-0">
                            <Check className="w-3 h-3" strokeWidth={2.6} />
                          </span>
                          <span>{row.archora}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Specialist Quote Banner */}
          <div className="mt-7 sm:mt-8 surface-gold-tint rounded-2xl border px-6 py-6 sm:px-9 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <blockquote className="text-[15.5px] sm:text-[17.5px] italic leading-[1.55] text-slate-100 max-w-2xl">
              &ldquo;A general architect discovers NABH requirements after construction.
              <span className="block sm:inline text-[#FAF0D4] font-medium">
                {' '}
                ARCHORA builds them in from sketch one.&rdquo;
              </span>
            </blockquote>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.12em] cursor-pointer shrink-0"
            >
              <span>Talk to a Specialist</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Who We Work With */}
      <section className="py-14 sm:py-20 lg:py-24 band-clinical border-b border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 text-[11.5px] sm:text-[12px] font-semibold tracking-[0.2em] text-[#5EEAD4] uppercase">
                <span className="inline-block h-[1.5px] w-7 bg-[#5EEAD4]/80" />
                <span>Who We Work With</span>
              </div>
              <h2 className="mt-3 text-[2rem] sm:text-[2.75rem] lg:text-[3.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Built for Every
                <span className="block italic font-normal text-azure-gradient mt-1">
                  Healthcare Promoter.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-[14px] sm:text-[15px] leading-[1.65] text-slate-300/90 lg:text-right">
              Whether you&apos;re starting from scratch or need specialist expertise at a critical
              stage, same depth, every client.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_WE_WORK_WITH.map((segment, idx) => (
              <motion.article
                key={segment.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="group glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[210px]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${SEGMENT_TOP_BARS[idx]}`}
                />
                <div>
                  <h3 className="text-[17.5px] font-bold text-white tracking-[-0.01em] group-hover:text-[#FAF0D4] transition-colors">
                    {segment.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.68] text-slate-300/90">
                    {segment.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(segment.route)}
                  className="mt-6 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4] hover:text-[#ECC878] transition-colors cursor-pointer w-fit"
                >
                  <span className="inline-block h-[1px] w-4 bg-current" />
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Founder Quote */}
      <section className="relative py-16 sm:py-22 lg:py-28 band-gold-cta border-b border-sky-200/12 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cad-grid-fine opacity-25" />
        <div className="relative mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10 text-center">
          <div className="mx-auto mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-[#ECC878]/35 bg-[#ECC878]/10 text-[#ECC878] shadow-[0_0_24px_-4px_rgba(236,200,120,0.45)]">
            <Plus className="w-5 h-5" strokeWidth={2.8} />
          </div>
          <blockquote className="text-[1.45rem] sm:text-[2.1rem] lg:text-[2.45rem] italic font-medium leading-[1.36] tracking-[-0.015em] text-white">
            &ldquo;{FOUNDER_QUOTE.quote}&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4 text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.18em] text-[#7DD3FC]">
            <span className="h-[1px] w-8 sm:w-12 bg-[#7DD3FC]/40" />
            <span>{FOUNDER_QUOTE.attribution}</span>
            <span className="h-[1px] w-8 sm:w-12 bg-[#7DD3FC]/40" />
          </div>
        </div>
      </section>

      {/* 5. Knowledge Centre — FAQs + Privacy Policy */}
      <section id="knowledge-centre" className="py-14 sm:py-20 lg:py-24 band-sapphire">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Header & Tab Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 text-[11.5px] sm:text-[12px] font-semibold tracking-[0.2em] text-[#5EEAD4] uppercase">
                <span className="inline-block h-[1.5px] w-7 bg-[#5EEAD4]/80" />
                <span>Knowledge Centre</span>
              </div>
              <h2 className="mt-3 text-[1.9rem] sm:text-[2.65rem] lg:text-[3rem] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                Everything You Need to Know
                <span className="block italic font-normal text-teal-gradient mt-1">
                  About Healthcare Infrastructure.
                </span>
              </h2>
            </div>

            <div className="inline-flex items-center rounded-xl border border-sky-200/18 bg-[#0b1c36]/80 p-1 w-fit shrink-0">
              <button
                type="button"
                onClick={() => setKcTab('faqs')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  kcTab === 'faqs'
                    ? 'btn-azure'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {WHY_US_FAQS.length} FAQs
              </button>
              <button
                type="button"
                onClick={() => setKcTab('privacy')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  kcTab === 'privacy'
                    ? 'btn-azure'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Privacy Policy
              </button>
            </div>
          </div>

          {kcTab === 'faqs' ? (
            <>
              {/* Search Bar */}
              <div className="mt-8 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  aria-label="Search knowledge centre questions"
                  className="w-full rounded-xl border border-sky-200/20 bg-[#0b1a33]/85 px-5 py-3.5 pr-12 text-[14.5px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#5EEAD4]/60 focus:ring-2 focus:ring-[#38BDF8]/20 transition-all"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7DD3FC]" />
                )}
              </div>

              {normalizedQuery && (
                <p className="mt-3 text-[12.5px] font-mono text-[#7DD3FC]">
                  Showing {totalMatches} matching {totalMatches === 1 ? 'question' : 'questions'} for
                  &ldquo;{searchQuery.trim()}&rdquo;
                </p>
              )}

              {/* Horizontal Category Jump Bar */}
              <div className="mt-5 flex flex-wrap gap-2">
                {FAQ_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => scrollToCategory(category.id)}
                      className={`px-3.5 py-2 rounded-lg border text-[11px] font-mono uppercase tracking-[0.11em] transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#5EEAD4]/60 bg-[#2DD4BF]/15 text-[#ccfbf1]'
                          : 'border-sky-200/18 bg-[#0b1c36]/60 text-slate-300 hover:border-[#7DD3FC]/45 hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Sticky Sidebar + Grouped FAQs */}
              <div className="mt-9 grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
                {/* Desktop Sticky Category Index */}
                <aside className="hidden lg:block sticky top-28 space-y-1.5">
                  {FAQ_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category.id;
                    const count = WHY_US_FAQS.filter((f) => f.category === category.id).length;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => scrollToCategory(category.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-[11.5px] font-mono uppercase tracking-[0.1em] leading-[1.45] flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#38BDF8]/55 bg-gradient-to-r from-[#0ea5e9]/18 to-[#2DD4BF]/10 text-white'
                            : 'border-sky-200/12 bg-[#0b1b33]/55 text-slate-400 hover:text-slate-100 hover:border-sky-200/28'
                        }`}
                      >
                        <span>{category.label}</span>
                        <span
                          className={`text-[10.5px] shrink-0 ${
                            isActive ? 'text-[#5EEAD4]' : 'text-slate-500'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </aside>

                {/* Grouped Accordion Content */}
                <div className="space-y-12 min-w-0">
                  {groupedFaqs.length === 0 ? (
                    <div className="glass-panel rounded-2xl p-10 text-center">
                      <p className="text-[16px] font-semibold text-white">
                        No questions matched your search.
                      </p>
                      <p className="mt-2 text-[14px] text-slate-400">
                        Try a different keyword or reach out directly to our advisory desk.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="mt-5 btn-azure rounded-full px-6 py-2.5 text-[12.5px] font-semibold cursor-pointer"
                      >
                        Reset Search
                      </button>
                    </div>
                  ) : (
                    groupedFaqs.map((group) => (
                      <div
                        key={group.id}
                        id={`faq-cat-${group.id}`}
                        className="scroll-mt-28"
                      >
                        <div className="flex items-center gap-3 pb-3.5 border-b border-sky-200/16">
                          <span className="inline-block h-[1.5px] w-6 bg-[#5EEAD4]/85" />
                          <h3 className="text-[11.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5EEAD4]">
                            {group.label}
                          </h3>
                        </div>

                        <div className="divide-y divide-sky-200/12">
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
                                  <span
                                    className={`text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.42] transition-colors ${
                                      isOpen
                                        ? 'text-[#7DD3FC]'
                                        : 'text-white group-hover:text-[#ECC878]'
                                    }`}
                                  >
                                    {faq.question}
                                  </span>
                                  <span
                                    className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border shrink-0 transition-all duration-200 ${
                                      isOpen
                                        ? 'rotate-45 border-[#5EEAD4]/55 bg-[#2DD4BF]/15 text-[#5EEAD4]'
                                        : 'border-sky-200/20 text-slate-400 group-hover:border-[#ECC878]/50 group-hover:text-[#ECC878]'
                                    }`}
                                  >
                                    <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
                                  </span>
                                </button>

                                <AnimatePresence initial={false}>
                                  {isOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.22 }}
                                      className="overflow-hidden"
                                    >
                                      <p className="pt-3 pr-2 sm:pr-10 text-[14px] sm:text-[14.5px] leading-[1.72] text-slate-300/95">
                                        {faq.answer}
                                      </p>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>

                        {/* Section Inline Help Bar */}
                        <div className="mt-4 rounded-xl border border-sky-200/16 bg-[#0c1f3a]/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-[13.5px] text-slate-300">
                            Still have questions?
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate('/contact')}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#0b2342] hover:border-[#ECC878]/70 hover:bg-[#133258] px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] hover:text-[#FAF0D4] transition-colors cursor-pointer w-fit"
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
            /* Privacy Policy Tab */
            <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-10 max-w-4xl">
              <div className="flex items-center gap-3 pb-5 border-b border-sky-200/14">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2DD4BF]/15 border border-[#5EEAD4]/40 text-[#5EEAD4]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[19px] font-bold text-white">Privacy Policy</h3>
                  <p className="text-[12.5px] font-mono text-slate-400">
                    ARCHORA Healthcare Infrastructure · Thane, Maharashtra
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                {PRIVACY_POLICY_SECTIONS.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-[15.5px] font-semibold text-[#FAF0D4]">
                      {section.title}
                    </h4>
                    <p className="mt-2 text-[14px] sm:text-[14.5px] leading-[1.72] text-slate-300/90">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-sky-200/14 flex flex-col sm:flex-row sm:items-center gap-4 text-[13.5px]">
                <a
                  href={`mailto:${HQ_DETAILS.email}`}
                  className="inline-flex items-center gap-2 text-[#7DD3FC] hover:text-[#ECC878] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{HQ_DETAILS.email}</span>
                </a>
                <a
                  href={HQ_DETAILS.phoneHref}
                  className="inline-flex items-center gap-2 text-[#7DD3FC] hover:text-[#ECC878] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{HQ_DETAILS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
