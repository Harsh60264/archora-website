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
  Linkedin,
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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[860px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] shadow-2xl"
          >
            <div className="relative h-[200px] sm:h-[280px] border-b border-[#DCE4EF] overflow-hidden bg-[#0B2545]">
              <ProjectPhoto
                id={project.imageId}
                customImageUrl={project.customImageUrl}
                alt={project.title}
                className="w-full h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081A33]/75 via-transparent to-[#081A33]/25" />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 flex h-9 w-9 items-center justify-center rounded border border-white/30 bg-[#0B2545]/80 text-white hover:bg-[#0B2545] cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#64748B]">
                <span className="text-[#0F4C9C] font-semibold">{project.location}</span>
                <span aria-hidden="true">·</span>
                <span>{project.typology}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#0B2545]">{project.statusBadge}</span>
              </div>

              <h2
                id="case-study-title"
                className="mt-2 text-[1.6rem] sm:text-[2rem] font-bold tracking-[-0.025em] text-[#0B2545] leading-tight"
              >
                {project.title}
              </h2>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#DCE4EF]">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[11.5px] uppercase tracking-[0.06em] text-[#64748B]">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[16px] font-bold text-[#0B2545] tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F4C9C]">
                    Clinical Challenge
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#334155]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F4C9C]">
                    ARCHORA Solution
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#334155]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#DCE4EF]">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0B2545]">
                  Delivered Scope
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.scope.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                      <Check className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[12.5px] font-mono text-[#0369A1]">
                  {project.compliance}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const type = mapType(project);
                    onClose();
                    onConsult(type);
                  }}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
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

