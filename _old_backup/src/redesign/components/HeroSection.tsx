import { type MouseEvent, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Microscope,
  LayoutGrid,
  Compass,
} from 'lucide-react';
import { HERO_DOCK_ITEMS, type FacilityVertical } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExploreMasterplans: () => void;
  onSelectDockItem: (route: PageRoute, filter?: FacilityVertical) => void;
}

const DOCK_ICONS = [Building2, GraduationCap, Microscope, LayoutGrid];

const CAD_DRAW_TRANSITION = {
  duration: 2.1,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function HeroSection({
  onBookConsultation,
  onExploreMasterplans,
  onSelectDockItem,
}: HeroSectionProps) {
  const [hoveredDock, setHoveredDock] = useState(0);

  // Subtle interactive pointer parallax on desktop for luxury depth
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 24, mass: 0.6 });

  const visualShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const visualShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const wireShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const wireShiftY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative lg:min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[68px] sm:pt-[82px] lg:pt-[86px] pb-4 sm:pb-6 lg:pb-7"
      style={{
        background:
          'radial-gradient(ellipse 68% 62% at 78% 36%, rgba(14, 116, 179, 0.28) 0%, rgba(10, 28, 56, 0.65) 45%, #07101f 100%)',
      }}
    >
      {/* Subtle architectural CAD background grid */}
      <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-90" />

      {/* Warm twilight brass, cerulean azure & healing teal ambient depth auras */}
      <div
        className="pointer-events-none absolute top-[14%] left-[6%] w-[520px] h-[380px] blur-[150px] opacity-28"
        style={{ background: 'radial-gradient(circle, #ECC878 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute top-[8%] right-[6%] w-[640px] h-[480px] blur-[160px] opacity-32"
        style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-[8%] left-[36%] w-[460px] h-[300px] blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, #2DD4BF 0%, transparent 72%)' }}
      />

      {/* Cinematic Right-Side Twilight Hospital Visual with Parallax + Slow Ken Burns Zoom */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ x: visualShiftX, y: visualShiftY }}
          className="absolute -right-[2%] top-[5%] sm:top-[6%] w-[104%] lg:w-[71%] xl:w-[69%] h-[78%] sm:h-[83%] lg:h-[86%] overflow-hidden"
        >
          <div className="relative w-full h-full animate-ken-burns origin-[72%_52%]">
            <svg
              viewBox="455 106 889 522"
              preserveAspectRatio="xMaxYMid slice"
              className="w-full h-full select-none opacity-100 saturate-[1.12] contrast-[1.04]"
              role="img"
              aria-label="Futuristic twilight hospital and medical campus transitioning from cyan CAD blueprint wireframe to illuminated glass architecture"
            >
              <image
                href="/assets/aistudio/download_e182bc32.jpg"
                x="0"
                y="0"
                width="1344"
                height="756"
              />
            </svg>
          </div>

          {/* Seamless Midnight Sapphire twilight feathering */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #07101f 0%, rgba(7,16,31,0.92) 10%, rgba(8,22,46,0.4) 29%, rgba(8,22,46,0.04) 56%, rgba(7,16,31,0.22) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #07101f 0%, rgba(7,16,31,0.34) 13%, rgba(7,16,31,0) 34%, rgba(7,16,31,0) 74%, rgba(7,16,31,0.9) 95%, #07101f 100%)',
            }}
          />
        </motion.div>

        {/* Mobile/Tablet sapphire readability veil */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,16,31,0.78) 0%, rgba(10,24,48,0.62) 48%, rgba(7,16,31,0.94) 100%)',
          }}
        />
      </div>

      {/* Animated Glowing Cyan & Champagne-Gold CAD Blueprint Wireframe Draw */}
      <motion.svg
        style={{ x: wireShiftX, y: wireShiftY }}
        className="pointer-events-none absolute inset-0 w-full h-full z-[1] opacity-75"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroCyanLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="heroGoldLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5C17B" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#E5C17B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E5C17B" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M 52 165 V 742"
          stroke="url(#heroGoldLine)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ ...CAD_DRAW_TRANSITION, delay: 0.12 }}
        />
        <motion.path
          d="M 44 206 H 555"
          stroke="url(#heroCyanLine)"
          strokeWidth="0.9"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ ...CAD_DRAW_TRANSITION, delay: 0.2 }}
        />
        <motion.path
          d="M 40 704 H 710"
          stroke="url(#heroGoldLine)"
          strokeWidth="0.9"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={{ ...CAD_DRAW_TRANSITION, delay: 0.3 }}
        />
        <motion.path
          d="M 118 220 L 245 186 L 245 702 M 118 220 V 702 M 118 310 L 245 276 M 118 400 L 245 366 M 118 490 L 245 456 M 118 580 L 245 546"
          stroke="#38BDF8"
          strokeWidth="0.7"
          strokeOpacity="0.16"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 522 198 H 644 V 692 M 548 164 L 548 704 M 522 182 L 676 182"
          stroke="#38BDF8"
          strokeWidth="0.9"
          strokeOpacity="0.44"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.3, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 540 182 L 556 182 M 548 174 L 548 190 M 460 704 L 476 704 M 468 696 L 468 712"
          stroke="#E5C17B"
          strokeWidth="1.25"
          strokeOpacity="0.75"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.85 }}
        />
        <motion.path
          d="M 480 650 A 150 150 0 0 1 780 650"
          stroke="url(#heroCyanLine)"
          strokeWidth="0.85"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.45 }}
          transition={{ duration: 2.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>

      {/* Main Hero Copy & Action Block */}
      <div className="relative z-10 flex-1 flex items-center w-full mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12">
        <div className="max-w-[650px] w-full">
          {/* Eyebrow Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#ECC878]/50 bg-gradient-to-r from-[#241E14]/80 via-[#10203B]/80 to-[#0B2235]/80 backdrop-blur-md px-3 sm:px-3.5 py-1.5 shadow-[0_0_28px_-8px_rgba(236,200,120,0.52)]"
          >
            <Building2 className="w-3.5 h-3.5 text-[#ECC878] shrink-0" />
            <span className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.11em] text-[#F9E7BC] uppercase leading-[1.3]">
              Next-Gen Healthcare Architecture &amp; Turnkey Infrastructure
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 text-[1.92rem] min-[390px]:text-[2.15rem] sm:text-[3.15rem] lg:text-[3.85rem] xl:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.07] text-white"
            style={{ textWrap: 'balance' }}
          >
            Designing Iconic <span className="text-gold-gradient">Hospitals,</span> Clinics &amp;{' '}
            <span className="text-azure-gradient">Medical Campuses.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 sm:mt-5 max-w-[540px] text-[14.5px] sm:text-[17px] leading-[1.58] sm:leading-[1.62] text-slate-300 font-normal"
          >
            From AI-Assisted 3D Master Planning &amp; Day-1 NABH Compliance to Complete Turnkey
            Commissioning Across India &amp; Global Markets.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3"
          >
            <button
              type="button"
              onClick={onBookConsultation}
              className="btn-white-glow inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-semibold tracking-[-0.01em] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
            >
              <span>Book Architecture Consultation</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onExploreMasterplans}
              className="glass-panel glass-panel-hover inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-medium text-slate-100 hover:text-[#F4DEAB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
            >
              <Compass className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>Explore 3D Masterplans</span>
            </button>
          </motion.div>

          {/* Clean unboxed compliance & scale trust strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-7 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[11.5px] sm:text-[12.5px] font-medium text-slate-400"
          >
            <span className="text-[#5EEAD4] font-mono">NABH · NABL · NMC · AERB</span>
            <span aria-hidden="true" className="text-sky-400/50">/</span>
            <span className="text-slate-200">35 Facility Typologies</span>
            <span aria-hidden="true" className="text-sky-400/50 hidden min-[380px]:inline">/</span>
            <span className="text-[#F5E0B0]">100% Healthcare Exclusive</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Card Interactive Capability Dock (compact 2x2 on phones, 4-col on desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 mt-2 sm:mt-0"
      >
        <div className="glass-nav rounded-2xl p-1.5 sm:p-2.5 grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2.5 items-stretch">
          {HERO_DOCK_ITEMS.map((item, idx) => {
            const Icon = DOCK_ICONS[idx];
            const isActive = hoveredDock === idx;
            const accent = [
              { ring: 'border-[#ECC878]/50 bg-[#ECC878]/14 text-[#F8E5B4]', num: 'text-[#ECC878]' },
              { ring: 'border-[#38BDF8]/45 bg-[#38BDF8]/14 text-[#7DD3FC]', num: 'text-[#38BDF8]' },
              { ring: 'border-[#2DD4BF]/45 bg-[#2DD4BF]/14 text-[#5EEAD4]', num: 'text-[#2DD4BF]' },
              { ring: 'border-[#ECC878]/45 bg-[#0EA5E9]/14 text-[#F5E0B0]', num: 'text-[#ECC878]' },
            ][idx];
            return (
              <button
                key={item.number}
                type="button"
                onMouseEnter={() => setHoveredDock(idx)}
                onFocus={() => setHoveredDock(idx)}
                onClick={() => onSelectDockItem(item.route, item.facilityFilter)}
                className={`group text-left h-full flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ECC878] ${
                  isActive
                    ? 'bg-gradient-to-br from-[#ECC878]/18 via-[#122645]/95 to-[#0C1D36]/95 border border-[#ECC878]/60 shadow-[0_0_28px_-10px_rgba(236,200,120,0.52)]'
                    : 'bg-[#0C1C34]/70 border border-sky-200/12 hover:border-[#38BDF8]/45 hover:bg-[#112543]/85'
                }`}
              >
                <div
                  className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg border shrink-0 transition-colors ${accent.ring}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 w-full flex-1">
                  <div className="text-[12px] sm:text-[13.5px] font-semibold text-white group-hover:text-[#F8E5B4] transition-colors leading-snug sm:truncate tabular-nums">
                    <span className={`${accent.num} font-mono font-semibold mr-1`}>{item.number}</span>
                    <span className="text-sky-300/40 mr-1 hidden sm:inline">/</span>
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[10.5px] sm:text-[11.5px] text-slate-300/80 leading-snug line-clamp-2 sm:line-clamp-1">
                    {item.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
