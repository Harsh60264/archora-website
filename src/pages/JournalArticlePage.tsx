import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Check,
  Link2,
  Plus,
  Minus,
  User,
  MessageSquare,
  List,
  ChevronDown,
} from 'lucide-react';
import { HQ_DETAILS, type JournalArticle } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { JournalCover } from '../components/MediaCrops';
import { ArticleSectionContent } from '../components/ArticleSectionContent';

interface JournalArticlePageProps {
  article: JournalArticle;
  allArticles: JournalArticle[];
  onBackToJournal: () => void;
  onSelectArticle: (article: JournalArticle) => void;
  onNavigate: (route: PageRoute) => void;
}

interface ArticleFaq {
  question: string;
  answer: string;
}

function setMetaAttr(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function buildArticleFaqs(article: JournalArticle): ArticleFaq[] {
  const cat = article.category.toLowerCase();
  const focus = article.focusKeyword?.trim() || article.tags[0] || article.category;

  if (cat.includes('modular ot') || cat.includes('ot')) {
    return [
      {
        question: 'What air pressure and ISO class are required for JCI, HTM 03-01, and NABH operating theatres?',
        answer:
          'Operating theatres aligned to JCI, HTM 03-01, and NABH typically maintain positive pressure differentials of +5 Pa to +15 Pa relative to adjoining zones, HEPA filtration (ISO Class 5 over the sterile field), and 20–25 air changes per hour with dedicated AHUs.',
      },
      {
        question: 'Can existing hospitals retrofit a modular OT inside an old RCC floorplate?',
        answer:
          'Yes, provided slab-to-slab clear height can accommodate insulated AHU ducts, laminar plenum, and suspended surgical pendants (ideally 3.8m+ clear height). A structural & MEP feasibility audit confirms exact retrofit scope before execution.',
      },
      {
        question: 'How does ARCHORA coordinate digital OT integration during architecture design?',
        answer:
          'All PACS monitors, medical gas outlets, surgical boom anchoring plates, wall-flush glass view panels, and UPS conduits are pre-routed in BIM before stainless-steel or antimicrobial wall panels are fabricated.',
      },
    ];
  }

  if (cat.includes('compliance') || cat.includes('license')) {
    return [
      {
        question: 'What does Day-1 JCI, HTM/HBN & NABH compliance mean during hospital design?',
        answer:
          'Instead of modifying corridors, fire stairs, or CSSD loops after construction, Day-1 compliance builds clean/dirty segregation, fire egress, Biomedical Waste, PCPNDT, and AERB shielding norms directly into schematic drawings.',
      },
      {
        question: 'Which major approvals are required before commissioning a hospital in India?',
        answer:
          'Typical clearances span land-use/municipal sanction, Provisional & Final Fire NOC, State Pollution Control Board (BMW & STP), Clinical Establishment Registration, Lift & DG approvals, AERB layout approval for radiology, and optional NABH/NABL accreditation.',
      },
      {
        question: 'How early should healthcare architects be engaged before purchasing land?',
        answer:
          'Engaging a specialist healthcare architect prior to land closure prevents costly plot-shape, approach-road width, FSI, and fire-tender turning-radius disqualifications that can delay licensing by months.',
      },
    ];
  }

  if (cat.includes('radiation') || cat.includes('diagnostic')) {
    return [
      {
        question: 'Why is radiation shielding approval critical before RCC pouring?',
        answer:
          'CT, Cath Lab, X-Ray, and linear accelerator bunkers require calibrated concrete density, lead-lined doors, and baffled entry mazes. Correcting shielding shortfalls after slab casting is extremely expensive and halts commissioning.',
      },
      {
        question: 'How is a 3T MRI suite isolated from external interference?',
        answer:
          'A dedicated RF Faraday cage, non-ferrous reinforcement near the 5-gauss containment boundary, quench pipe routing to exterior atmosphere, and vibration-damped flooring protect both diagnostic accuracy and patient safety.',
      },
      {
        question: 'Can diagnostic centres and ISO 15189 / NABL pathology labs operate under one workflow?',
        answer:
          'Yes. Single-level accessioning, segregated sample-transfer pass-boxes, negative-pressure microbiology rooms, and clean-waiting separations optimize turnaround times and support ISO 15189 audits.',
      },
    ];
  }

  return [
    {
      question: `Why is specialized healthcare architecture important for ${focus}?`,
      answer:
        'Hospitals are complex clinical machines disguised as buildings. Specialized healthcare architects engineer clean-to-dirty segregation, rapid emergency transit, HVAC pressure cascades, and statutory norms simultaneously, preventing costly redesigns and audit failures.',
    },
    {
      question: 'Does ARCHORA collaborate with local Architects of Record outside India?',
      answer:
        'Yes. Across Africa, the Gulf, and international markets, ARCHORA delivers specialist hospital planning, clinical zoning, MEP schematics, and BIM packages remotely while coordinating directly with your registered local Architect of Record (AoR).',
    },
    {
      question: 'What is single-window turnkey hospital execution in India?',
      answer:
        'In India, ARCHORA partners extend architecture and MEP planning directly into civil construction, modular OT/ICU installation, medical equipment procurement, statutory licensing, and commissioning.',
    },
  ];
}

function getSectionSlug(heading: string, idx: number): string {
  const clean = heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return clean || `section-${idx + 1}`;
}

export function JournalArticlePage({
  article,
  allArticles,
  onBackToJournal,
  onSelectArticle,
  onNavigate,
}: JournalArticlePageProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const publishedArticles = useMemo(
    () => allArticles.filter((a) => a.status !== 'draft'),
    [allArticles]
  );

  const moreArticles = useMemo(() => {
    const others = publishedArticles.filter((a) => a.id !== article.id);
    const sameCat = others.filter((a) => a.category === article.category);
    const diffCat = others.filter((a) => a.category !== article.category);
    return [...sameCat, ...diffCat].slice(0, 3);
  }, [publishedArticles, article.id, article.category]);

  const { prevArticle, nextArticle } = useMemo(() => {
    const idx = publishedArticles.findIndex((a) => a.id === article.id);
    if (idx === -1) return { prevArticle: null, nextArticle: null };
    return {
      prevArticle: idx > 0 ? publishedArticles[idx - 1] : null,
      nextArticle: idx < publishedArticles.length - 1 ? publishedArticles[idx + 1] : null,
    };
  }, [publishedArticles, article.id]);

  const tocItems = useMemo(
    () =>
      article.sections.map((sec, idx) => ({
        id: getSectionSlug(sec.heading, idx),
        heading: sec.heading,
        num: String(idx + 1).padStart(2, '0'),
      })),
    [article.sections]
  );

  const faqs = useMemo(() => buildArticleFaqs(article), [article]);

  useEffect(() => {
    setOpenFaq(0);
    setMobileTocOpen(false);
    setActiveSectionId(tocItems[0]?.id || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id, tocItems]);

  useEffect(() => {
    const prevTitle = document.title;
    const prevDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
    const prevKw = document.querySelector('meta[name="keywords"]')?.getAttribute('content') || '';
    const prevOgTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '';
    const prevOgDesc = document.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonicalEl?.getAttribute('href') || '';

    const seoTitle = article.metaTitle?.trim() || `${article.title} | ARCHORA Journal`;
    const seoDesc = article.metaDescription?.trim() || article.excerpt;
    const seoKw = (article.metaKeywords?.length ? article.metaKeywords : article.tags).join(', ');
    const seoCanonical =
      article.canonicalUrl?.trim() ||
      `https://www.archora.in/journal/${article.slug || article.id}`;

    document.title = seoTitle;
    setMetaAttr('name', 'description', seoDesc);
    setMetaAttr('name', 'keywords', seoKw);
    setMetaAttr('property', 'og:title', seoTitle);
    setMetaAttr('property', 'og:description', seoDesc);
    if (canonicalEl) canonicalEl.setAttribute('href', seoCanonical);

    return () => {
      document.title = prevTitle;
      setMetaAttr('name', 'description', prevDesc);
      setMetaAttr('name', 'keywords', prevKw);
      setMetaAttr('property', 'og:title', prevOgTitle);
      setMetaAttr('property', 'og:description', prevOgDesc);
      if (canonicalEl && prevCanonical) canonicalEl.setAttribute('href', prevCanonical);
    };
  }, [article]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
      let current = tocItems[0]?.id || '';
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  const handleCopyLink = () => {
    const slug = article.slug || article.id;
    const url = `${window.location.origin}/journal/${slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileTocOpen(false);
  };

  const combinedTopics = useMemo(
    () => Array.from(new Set([...article.tags, ...(article.metaKeywords || []).slice(0, 4)])),
    [article.tags, article.metaKeywords]
  );

  return (
    <article className="relative bg-white text-[#0B1F3A]">
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#0F4C9C] transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Editorial Article Header */}
      <header className="pt-[92px] sm:pt-[108px] pb-10 sm:pb-12 band-mist blueprint-grid border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackToJournal}
              className="inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#0B2545] hover:border-[#0F4C9C] hover:text-[#0F4C9C] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F4C9C]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-[#0F4C9C]" />
                  <span>Share Article</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-[#475569]">
            <span className="font-semibold uppercase tracking-[0.1em] text-[#0F4C9C]">
              {article.category}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="font-mono text-[#0B2545]">Issue {article.number}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0F4C9C]" />
              {article.date}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0F4C9C]" />
              {article.readTime}
            </span>
          </div>

          <h1
            className="mt-4 max-w-[900px] text-[1.95rem] sm:text-[2.7rem] lg:text-[3.1rem] font-bold tracking-[-0.03em] leading-[1.1] text-[#0B2545]"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </h1>

          <p className="mt-4 max-w-[700px] text-[16px] sm:text-[17.5px] leading-[1.65] text-[#334155]">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DCE4EF]">
            <div className="inline-flex items-center gap-2.5 text-[13.5px] text-[#334155]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C] shrink-0">
                <User className="w-4 h-4" />
              </span>
              <span>
                By{' '}
                <strong className="font-semibold text-[#0B2545]">
                  {article.author || 'ARCHORA Editorial Desk'}
                </strong>
                {article.authorRole && (
                  <span className="text-[#64748B]">, {article.authorRole}</span>
                )}
              </span>
            </div>

            <div className="text-[12px] text-[#64748B]">
              {article.tags.slice(0, 4).join(' · ')}
            </div>
          </div>

          <div className="mt-7 rounded border border-[#DCE4EF] overflow-hidden aspect-[21/9] bg-[#E5EEF7]">
            <JournalCover
              coverId={article.coverId}
              customImageUrl={article.customImageUrl}
              alt={article.imageAlt || article.title}
              className="w-full h-full"
            />
          </div>
        </div>
      </header>

      {/* Main Long-Form White Reading Column + Sticky ToC */}
      <section className="py-12 sm:py-16 band-white border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
          {tocItems.length > 1 && (
            <div className="lg:hidden mb-8 arch-card overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((p) => !p)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-[13.5px] font-semibold text-[#0B2545] cursor-pointer"
                aria-expanded={mobileTocOpen}
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4 text-[#0F4C9C]" />
                  <span>Jump to Section ({tocItems.length})</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] transition-transform ${
                    mobileTocOpen ? 'rotate-180 text-[#0F4C9C]' : ''
                  }`}
                />
              </button>
              {mobileTocOpen && (
                <nav className="border-t border-[#DCE4EF] p-3 space-y-1" aria-label="Article table of contents">
                  {tocItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-left px-3 py-2 rounded text-[13.5px] text-[#334155] hover:bg-[#F4F7FB] cursor-pointer"
                    >
                      <span className="font-mono text-[#0F4C9C] mr-2">{item.num}.</span>
                      {item.heading}
                    </button>
                  ))}
                </nav>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-8 min-w-0">
              {/* Executive Key Takeaways */}
              <div className="rounded border border-[#C6D8EC] bg-[#EDF3FA] p-6 sm:p-7">
                <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0F4C9C]">
                  Key Takeaways
                </div>
                <ul className="mt-4 space-y-2.5">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#0B2545]"
                    >
                      <Check className="w-4 h-4 text-[#0F4C9C] mt-1 shrink-0" strokeWidth={2.5} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Numbered Sections */}
              <div className="mt-10 space-y-10">
                {article.sections.map((section, idx) => {
                  const id = tocItems[idx]?.id || `section-${idx + 1}`;
                  return (
                    <section key={`${id}-${idx}`} id={id} className="scroll-mt-24">
                      <h2 className="text-[1.4rem] sm:text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.25] text-[#0B2545] pb-2 border-b border-[#E6EDF5]">
                        <span className="font-mono text-[#0F4C9C] text-[1.15rem] sm:text-[1.3rem] mr-2.5 font-semibold tabular-nums">
                          {idx + 1}.
                        </span>
                        {section.heading}
                      </h2>
                      <ArticleSectionContent section={section} />
                    </section>
                  );
                })}
              </div>

              {/* Keywords */}
              <div className="mt-12 pt-6 border-t border-[#DCE4EF] flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[12.5px] text-[#64748B]">
                <span className="font-semibold uppercase tracking-[0.1em] text-[#0B2545] mr-1">
                  Topics:
                </span>
                {combinedTopics.map((kw, idx) => (
                  <span key={kw} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span className="text-[#CBD5E1]" aria-hidden="true">·</span>}
                    <span className="text-[#334155]">{kw}</span>
                  </span>
                ))}
              </div>

              {/* In-Article Advisory CTA */}
              <div className="mt-10 rounded border border-[#DCE4EF] bg-[#0B2545] text-white p-6 sm:p-9">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                  Advisory &amp; Delivery
                </p>
                <h2 className="mt-2 text-[1.45rem] sm:text-[1.75rem] font-bold leading-snug">
                  Planning a Hospital or Diagnostic Facility?
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slate-300 max-w-2xl">
                  Discuss site feasibility, JCI/HTM/NABH alignment, and phased delivery with our
                  senior healthcare architects across India, Africa, and international markets.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="btn-white inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-[13.5px] font-semibold cursor-pointer"
                  >
                    <span>Schedule a Feasibility Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={HQ_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded border border-white/25 px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#93C5FD]" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              {/* Article FAQs */}
              <div className="mt-12">
                <h2 className="text-[1.45rem] sm:text-[1.7rem] font-bold text-[#0B2545]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 border border-[#DCE4EF] rounded divide-y divide-[#DCE4EF]">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="text-[15px] font-semibold text-[#0B2545] leading-snug">
                            {faq.question}
                          </span>
                          <span className="flex h-6 w-6 items-center justify-center rounded border border-[#CBD5E1] text-[#0F4C9C] shrink-0">
                            {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="px-5 pb-4.5 text-[14px] leading-[1.7] text-[#475569]">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-4 space-y-5 sticky top-24">
              {tocItems.length > 0 && (
                <div className="arch-card p-5">
                  <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    <List className="w-3.5 h-3.5" />
                    <span>In This Article</span>
                  </div>
                  <nav className="mt-3.5 space-y-1" aria-label="Article sections">
                    {tocItems.map((item) => {
                      const active = activeSectionId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left px-3 py-2 rounded text-[13px] leading-snug transition-colors cursor-pointer flex items-start gap-2 ${
                            active
                              ? 'bg-[#EDF3FA] text-[#0B2545] font-semibold'
                              : 'text-[#475569] hover:text-[#0B2545] hover:bg-[#F4F7FB]'
                          }`}
                        >
                          <span className="font-mono text-[11px] text-[#0F4C9C] mt-0.5 shrink-0">
                            {item.num}
                          </span>
                          <span className="line-clamp-2">{item.heading}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              )}

              <div className="rounded border border-[#C6D8EC] bg-[#EDF3FA] p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                  Project Scoping Desk
                </div>
                <h3 className="mt-2 text-[16px] font-bold text-[#0B2545] leading-snug">
                  Speak Directly With a Healthcare Architect
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#475569]">
                  30-minute scoping review covering feasibility, bed mix, and accreditation
                  readiness across India, Africa, or global markets.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="mt-4 btn-primary w-full inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 text-[13px] font-semibold cursor-pointer"
                >
                  <span>Schedule a Feasibility Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          </div>

          {/* Previous / Next Article Switcher */}
          {(prevArticle || nextArticle) && (
            <nav
              aria-label="Previous and next articles"
              className="mt-14 pt-8 border-t border-[#DCE4EF] grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
            >
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => onSelectArticle(prevArticle)}
                  className="group arch-card arch-card-hover p-5 text-left flex flex-col justify-between h-full cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#0F4C9C]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Issue · #{prevArticle.number}</span>
                  </span>
                  <span className="mt-2 text-[15px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors line-clamp-2">
                    {prevArticle.title}
                  </span>
                </button>
              ) : (
                <div className="hidden md:block" />
              )}

              {nextArticle && (
                <button
                  type="button"
                  onClick={() => onSelectArticle(nextArticle)}
                  className="group arch-card arch-card-hover p-5 text-left md:text-right flex flex-col justify-between h-full cursor-pointer"
                >
                  <span className="inline-flex md:justify-end items-center gap-1.5 text-[12px] font-mono text-[#0F4C9C]">
                    <span>Next Issue · #{nextArticle.number}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="mt-2 text-[15px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors line-clamp-2">
                    {nextArticle.title}
                  </span>
                </button>
              )}
            </nav>
          )}
        </div>
      </section>

      {/* Related Articles */}
      {moreArticles.length > 0 && (
        <section className="band-mist py-14 sm:py-18">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#0F4C9C] uppercase">
                  Keep Reading
                </p>
                <h2 className="mt-2 text-[1.65rem] sm:text-[2rem] font-bold text-[#0B2545]">
                  More From the ARCHORA Journal
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToJournal}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F4C9C] hover:text-[#0B2545] cursor-pointer"
              >
                <span>View All {publishedArticles.length} Issues</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {moreArticles.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onSelectArticle(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(item);
                    }
                  }}
                  className="group arch-card arch-card-hover overflow-hidden flex flex-col cursor-pointer"
                >
                  <div className="aspect-[16/10] border-b border-[#DCE4EF]">
                    <JournalCover
                      coverId={item.coverId}
                      customImageUrl={item.customImageUrl}
                      alt={item.imageAlt || item.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11.5px] font-semibold text-[#0F4C9C]">
                        {item.category} · {item.readTime}
                      </div>
                      <h3 className="mt-2 text-[16px] font-bold text-[#0B2545] group-hover:text-[#0F4C9C] transition-colors leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E6EDF5] inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0F4C9C]">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