export function ArticleModal({ article, onClose, onConsult }: ArticleModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  const handleCopyLink = () => {
    if (!article) return;
    const slug = article.slug || article.id;
    const url = `${window.location.origin}/journal/${slug}`;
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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] shadow-2xl"
          >
            <div className="relative h-[180px] sm:h-[250px] border-b border-[#DCE4EF] overflow-hidden">
              <JournalCover
                coverId={article.coverId}
                customImageUrl={article.customImageUrl}
                alt={article.imageAlt || article.title}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 flex h-9 w-9 items-center justify-center rounded border border-white/30 bg-[#0B2545]/80 text-white hover:bg-[#0B2545] cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[12.5px] text-[#64748B]">
                  <span className="text-[#0F4C9C] font-mono font-semibold">Issue {article.number}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{article.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{article.date} · {article.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-white px-3 py-1.5 text-[12px] font-medium text-[#334155] hover:border-[#0F4C9C] hover:text-[#0F4C9C] cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F4C9C]" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-[#0F4C9C]" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              <h2
                id="article-modal-title"
                className="mt-4 text-[1.55rem] sm:text-[1.95rem] font-bold tracking-[-0.025em] text-[#0B2545] leading-tight"
              >
                {article.title}
              </h2>

              <div className="mt-4 inline-flex items-center gap-2 text-[13px] text-[#475569]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C] shrink-0">
                  <User className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="font-semibold text-[#0B2545]">
                    {article.author || 'ARCHORA Technical Advisory Desk'}
                  </strong>
                  {article.authorRole && (
                    <span className="text-[#64748B]"> · {article.authorRole}</span>
                  )}
                </span>
              </div>

              <div className="mt-6 rounded border border-[#C6D8EC] bg-[#EDF3FA] p-5">
                <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                  Key Takeaways
                </div>
                <ul className="mt-3 space-y-2">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#0B2545]">
                      <Check className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-6">
                {article.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-[17px] font-bold text-[#0B2545]">{section.heading}</h3>
                    <ArticleSectionContent section={section} compact />
                  </div>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-[#DCE4EF] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[13px] text-[#64748B]">
                  Published by ARCHORA Technical Advisory Desk
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConsult();
                  }}
                  className="btn-primary inline-flex items-center gap-2 rounded px-5 py-2.5 text-[13.5px] font-semibold cursor-pointer"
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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[740px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-bold text-[#0F4C9C]">
                    DISCIPLINE {service.number} / 10
                  </span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                  <span className="font-mono text-[#0369A1]">{service.standards}</span>
                </div>
                <h2
                  id="service-modal-title"
                  className="mt-2 text-[1.55rem] sm:text-[1.95rem] font-bold tracking-[-0.025em] text-[#0B2545] leading-tight"
                >
                  {service.title}
                </h2>
                <p className="mt-1.5 text-[14.5px] font-medium text-[#0F4C9C]">
                  {service.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded border border-[#DCE4EF] bg-white text-[#475569] hover:border-[#0F4C9C] hover:text-[#0B2545] cursor-pointer shrink-0"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-[15px] leading-[1.68] text-[#334155]">
              {service.description}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#DCE4EF]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                    Typical Timeline
                  </div>
                  <div className="mt-0.5 text-[14px] font-semibold text-[#0B2545]">
                    {service.typicalTimeline}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                    Ideal For
                  </div>
                  <div className="mt-0.5 text-[13.5px] text-[#334155]">
                    {service.idealFor}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                Scope &amp; Key Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.scopePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-[#334155]">
                    <Check className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[12.5px] text-[#64748B]">{service.deliverables}</span>
              <button
                type="button"
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onConsult(title);
                }}
                className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[720px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-bold text-[#0F4C9C]">{facility.code}</span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                  <span className="text-[#475569] font-medium">{facility.vertical}</span>
                </div>
                <h2
                  id="facility-modal-title"
                  className="mt-2 text-[1.55rem] sm:text-[1.95rem] font-bold tracking-[-0.025em] text-[#0B2545] leading-tight"
                >
                  {facility.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded border border-[#DCE4EF] bg-white text-[#475569] hover:border-[#0F4C9C] hover:text-[#0B2545] cursor-pointer shrink-0"
                aria-label="Close facility details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 rounded border border-[#C6D8EC] bg-[#EDF3FA] px-4 py-3.5 flex items-start gap-3">
              <ShieldCheck className="w-4.5 h-4.5 text-[#0F4C9C] mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F4C9C]">
                  Accreditation &amp; Statutory Alignment
                </div>
                <div className="mt-0.5 text-[14px] font-semibold text-[#0B2545]">
                  {facility.accreditation}
                </div>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-[1.68] text-[#334155]">
              {facility.description}
            </p>

            <div className="mt-6">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                Critical Architectural &amp; MEP Requirements
              </h3>
              <ul className="mt-3 space-y-2.5">
                {facility.keyRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-[14.5px] text-[#334155]">
                    <Check className="w-4 h-4 text-[#0F4C9C] mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[13px] font-mono text-[#475569] tabular-nums">
                Typical Scale: {facility.scale}
              </span>
              <button
                type="button"
                onClick={() => {
                  const type = facility.consultationType;
                  onClose();
                  onInquire(type);
                }}
                className="btn-primary inline-flex items-center justify-center gap-2 rounded px-6 py-2.5 text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0B2545]/55 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-profile-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px] max-h-[92svh] overflow-y-auto bg-white rounded-md border border-[#DCE4EF] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6 border-b border-[#DCE4EF] bg-[#F4F7FB]">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F4C9C]">
                  {leader.role}
                </div>
                <h2
                  id="leader-profile-title"
                  className="mt-1 text-[1.55rem] sm:text-[2rem] font-bold tracking-[-0.025em] text-[#0B2545] leading-tight"
                >
                  {leader.name}
                </h2>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="h-[68px] w-[68px] sm:h-[80px] sm:w-[80px] rounded overflow-hidden border border-[#C6D8EC] bg-[#EDF3FA]">
                  <LeaderPortrait
                    id={leader.portraitId}
                    customImageUrl={leader.customImageUrl}
                    name={leader.name}
                    className="w-full h-full"
                  />
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded border border-[#DCE4EF] bg-white text-[#475569] hover:border-[#0F4C9C] hover:text-[#0B2545] cursor-pointer"
                  aria-label="Close leadership profile"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-7 sm:gap-9">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    <Award className="w-3.5 h-3.5" />
                    <span>Credentials</span>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {leader.credentialsList.map((cred) => (
                      <li
                        key={cred}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#1E293B]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F4C9C] shrink-0" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#DCE4EF]">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Expertise</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-[13px] font-medium text-[#334155]">
                    {leader.expertise.map((item) => (
                      <li key={item} className="pb-1.5 border-b border-[#E6EDF5] last:border-b-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="min-w-0 md:border-l md:border-[#DCE4EF] md:pl-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Full Profile</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {leader.fullProfile.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#334155]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-medium text-[#64748B]">
                      ARCHORA Leadership Desk
                    </span>
                    {leader.linkedinUrl && (
                      <a
                        href={leader.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${leader.name} on LinkedIn`}
                        title="LinkedIn Profile"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6D8EC] text-[#0F4C9C] transition-colors hover:bg-[#EDF3FA]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onConnect();
                    }}
                    className="btn-primary inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
                  >
                    <span>Schedule a Feasibility Call</span>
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
