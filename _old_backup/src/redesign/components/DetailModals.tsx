import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  Check,
  Link2,
  User,
  Clock,
  Building2,
  ShieldCheck,
  Award,
  Briefcase,
  BookOpen,
} from 'lucide-react';
import type {
  ProjectCaseStudy,
  JournalArticle,
  ServiceItem,
  FacilityItem,
  LeaderItem,
} from '../data/archoraData';
import { JournalCover, ProjectPhoto, LeaderPortrait } from './MediaCrops';
import { ArticleSectionContent } from './ArticleSectionContent';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onConsult: (facilityType: string) => void;
}

export function CaseStudyModal({ project, onClose, onConsult }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const mapType = (p: ProjectCaseStudy) => {
    if (p.blueprintId === 'radiology') return 'Diagnostic Lab';
    if (p.blueprintId === 'surgical') return 'Clinic';
    return 'Hospital';
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[880px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-[#E5C17B]/25 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="relative h-[190px] sm:h-[280px] border-b border-sky-200/15 overflow-hidden">
              <ProjectPhoto id={project.imageId} alt={project.title} className="w-full h-full" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,16,32,0.42) 0%, rgba(6,16,32,0.12) 48%, rgba(6,16,32,0.82) 100%)',
                }}
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap items-center gap-2">
                {project.isHero && (
                  <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-[#D94646] to-[#B91C1C] text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                    Hero Project
                  </span>
                )}
                <span className="px-2.5 py-1 rounded-md bg-[#0E4A7A]/90 border border-[#38BDF8]/40 text-[#E0F2FE] text-[11px] font-semibold">
                  {project.highlightTag}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/15 bg-[#08162b]/85 backdrop-blur-md text-slate-200 hover:border-[#E5C17B]/50 hover:text-white cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-slate-300/85">
                <span className="text-[#ECC878] font-semibold">{project.location}</span>
                <span aria-hidden="true" className="text-sky-200/40">·</span>
                <span className="text-[#7DD3FC]">{project.typology}</span>
                <span aria-hidden="true" className="text-sky-200/40">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#FAF0D4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5B041]" />
                  {project.statusBadge}
                </span>
              </div>

              <h2
                id="case-study-title"
                className="mt-2.5 text-[1.55rem] sm:text-[2rem] font-bold tracking-[-0.02em] text-white leading-tight"
              >
                {project.title}
              </h2>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/[0.08]">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[12px] text-slate-400">{m.label}</div>
                    <div className="mt-0.5 text-[16px] font-bold text-white tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#38BDF8]">
                    Clinical Challenge
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-300">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#E5C17B]">
                    ARCHORA Solution
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-300">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.08]">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                  Delivered Scope
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.scope.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-[14px] text-slate-300">
                      <Check className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[12.5px] font-mono text-[#38BDF8]">
                  {project.compliance}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const type = mapType(project);
                    onClose();
                    onConsult(type);
                  }}
                  className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
  onConsult: () => void;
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

export function ArticleModal({ article, onClose, onConsult }: ArticleModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    // Capture current page SEO so we restore cleanly on close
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
    if (canonicalEl) {
      canonicalEl.setAttribute('href', seoCanonical);
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.title = prevTitle;
      setMetaAttr('name', 'description', prevDesc);
      setMetaAttr('name', 'keywords', prevKw);
      setMetaAttr('property', 'og:title', prevOgTitle);
      setMetaAttr('property', 'og:description', prevOgDesc);
      if (canonicalEl && prevCanonical) {
        canonicalEl.setAttribute('href', prevCanonical);
      }
    };
  }, [article, onClose]);

  const handleCopyLink = () => {
    if (!article) return;
    const slug = article.slug || article.id;
    const url = `${window.location.origin}/#/journal/${slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="relative h-[180px] sm:h-[260px] border-b border-white/[0.08] overflow-hidden rounded-t-2xl sm:rounded-t-3xl">
              <JournalCover
                coverId={article.coverId}
                customImageUrl={article.customImageUrl}
                alt={article.imageAlt || article.title}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/15 bg-[#08162b]/85 backdrop-blur-md text-slate-200 hover:border-[#E5C17B]/50 hover:text-white cursor-pointer shrink-0"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[12.5px] text-slate-400">
                  <span className="text-[#E5C17B] font-mono">Issue {article.number}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="text-[#38BDF8]">{article.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{article.date} · {article.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-slate-300 hover:border-[#E5C17B]/50 hover:text-[#F4DEAB] cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              <h2
                id="article-modal-title"
                className="mt-4 text-[1.55rem] sm:text-[2.05rem] font-bold tracking-[-0.025em] text-white leading-tight"
              >
                {article.title}
              </h2>

              <div className="mt-4 inline-flex items-center gap-2 text-[13px] text-slate-300">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5C17B]/35 bg-[#E5C17B]/10 text-[#E5C17B] shrink-0">
                  <User className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="font-semibold text-white">
                    {article.author || 'ARCHORA Technical Advisory Desk'}
                  </strong>
                  {article.authorRole && (
                    <span className="text-slate-400"> · {article.authorRole}</span>
                  )}
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-[#E5C17B]/20 bg-[#E5C17B]/[0.05] p-5">
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E5C17B]">
                  Key Takeaways
                </div>
                <ul className="mt-3 space-y-2">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[14px] text-slate-200">
                      <Check className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-6">
                {article.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-[17px] font-semibold text-white">{section.heading}</h3>
                    <ArticleSectionContent section={section} compact />
                  </div>
                ))}
              </div>

              {/* Clean typographic tags & keywords metadata */}
              <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-slate-400">
                <span className="font-mono uppercase tracking-[0.1em] text-slate-500 mr-1">
                  Topics:
                </span>
                {Array.from(new Set([...article.tags, ...(article.metaKeywords || []).slice(0, 4)])).map(
                  (kw, idx) => (
                    <span key={kw} className="inline-flex items-center gap-2.5">
                      {idx > 0 && <span className="text-slate-600" aria-hidden="true">·</span>}
                      <span className="text-slate-300">{kw}</span>
                    </span>
                  )
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[13px] text-slate-400">
                  Published by ARCHORA Technical Advisory Desk
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConsult();
                  }}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold cursor-pointer"
                >
                  <span>Speak With Our Principals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onConsult: (serviceTitle: string) => void;
}

export function ServiceDetailModal({ service, onClose, onConsult }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[760px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-[#E5C17B]/25 p-5 sm:p-9 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-semibold text-[#E5C17B]">
                    DISCIPLINE {service.number} / 10
                  </span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="font-mono text-[#38BDF8]">{service.standards}</span>
                </div>
                <h2
                  id="service-modal-title"
                  className="mt-2.5 text-[1.55rem] sm:text-[2rem] font-bold tracking-[-0.025em] text-white leading-tight"
                >
                  {service.title}
                </h2>
                <p className="mt-2 text-[14.5px] font-medium text-[#F4DEAB]">
                  {service.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#08162b]/85 text-slate-200 hover:border-[#E5C17B]/50 hover:text-white cursor-pointer shrink-0"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-[15px] leading-[1.68] text-slate-300">
              {service.description}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-white/[0.08]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[11.5px] uppercase tracking-[0.1em] text-slate-400">
                    Typical Timeline
                  </div>
                  <div className="mt-0.5 text-[14px] font-semibold text-white">
                    {service.typicalTimeline}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[11.5px] uppercase tracking-[0.1em] text-slate-400">
                    Ideal For
                  </div>
                  <div className="mt-0.5 text-[13.5px] text-slate-200">
                    {service.idealFor}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#E5C17B]">
                Scope &amp; Key Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.scopePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-slate-200">
                    <Check className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[12.5px] text-slate-400">{service.deliverables}</span>
              <button
                type="button"
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onConsult(title);
                }}
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>Request This Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface FacilityDetailModalProps {
  facility: FacilityItem | null;
  onClose: () => void;
  onInquire: (consultationType: string) => void;
}

export function FacilityDetailModal({ facility, onClose, onInquire }: FacilityDetailModalProps) {
  useEffect(() => {
    if (!facility) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [facility, onClose]);

  return (
    <AnimatePresence>
      {facility && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[740px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-[#38BDF8]/25 p-5 sm:p-9 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-semibold text-[#E5C17B]">{facility.code}</span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-[#38BDF8] font-medium">{facility.vertical}</span>
                </div>
                <h2
                  id="facility-modal-title"
                  className="mt-2.5 text-[1.55rem] sm:text-[2rem] font-bold tracking-[-0.025em] text-white leading-tight"
                >
                  {facility.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#08162b]/85 text-slate-200 hover:border-[#E5C17B]/50 hover:text-white cursor-pointer shrink-0"
                aria-label="Close facility details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-[#38BDF8]/20 bg-[#38BDF8]/[0.06] px-4 py-3.5 flex items-start gap-3">
              <ShieldCheck className="w-4.5 h-4.5 text-[#38BDF8] mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#38BDF8]">
                  Accreditation &amp; Statutory Norm
                </div>
                <div className="mt-0.5 text-[14px] font-semibold text-white">
                  {facility.accreditation}
                </div>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-[1.68] text-slate-300">
              {facility.description}
            </p>

            <div className="mt-6">
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#E5C17B]">
                Critical Architectural &amp; MEP Requirements
              </h3>
              <ul className="mt-3 space-y-2.5">
                {facility.keyRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-[14.5px] text-slate-200">
                    <Check className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[13px] font-mono text-slate-300 tabular-nums">
                Typical Scale: {facility.scale}
              </span>
              <button
                type="button"
                onClick={() => {
                  const type = facility.consultationType;
                  onClose();
                  onInquire(type);
                }}
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>Plan This Facility</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface LeaderProfileModalProps {
  leader: LeaderItem | null;
  onClose: () => void;
  onConnect: () => void;
}

export function LeaderProfileModal({ leader, onClose, onConnect }: LeaderProfileModalProps) {
  useEffect(() => {
    if (!leader) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [leader, onClose]);

  return (
    <AnimatePresence>
      {leader && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#030916]/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-profile-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] max-h-[92svh] overflow-y-auto glass-panel rounded-2xl sm:rounded-3xl border border-[#38BDF8]/25 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 border-b border-sky-200/14 bg-gradient-to-r from-[#0b1f3b]/90 via-[#0d2240]/80 to-[#09182e]/90">
              <div className="min-w-0">
                <div className="text-[11px] sm:text-[11.5px] font-mono font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                  {leader.role}
                </div>
                <h2
                  id="leader-profile-title"
                  className="mt-1.5 text-[1.55rem] sm:text-[2.05rem] font-bold tracking-[-0.025em] text-white leading-tight"
                >
                  {leader.name}
                </h2>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <div className="h-[68px] w-[68px] sm:h-[82px] sm:w-[82px] rounded-2xl overflow-hidden border border-[#ECC878]/40 bg-[#0b1c36] shadow-lg">
                  <LeaderPortrait
                    id={leader.portraitId}
                    name={leader.name}
                    className="w-full h-full"
                  />
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/15 bg-[#08162b]/85 text-slate-200 hover:border-[#ECC878]/50 hover:text-white cursor-pointer"
                  aria-label="Close leadership profile"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body: Two columns matching reference screenshots */}
            <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-7 sm:gap-9">
              {/* Left column: Credentials + Expertise */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    <Award className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    <span>Credentials</span>
                  </div>
                  <ul className="mt-3.5 space-y-3">
                    {leader.credentialsList.map((cred) => (
                      <li
                        key={cred}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-slate-100"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#ECC878] shrink-0" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-sky-200/12">
                  <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    <Briefcase className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    <span>Expertise</span>
                  </div>
                  <div className="mt-3.5 flex flex-col items-start gap-2">
                    {leader.expertise.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#38BDF8]/30 bg-[#0d2647]/70 px-3 py-1.5 text-[12.5px] font-medium text-[#bae6fd]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column: Full Profile */}
              <div className="min-w-0 md:border-l md:border-sky-200/12 md:pl-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    <BookOpen className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    <span>Full Profile</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {leader.fullProfile.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[14.5px] sm:text-[15px] leading-[1.72] text-slate-200/95"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-sky-200/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[12px] font-mono text-slate-400">
                    ARCHORA Leadership Desk
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onConnect();
                    }}
                    className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

