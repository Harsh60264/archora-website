import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_DOCK_ITEMS, type FacilityVertical } from '../data/archoraData';
import {
  DEFAULT_HERO_SLIDES,
  DEFAULT_SITE_SETTINGS,
  type HeroSlide,
  type SiteSettings,
} from '../lib/archoraStore';
import type { PageRoute } from '../hooks/usePageSeo';

interface HeroSectionProps {
  slides?: HeroSlide[];
  settings?: SiteSettings;
  onNavigate: (route: PageRoute, facilityFilter?: FacilityVertical) => void;
  onExploreMasterplans: () => void;
}

/**
 * Full-bleed auto-rotating architectural hero slideshow controlled live from
 * Admin Studio (Hero Slides + Site Settings).
 */
export function HeroSection({
  slides = DEFAULT_HERO_SLIDES,
  settings = DEFAULT_SITE_SETTINGS,
  onNavigate,
  onExploreMasterplans,
}: HeroSectionProps) {
  const activeSlides = useMemo(() => {
    const enabled = slides.filter((s) => s.enabled && s.imageUrl.trim());
    return enabled.length > 0 ? enabled : DEFAULT_HERO_SLIDES;
  }, [slides]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const safeIndex = currentIndex % activeSlides.length;
  const activeSlide = activeSlides[safeIndex];

  const intervalMs = Math.max(3, Math.min(20, settings.slideIntervalSec || 6)) * 1000;

  useEffect(() => {
    if (activeSlides.length <= 1) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [activeSlides.length, intervalMs]);

  const codeItems = useMemo(
    () =>
      settings.heroCodes
        .split('·')
        .map((c) => c.trim())
        .filter(Boolean),
    [settings.heroCodes]
  );

  const goPrev = () =>
    setCurrentIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % activeSlides.length);

  return (
    <section className="relative pt-[64px] lg:pt-[70px] bg-white">
      {/* Full-Bleed Architectural Canvas */}
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] xl:min-h-[710px] overflow-hidden bg-[#081C38] flex items-end">
        {/* Auto-Rotating Crossfade Background Photography */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 pointer-events-none select-none"
          >
            {activeSlide.cropMode === 'svg-crop' && activeSlide.viewBox ? (
              <svg
                viewBox={activeSlide.viewBox}
                preserveAspectRatio="xMaxYMid slice"
                className="w-full h-full"
                role="img"
                aria-label={activeSlide.label}
              >
                <image
                  href={activeSlide.imageUrl}
                  x="0"
                  y="0"
                  width={activeSlide.imgW || 1248}
                  height={activeSlide.imgH || 832}
                />
              </svg>
            ) : (
              <picture className="w-full h-full">
                {activeSlide.imageAvifUrl && (
                  <source srcSet={activeSlide.imageAvifUrl} type="image/avif" />
                )}
                <img
                  src={activeSlide.imageUrl}
                  alt={activeSlide.label}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    activeSlide.objectPosition === 'right' ? 'object-right' : 'object-center'
                  }`}
                />
              </picture>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile Solid Navy Contrast Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#081C38]/66 md:hidden"
        />

        {/* Desktop Directional Architectural Navy Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(96deg, rgba(8,28,56,0.94) 0%, rgba(8,28,56,0.84) 36%, rgba(8,28,56,0.48) 60%, rgba(8,28,56,0.12) 84%, rgba(8,28,56,0.06) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(180deg, rgba(8,28,56,0) 0%, rgba(8,28,56,0.74) 100%)',
          }}
        />
        {/* Subtle Architectural Hairline Grid Overlay (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%] blueprint-grid-light opacity-30 hidden sm:block"
        />

        {/* Hero Foreground Editorial Content */}
        <div className="relative z-10 w-full mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-12 sm:pt-20 pb-9 sm:pb-12 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-end">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 xl:col-span-7"
            >
              <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                {settings.heroEyebrow}
              </p>

              <h1
                className="mt-3.5 text-[2rem] sm:text-[3rem] lg:text-[3.7rem] xl:text-[4.05rem] font-bold tracking-[-0.032em] leading-[1.06] text-white"
                style={{ textWrap: 'balance' }}
              >
                {settings.heroHeadline}
              </h1>

              <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.66] text-white/92 max-w-[54ch]">
                {settings.heroSubhead}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-white inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[14px] font-semibold cursor-pointer whitespace-nowrap min-h-[46px]"
                >
                  <span>{settings.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#0F4C9C]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/55 bg-[#081C38]/50 backdrop-blur-[2px] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-white/15 hover:border-white transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
                >
                  <span>{settings.heroSecondaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {codeItems.length > 0 && (
                <div className="mt-7 sm:mt-8 pt-4 sm:pt-5 border-t border-white/25 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] sm:text-[12.5px] text-white/92">
                  <span className="font-semibold text-[#93C5FD] uppercase tracking-[0.12em] text-[11px]">
                    Codes
                  </span>
                  {codeItems.map((code, i) => (
                    <span key={code} className="inline-flex items-center gap-2.5">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-white/40">
                          ·
                        </span>
                      )}
                      <span>{code}</span>
                    </span>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Right Column: Slide Controls + Masterplan Trigger */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 xl:col-span-5 flex flex-col items-stretch lg:items-end gap-3"
            >
              <button
                type="button"
                onClick={onExploreMasterplans}
                className="group w-full sm:w-auto lg:w-[330px] text-left bg-white hover:bg-[#F7FAFE] border border-white rounded-sm p-4 sm:p-5 transition-colors cursor-pointer shadow-[0_18px_42px_-20px_rgba(8,28,56,0.65)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0F4C9C]">
                    Clinical Planning Sheet
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#0F4C9C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
                <div className="mt-1.5 text-[14.5px] font-bold text-[#081C38] leading-snug">
                  Inspect Sample Hospital Masterplan
                </div>
                <p className="mt-1 text-[12.5px] leading-[1.48] text-[#475569]">
                  Clean/dirty zoning, ICU pressure cascade &amp; BIM layout breakdown.
                </p>
              </button>

              {activeSlides.length > 1 && (
                <div className="w-full sm:w-auto lg:w-[330px] flex items-center justify-between gap-3 bg-[#081C38]/75 backdrop-blur-sm border border-white/20 rounded-sm px-3.5 py-2.5 text-white">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#93C5FD] tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(activeSlides.length).padStart(2, '0')} · {activeSlide.label}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      {activeSlides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`Show slide ${idx + 1}: ${s.label}`}
                          className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-[3px] transition-all ${
                              idx === safeIndex
                                ? 'w-7 bg-[#93C5FD]'
                                : 'w-3.5 bg-white/35 group-hover:bg-white/65'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous hero image"
                      className="w-8 h-8 rounded-sm border border-white/25 hover:bg-white/15 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next hero image"
                      className="w-8 h-8 rounded-sm border border-white/25 hover:bg-white/15 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Grounded 4-Column Architectural Index Strip */}
      <div className="border-b border-[#D6E0EC] bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-[#D6E0EC]">
            {HERO_DOCK_ITEMS.map((item, idx) => (
              <button
                key={item.number}
                type="button"
                onClick={() => onNavigate(item.route, item.facilityFilter)}
                className={`group relative text-left py-5 sm:py-6 transition-colors hover:bg-[#F3F6FA] cursor-pointer flex flex-col justify-between ${
                  idx % 2 === 1 ? 'sm:pl-6 sm:border-l sm:border-[#D6E0EC]' : 'sm:pr-6'
                } ${idx >= 2 ? 'sm:border-t sm:border-[#D6E0EC] lg:border-t-0' : ''} ${
                  idx === 2 ? 'lg:pl-6 lg:pr-6 lg:border-l lg:border-[#D6E0EC]' : ''
                } ${idx === 3 ? 'lg:pl-6 lg:pr-0' : ''} ${idx === 0 ? 'lg:pl-0' : ''} ${
                  idx === 1 ? 'lg:pr-6' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#0F4C9C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                />
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11.5px] font-mono font-semibold text-[#0F4C9C] tabular-nums">
                    {item.number}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0F4C9C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
                <div className="mt-2.5 sm:mt-3">
                  <h2 className="text-[15px] font-bold text-[#081C38] group-hover:text-[#0F4C9C] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] leading-[1.48] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
