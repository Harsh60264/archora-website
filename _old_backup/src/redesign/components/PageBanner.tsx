import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../hooks/usePageSeo';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  currentLabel,
  onNavigate,
}: PageBannerProps) {
  return (
    <section
      className="relative pt-[78px] sm:pt-[96px] lg:pt-[108px] pb-8 sm:pb-12 lg:pb-16 border-b border-sky-200/12 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 65% 85% at 86% 18%, rgba(14, 165, 233, 0.22) 0%, transparent 62%), radial-gradient(ellipse 52% 75% at 10% 88%, rgba(236, 200, 120, 0.14) 0%, transparent 62%), radial-gradient(ellipse 40% 60% at 50% 0%, rgba(45, 212, 191, 0.11) 0%, transparent 65%), linear-gradient(180deg, #07101f 0%, #0b1b33 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 cad-grid-bg opacity-75" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.45) 30%, rgba(236,200,120,0.55) 55%, rgba(45,212,191,0.35) 80%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Clean Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] sm:text-[12.5px] text-slate-300/80">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#ECC878] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-sky-300/50" />
          <span className="text-[#ECC878] font-medium truncate">{currentLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 sm:mt-5 max-w-3xl"
        >
          <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] text-[#5EEAD4] uppercase">
            {eyebrow}
          </p>
          <h1
            className="mt-2 sm:mt-3 text-[1.72rem] sm:text-[2.65rem] lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.1] text-white"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h1>
          <p className="mt-2.5 sm:mt-4 text-[14.5px] sm:text-[16.5px] leading-[1.6] sm:leading-[1.65] text-slate-200/90 max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
