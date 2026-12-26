import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import type { JournalArticle } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { JournalCover } from '../components/MediaCrops';

interface JournalPageProps {
  articles: JournalArticle[];
  onNavigate: (route: PageRoute) => void;
  onReadArticle: (article: JournalArticle) => void;
}

const ARTICLES_PER_PAGE = 6;

function buildPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function JournalPage({ articles, onNavigate, onReadArticle }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Issues');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const published = useMemo(
    () => articles.filter((a) => a.status !== 'draft'),
    [articles]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(published.map((a) => a.category)));
    return ['All Issues', ...unique];
  }, [published]);

  const featuredArticle = useMemo(() => {
    if (selectedCategory !== 'All Issues' || query.trim()) return null;
    return published.find((a) => a.featured) ?? published[0] ?? null;
  }, [published, selectedCategory, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((article) => {
      if (featuredArticle && article.id === featuredArticle.id) return false;
      const matchesCat =
        selectedCategory === 'All Issues' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        (article.author || '').toLowerCase().includes(q) ||
        (article.focusKeyword || '').toLowerCase().includes(q) ||
        (article.slug || '').toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q)) ||
        (article.metaKeywords || []).some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [published, selectedCategory, query, featuredArticle]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));

  // Clamp page safely if articles are deleted or filters narrow results
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * ARTICLES_PER_PAGE;
    return filtered.slice(start, start + ARTICLES_PER_PAGE);
  }, [filtered, currentPage]);

  const pageNumbers = useMemo(
    () => buildPageNumbers(currentPage, totalPages),
    [currentPage, totalPages]
  );

  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * ARTICLES_PER_PAGE + 1;
  const rangeEnd = Math.min(currentPage * ARTICLES_PER_PAGE, filtered.length);

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    if (next === currentPage) return;
    setCurrentPage(next);
    toolbarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageBanner
        eyebrow="The ARCHORA Journal"
        title="Insights on Healthcare Architecture & Compliance."
        description="Real field guides covering hospital master planning, Day-1 NABH accreditation, modular OTs, NBC 2016 fire safety, licensing workflows, and biophilic patient recovery."
        currentLabel="Journal"
        onNavigate={onNavigate}
      />

      <section className="py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {/* Featured Article Spotlight (shown on Page 1 of All Issues) */}
          {featuredArticle && currentPage === 1 && (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => onReadArticle(featuredArticle)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onReadArticle(featuredArticle);
                }
              }}
              className="group surface-azure-tint glass-panel-hover rounded-2xl sm:rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer mb-8 sm:mb-12"
            >
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[390px] border-b lg:border-b-0 lg:border-r border-sky-200/15">
                <JournalCover
                  coverId={featuredArticle.coverId}
                  customImageUrl={featuredArticle.customImageUrl}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-5 sm:p-9 lg:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-semibold text-[#ECC878] uppercase tracking-[0.14em]">
                    Featured
                  </span>
                  <span className="text-sky-200/40" aria-hidden="true">·</span>
                  <span className="font-semibold text-[#5EEAD4]">{featuredArticle.category}</span>
                </div>

                <h2 className="mt-4 text-[1.6rem] sm:text-[2.1rem] font-bold tracking-[-0.025em] leading-[1.18] text-white group-hover:text-[#F8E5B4] transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="mt-4 text-[15px] leading-[1.65] text-slate-200/90">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-slate-300/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#ECC878]" />
                    {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#7DD3FC]" />
                    {featuredArticle.readTime}
                  </span>
                  {featuredArticle.author && (
                    <span className="text-white font-medium">
                      By {featuredArticle.author}
                    </span>
                  )}
                </div>

                <div className="mt-7 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#ECC878]">
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          )}

          {/* Filter & Search Toolbar */}
          <div
            ref={toolbarRef}
            className="scroll-mt-24 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4"
          >
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F8E5B4] via-[#ECC673] to-[#CC973D] border-[#ECC878] text-[#07101f] shadow-[0_8px_20px_-8px_rgba(236,200,120,0.5)]'
                        : 'bg-[#0a1830]/85 border-sky-200/15 text-slate-200 hover:border-[#38BDF8]/50 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#7DD3FC] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles, NABH, OT..."
                aria-label="Search journal articles"
                className="w-full rounded-xl bg-[#0a1830]/90 border border-sky-200/18 pl-10 pr-4 py-2.5 text-[13.5px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#ECC878]"
              />
            </div>
          </div>

          {/* Articles Grid with Real Images */}
          {filtered.length === 0 ? (
            <div className="mt-10 glass-panel rounded-2xl p-10 text-center">
              <p className="text-[15px] text-slate-200">
                No matching journal articles found. Try clearing your filter or search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All Issues');
                  setCurrentPage(1);
                }}
                className="mt-4 rounded-full border border-[#ECC878]/50 px-5 py-2 text-[13px] font-semibold text-[#F8E5B4] cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              <div className="mt-7 sm:mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
                {paginatedArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                    onClick={() => onReadArticle(article)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onReadArticle(article);
                      }
                    }}
                    className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] border-b border-sky-200/12">
                      <JournalCover
                        coverId={article.coverId}
                        customImageUrl={article.customImageUrl}
                        alt={article.imageAlt || article.title}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                          <span className="font-semibold text-[#5EEAD4]">{article.category}</span>
                          <span className="text-slate-300/80 tabular-nums">
                            {article.date} · {article.readTime}
                          </span>
                        </div>

                        <h2 className="mt-3 text-[18px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors leading-[1.34]">
                          {article.title}
                        </h2>

                        <p className="mt-2.5 text-[13.5px] leading-[1.6] text-slate-300/90 line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-sky-200/10 flex items-center justify-between gap-3">
                        <span className="text-[11.5px] text-sky-200/70 truncate">
                          {article.tags.slice(0, 3).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#ECC878] shrink-0">
                          <span>Read</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Numbered Pagination (1, 2, 3...) */}
              {totalPages > 1 && (
                <nav
                  aria-label="Journal pagination"
                  className="mt-9 sm:mt-12 pt-6 sm:pt-8 border-t border-sky-200/12 flex flex-col sm:flex-row items-center justify-between gap-3.5 sm:gap-4"
                >
                  <p className="text-[13px] text-slate-300/85 tabular-nums">
                    Showing{' '}
                    <span className="text-white font-semibold">
                      {rangeStart}–{rangeEnd}
                    </span>{' '}
                    of <span className="text-white font-semibold">{filtered.length}</span> articles
                    <span className="text-sky-200/40 mx-2" aria-hidden="true">·</span>
                    Page <span className="text-[#ECC878] font-semibold">{currentPage}</span> of{' '}
                    {totalPages}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="Previous page"
                      className="inline-flex items-center gap-1 h-10 px-3.5 rounded-xl border border-sky-200/16 bg-[#0a1830]/85 text-[13px] font-medium text-slate-200 hover:border-[#ECC878]/55 hover:text-[#F8E5B4] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    {pageNumbers.map((item, idx) =>
                      item === 'ellipsis' ? (
                        <span
                          key={`ellipsis-${idx}`}
                          aria-hidden="true"
                          className="h-10 min-w-[32px] inline-flex items-center justify-center text-sky-200/50 font-mono text-[13px] select-none"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handlePageChange(item)}
                          aria-label={`Page ${item}`}
                          aria-current={item === currentPage ? 'page' : undefined}
                          className={`h-10 min-w-[40px] px-3 rounded-xl text-[13.5px] font-mono font-semibold tabular-nums transition-all cursor-pointer border ${
                            item === currentPage
                              ? 'bg-gradient-to-r from-[#F8E5B4] via-[#ECC673] to-[#CC973D] border-[#ECC878] text-[#07101f] shadow-[0_0_22px_-6px_rgba(236,200,120,0.65)]'
                              : 'bg-[#0a1830]/85 border-sky-200/16 text-slate-200 hover:border-[#38BDF8]/55 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      aria-label="Next page"
                      className="inline-flex items-center gap-1 h-10 px-3.5 rounded-xl border border-sky-200/16 bg-[#0a1830]/85 text-[13px] font-medium text-slate-200 hover:border-[#ECC878]/55 hover:text-[#F8E5B4] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
