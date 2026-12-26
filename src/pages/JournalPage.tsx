import { useState, useMemo, useRef, useEffect } from 'react';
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
    <div className="bg-white">
      <PageBanner
        eyebrow="The ARCHORA Journal"
        title="Technical Briefs on Healthcare Architecture & Compliance."
        description="Practical guides covering hospital master planning, JCI & UK HTM/HBN benchmarks, NABH accreditation, modular OTs, fire safety, licensing workflows, and healing environments."
        currentLabel="Journal"
        onNavigate={onNavigate}
      />

      <section className="band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          {/* Featured Article Spotlight */}
          {featuredArticle && currentPage === 1 && (
            <article
              onClick={() => onReadArticle(featuredArticle)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onReadArticle(featuredArticle);
                }
              }}
              className="group arch-card arch-card-hover overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer mb-10"
            >
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px] border-b lg:border-b-0 lg:border-r border-[#DCE4EF]">
                <JournalCover
                  coverId={featuredArticle.coverId}
                  customImageUrl={featuredArticle.customImageUrl}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#F4F7FB]">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-bold text-[#0F4C9C] uppercase tracking-[0.1em]">
                    Featured
                  </span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                  <span className="font-semibold text-[#334155]">{featuredArticle.category}</span>
                </div>

                <h2 className="mt-3.5 text-[1.6rem] sm:text-[2.05rem] font-bold tracking-[-0.025em] leading-[1.18] text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="mt-3.5 text-[15px] leading-[1.65] text-[#475569]">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0F4C9C]" />
                    {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0F4C9C]" />
                    {featuredArticle.readTime}
                  </span>
                  {featuredArticle.author && (
                    <span className="text-[#0B2545] font-medium">
                      By {featuredArticle.author}
                    </span>
                  )}
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F4C9C]">
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          )}

          {/* Filter & Search Toolbar */}
          <div
            ref={toolbarRef}
            className="scroll-mt-24 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#DCE4EF]"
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
                    className={`px-3.5 py-2 rounded text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#0B2545] border-[#0B2545] text-white'
                        : 'bg-[#F4F7FB] border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#0F4C9C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles, JCI, NABH, OT..."
                aria-label="Search journal articles"
                className="w-full rounded bg-white border border-[#CBD5E1] pl-10 pr-4 py-2 text-[13.5px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filtered.length === 0 ? (
            <div className="mt-10 arch-card p-10 text-center">
              <p className="text-[15px] text-[#334155]">
                No matching journal articles found. Try clearing your filter or search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All Issues');
                  setCurrentPage(1);
                }}
                className="mt-4 btn-outline rounded px-5 py-2 text-[13px] font-semibold cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {paginatedArticles.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => onReadArticle(article)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onReadArticle(article);
                      }
                    }}
                    className="group arch-card arch-card-hover overflow-hidden flex flex-col h-full cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] border-b border-[#DCE4EF]">
                      <JournalCover
                        coverId={article.coverId}
                        customImageUrl={article.customImageUrl}
                        alt={article.imageAlt || article.title}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                          <span className="font-semibold text-[#0F4C9C]">{article.category}</span>
                          <span className="text-[#64748B] tabular-nums">
                            {article.date} · {article.readTime}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-[17px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors leading-[1.34]">
                          {article.title}
                        </h2>

                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569] line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#E6EDF5] flex items-center justify-between gap-3">
                        <span className="text-[11.5px] text-[#64748B] truncate">
                          {article.tags.slice(0, 3).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0F4C9C] shrink-0">
                          <span>Read</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Numbered Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Journal pagination"
                  className="mt-12 pt-8 border-t border-[#DCE4EF] flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <p className="text-[13px] text-[#64748B] tabular-nums">
                    Showing <span className="text-[#0B2545] font-semibold">{rangeStart}–{rangeEnd}</span> of{' '}
                    <span className="text-[#0B2545] font-semibold">{filtered.length}</span> articles · Page{' '}
                    <span className="text-[#0F4C9C] font-semibold">{currentPage}</span> of {totalPages}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="Previous page"
                      className="inline-flex items-center gap-1 h-9 px-3 rounded border border-[#DCE4EF] bg-white text-[13px] font-medium text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    {pageNumbers.map((item, idx) =>
                      item === 'ellipsis' ? (
                        <span
                          key={`ellipsis-${idx}`}
                          aria-hidden="true"
                          className="h-9 min-w-[28px] inline-flex items-center justify-center text-[#94A3B8] font-mono text-[13px]"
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
                          className={`h-9 min-w-[36px] px-2.5 rounded text-[13px] font-mono font-semibold tabular-nums cursor-pointer border ${
                            item === currentPage
                              ? 'bg-[#0B2545] border-[#0B2545] text-white'
                              : 'bg-white border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C]'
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
                      className="inline-flex items-center gap-1 h-9 px-3 rounded border border-[#DCE4EF] bg-white text-[13px] font-medium text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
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
    </div>
  );
}
