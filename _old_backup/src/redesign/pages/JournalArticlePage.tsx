import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
        question: 'What air pressure and ISO class are required for NABH modular operating theatres?',
        answer:
          'NABH-compliant super-speciality OTs typically maintain positive pressure differentials of +5 Pa to +15 Pa relative to adjoining zones, laminar HEPA filtration (ISO Class 5 over the surgical field), and 20–25 air changes per hour with dedicated AHUs.',
      },
      {
        question: 'Can existing hospitals retrofit a modular OT inside an old RCC floorplate?',
        answer:
          'Yes—provided slab-to-slab clear height can accommodate insulated AHU ducts, laminar plenum, and suspended surgical pendants (ideally 3.8m+ clear height). A structural & MEP feasibility audit confirms exact retrofit scope before execution.',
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
        question: 'What does Day-1 NABH & statutory compliance mean during hospital design?',
        answer:
          'Instead of modifying corridors, fire stairs, or CSSD loops after construction, Day-1 compliance bakes NABH, NBC 2016 fire safety, Biomedical Waste, PCPNDT, and AERB shielding norms directly into the schematic drawings.',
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
        question: 'Why is AERB shielding layout approval critical before RCC pouring?',
        answer:
          'CT, Cath Lab, X-Ray, and linear accelerator bunkers require calibrated concrete density, lead-lined doors, and baffled entry mazes. Correcting shielding shortfalls after slab casting is extremely expensive and halts commissioning.',
      },
      {
        question: 'How is a 3T MRI suite isolated from external interference?',
        answer:
          'A dedicated RF Faraday cage, non-ferrous reinforcement near the 5-gauss containment boundary, quench pipe routing to exterior atmosphere, and vibration-damped flooring protect both diagnostic accuracy and patient safety.',
      },
      {
        question: 'Can diagnostic centres and NABL pathology labs operate under one workflow?',
        answer:
          'Yes. Single-level accessioning, segregated sample-transfer pass-boxes, negative-pressure microbiology rooms, and clean-waiting separations optimize turnaround times and support ISO 15189 NABL audits.',
      },
    ];
  }

  return [
    {
      question: `Why is specialized healthcare architecture important for ${focus}?`,
      answer:
        'Hospitals are complex clinical machines disguised as buildings. Specialized healthcare architects engineer clean-to-dirty segregation, rapid emergency transit, HVAC pressure cascades, and statutory norms simultaneously—preventing costly redesigns and audit failures.',
    },
    {
      question: 'What is Day-1 NABH compliance in hospital design?',
      answer:
        'Day-1 NABH compliance means corridor widths, bed clearances, nurse stations, fire egress, scrub bays, and CSSD/OT adjacency are built to accreditation standards in the first blueprint—eliminating post-construction rework.',
    },
    {
      question: 'What is single-window turnkey hospital execution?',
      answer:
        'Single-window turnkey delivery unites feasibility DPR, architectural master planning, structural & MEP engineering, interior fit-outs, medical equipment coordination, and commissioning under one accountable team.',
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

  // Related / More Journals ranked by same category first, then newest
  const moreArticles = useMemo(() => {
    const others = publishedArticles.filter((a) => a.id !== article.id);
    const sameCat = others.filter((a) => a.category === article.category);
    const diffCat = others.filter((a) => a.category !== article.category);
    return [...sameCat, ...diffCat].slice(0, 6);
  }, [publishedArticles, article.id, article.category]);

  // Prev / Next article pointers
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

  // Reset UI state when switching articles
  useEffect(() => {
    setOpenFaq(0);
    setMobileTocOpen(false);
    setActiveSectionId(tocItems[0]?.id || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id, tocItems]);

  // Dynamic per-article SEO metadata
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
      `https://www.archora.in/#/journal/${article.slug || article.id}`;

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

  // Reading progress + active Table of Contents section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
      // Track active heading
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
    const url = `${window.location.origin}/#/journal/${slug}`;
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
    <article className="relative bg-[#07101f] text-slate-100">
      {/* Subtle Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-sky-200/10 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#38BDF8] via-[#ECC878] to-[#2DD4BF] transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* 1. FULL-BLEED CINEMATIC ARTICLE HERO BANNER */}
      <header className="relative w-full min-h-[340px] sm:min-h-[480px] lg:min-h-[550px] flex items-end pt-[80px] sm:pt-[110px] pb-9 sm:pb-16 overflow-hidden">
        {/* Background cover visual */}
        <div className="absolute inset-0">
          <JournalCover
            coverId={article.coverId}
            customImageUrl={article.customImageUrl}
            alt={article.imageAlt || article.title}
            className="w-full h-full scale-[1.01]"
          />
          {/* Rich editorial readability scrim fading smoothly into Midnight Sapphire canvas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,16,31,0.72) 0%, rgba(7,16,31,0.52) 38%, rgba(7,16,31,0.88) 78%, #07101f 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(7,16,31,0.86) 0%, rgba(7,16,31,0.44) 55%, rgba(7,16,31,0.22) 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-40" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
          {/* Top action bar */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackToJournal}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/18 bg-[#050811]/65 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-medium text-slate-100 hover:border-[#E5C17B]/60 hover:text-[#F4DEAB] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Back to Journal</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#050811]/65 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[12.5px] font-medium text-slate-200 hover:border-[#E5C17B]/60 hover:text-[#F4DEAB] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Share Article</span>
                </>
              )}
            </button>
          </div>

          {/* Metadata row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-6 sm:mt-10 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-1.5 text-[12px] sm:text-[13px]"
          >
            <span className="inline-flex items-center rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/18 backdrop-blur-md px-3 sm:px-3.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BAE6FD]">
              {article.category}
            </span>
            <span className="font-mono text-[#E5C17B] font-medium">Issue {article.number}</span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <Calendar className="w-3.5 h-3.5 text-[#E5C17B]" />
              {article.date}
            </span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
              {article.readTime}
            </span>
          </motion.div>

          {/* Hero H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-4 sm:mt-5 max-w-[920px] text-[1.68rem] sm:text-[2.7rem] lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.1] text-white"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </motion.h1>

          {/* Hero Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-3 sm:mt-5 max-w-[700px] text-[14.5px] sm:text-[17.5px] leading-[1.6] sm:leading-[1.65] text-slate-200/95"
          >
            {article.excerpt}
          </motion.p>
        </div>
      </header>

      {/* 2. TAGS & AUTHOR BYLINE BAR */}
      <section className="relative bg-[#07101f] border-b border-sky-200/12">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 py-4 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/[0.11] px-3 py-1 text-[12px] font-medium text-[#7DD3FC]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="inline-flex items-center gap-2.5 text-[13px] text-slate-200 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ECC878]/45 bg-[#ECC878]/15 text-[#ECC878] shrink-0">
              <User className="w-4 h-4" />
            </span>
            <span>
              By{' '}
              <strong className="font-semibold text-white">
                {article.author || 'ARCHORA Editorial Desk'}
              </strong>
              {article.authorRole && (
                <span className="text-slate-300/80">, {article.authorRole}, ARCHORA</span>
              )}
            </span>
          </div>
        </div>
      </section>

      {/* 3. MAIN READING BODY + STICKY DESKTOP TABLE OF CONTENTS */}
      <section className="relative py-8 sm:py-14 lg:py-20 band-twilight">
        <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-30" />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
          {/* Mobile Collapsible Table of Contents */}
          {tocItems.length > 1 && (
            <div className="lg:hidden mb-8 glass-panel rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((p) => !p)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-[13.5px] font-semibold text-white cursor-pointer"
                aria-expanded={mobileTocOpen}
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4 text-[#E5C17B]" />
                  <span>Jump to Section ({tocItems.length})</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileTocOpen ? 'rotate-180 text-[#E5C17B]' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {mobileTocOpen && (
                  <motion.nav
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-white/[0.08]"
                    aria-label="Article table of contents"
                  >
                    <ul className="p-3 space-y-1">
                      {tocItems.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-300 hover:bg-white/[0.05] hover:text-[#F4DEAB] cursor-pointer"
                          >
                            <span className="font-mono text-[#E5C17B] mr-2">{item.num}.</span>
                            {item.heading}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </motion.nav>
                )}
              </AnimatePresence>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Editorial Long-Form Column */}
            <div className="lg:col-span-8 min-w-0">
              {/* Executive Key Takeaways Box */}
              <div className="surface-gold-tint rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.75)]">
                <div className="text-[11px] sm:text-[11.5px] font-mono font-semibold uppercase tracking-[0.16em] text-[#ECC878]">
                  Key Takeaways
                </div>
                <ul className="mt-3.5 sm:mt-4 space-y-2.5 sm:space-y-3">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 sm:gap-3 text-[14px] sm:text-[15px] leading-[1.58] sm:leading-[1.6] text-slate-100"
                    >
                      <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2DD4BF]/20 border border-[#5EEAD4]/55 text-[#5EEAD4] shrink-0">
                        <Check className="w-3 h-3" strokeWidth={2.6} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Long-Form Numbered Sections */}
              <div className="mt-8 sm:mt-12 space-y-8 sm:space-y-12">
                {article.sections.map((section, idx) => {
                  const id = tocItems[idx]?.id || `section-${idx + 1}`;
                  return (
                    <section key={`${id}-${idx}`} id={id} className="scroll-mt-24">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-[3px] h-6 sm:h-8 rounded-full bg-gradient-to-b from-[#38BDF8] to-[#E5C17B] shrink-0"
                        />
                        <h2 className="text-[1.32rem] sm:text-[1.85rem] font-bold tracking-[-0.022em] leading-[1.22] text-white">
                          <span className="font-mono text-[#E5C17B] text-[1.08rem] sm:text-[1.35rem] mr-2 font-semibold tabular-nums">
                            {idx + 1}.
                          </span>
                          {section.heading}
                        </h2>
                      </div>
                      <ArticleSectionContent section={section} />
                    </section>
                  );
                })}
              </div>

              {/* Clean Topics / Keywords Row */}
              <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[12.5px] text-slate-400">
                <span className="font-mono uppercase tracking-[0.12em] text-slate-500 mr-1">
                  Keywords:
                </span>
                {combinedTopics.map((kw, idx) => (
                  <span key={kw} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span className="text-slate-600" aria-hidden="true">·</span>}
                    <span className="text-slate-200">{kw}</span>
                  </span>
                ))}
              </div>

              {/* In-Article Ready-to-Build CTA Card */}
              <div className="mt-9 sm:mt-12 surface-azure-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9">
                <p className="text-[11.5px] font-mono font-semibold uppercase tracking-[0.15em] text-[#5EEAD4]">
                  Advisory &amp; Turnkey Delivery
                </p>
                <h2 className="mt-2.5 text-[1.5rem] sm:text-[1.85rem] font-bold tracking-[-0.02em] text-white leading-snug">
                  Ready to Build a World-Class Healthcare Facility?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-slate-200/90 max-w-2xl">
                  Whether you are planning a diagnostic hub, upgrading modular OTs, or breaking
                  ground on a 100+ bed multi-speciality hospital, ARCHORA’s healthcare principals
                  provide Day-1 compliant architecture and single-window execution.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold cursor-pointer"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={HQ_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-azure inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold"
                  >
                    <MessageSquare className="w-4 h-4 text-[#5EEAD4]" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              {/* Frequently Asked Questions Accordion */}
              <div className="mt-14">
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-7 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#E5C17B]" />
                  <h2 className="text-[1.5rem] sm:text-[1.85rem] font-bold tracking-[-0.02em] text-white">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="mt-6 space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        className={`glass-panel rounded-2xl overflow-hidden transition-colors ${
                          isOpen ? 'border-[#E5C17B]/40' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="text-[15px] sm:text-[16px] font-semibold text-white leading-snug">
                            {faq.question}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#E5C17B] shrink-0">
                            {isOpen ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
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
                              <p className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.07] text-[14.5px] leading-[1.72] text-slate-300">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Author Advisory Box */}
              <div className="mt-12 glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5C17B]/40 bg-[#E5C17B]/12 text-[#E5C17B] shrink-0">
                  <User className="w-5.5 h-5.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
                    Written &amp; Reviewed By
                  </div>
                  <div className="mt-0.5 text-[16px] font-bold text-white">
                    {article.author || 'ARCHORA Editorial Desk'}
                  </div>
                  <p className="mt-1 text-[13.5px] text-slate-400 leading-[1.55]">
                    {article.authorRole || 'Healthcare Architecture Advisory'} · ARCHORA Healthcare
                    Architecture &amp; Turnkey Infrastructure, India &amp; Global Markets.
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Desktop Sidebar (Table of Contents + Consultation Card) */}
            <aside className="hidden lg:block lg:col-span-4 space-y-5 sticky top-[106px]">
              {tocItems.length > 0 && (
                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#E5C17B]">
                    <List className="w-3.5 h-3.5" />
                    <span>In This Article</span>
                  </div>
                  <nav className="mt-4 space-y-1.5" aria-label="Article sections">
                    {tocItems.map((item) => {
                      const active = activeSectionId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-[13px] leading-snug transition-colors cursor-pointer flex items-start gap-2.5 ${
                            active
                              ? 'bg-[#E5C17B]/14 text-[#F4DEAB] border border-[#E5C17B]/35 font-medium'
                              : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                          }`}
                        >
                          <span className="font-mono text-[11px] text-[#38BDF8] mt-0.5 shrink-0">
                            {item.num}
                          </span>
                          <span className="line-clamp-2">{item.heading}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              )}

              <div className="glass-panel rounded-2xl p-6 border border-[#38BDF8]/20">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
                  Need Compliance Guidance?
                </div>
                <h3 className="mt-2 text-[16.5px] font-bold text-white leading-snug">
                  Speak Directly With Our Healthcare Principals
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-slate-400">
                  Get a complimentary feasibility &amp; NABH roadmap call for your upcoming hospital
                  or diagnostic project.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="mt-4 btn-gold w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
                >
                  <span>Schedule Free Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          </div>

          {/* 4. PREVIOUS / NEXT ARTICLE QUICK SWITCHER */}
          {(prevArticle || nextArticle) && (
            <nav
              aria-label="Previous and next articles"
              className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
            >
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => onSelectArticle(prevArticle)}
                  className="group glass-panel glass-panel-hover rounded-2xl p-5 text-left flex flex-col justify-between h-full cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#38BDF8]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Issue · #{prevArticle.number}</span>
                  </span>
                  <span className="mt-2.5 text-[15.5px] font-semibold text-white group-hover:text-[#F4DEAB] transition-colors line-clamp-2">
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
                  className="group glass-panel glass-panel-hover rounded-2xl p-5 text-left md:text-right flex flex-col justify-between h-full cursor-pointer"
                >
                  <span className="inline-flex md:justify-end items-center gap-1.5 text-[12px] font-mono text-[#E5C17B]">
                    <span>Next Issue · #{nextArticle.number}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="mt-2.5 text-[15.5px] font-semibold text-white group-hover:text-[#F4DEAB] transition-colors line-clamp-2">
                    {nextArticle.title}
                  </span>
                </button>
              )}
            </nav>
          )}
        </div>
      </section>

      {/* 5. MORE FROM THE ARCHORA JOURNAL (RELATED & LATEST ARTICLES) */}
      {moreArticles.length > 0 && (
        <section className="py-11 sm:py-18 band-clinical border-t border-teal-200/12">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.16em] text-[#5EEAD4] uppercase">
                  Keep Reading
                </p>
                <h2 className="mt-2 text-[1.75rem] sm:text-[2.3rem] font-bold tracking-[-0.025em] text-white">
                  More from the <span className="text-gold-gradient">ARCHORA Journal</span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onBackToJournal}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#E5C17B] hover:text-[#F5E0B0] transition-colors cursor-pointer shrink-0"
              >
                <span>View All {publishedArticles.length} Issues</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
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
                  className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[16/10] border-b border-white/[0.08]">
                    <JournalCover
                      coverId={item.coverId}
                      customImageUrl={item.customImageUrl}
                      alt={item.imageAlt || item.title}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                        <span className="font-medium text-[#38BDF8]">{item.category}</span>
                        <span className="text-slate-400 tabular-nums">
                          {item.date} · {item.readTime}
                        </span>
                      </div>

                      <h3 className="mt-3 text-[17.5px] font-semibold text-white group-hover:text-[#F4DEAB] transition-colors leading-[1.34] line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-[13.5px] leading-[1.6] text-slate-300/85 line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="font-mono text-[11.5px] text-slate-400">
                        Issue {item.number}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#E5C17B] shrink-0">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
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
