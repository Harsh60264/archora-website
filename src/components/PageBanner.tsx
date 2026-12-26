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
    <section className="relative pt-[98px] sm:pt-[110px] lg:pt-[122px] pb-12 sm:pb-16 lg:pb-20 band-navy blueprint-grid-light border-b border-[#163661]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-slate-300">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#93C5FD] font-medium truncate">{currentLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-6 max-w-3xl"
        >
          <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
            {eyebrow}
          </p>
          <h1
            className="mt-3 text-[2.1rem] sm:text-[2.85rem] lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h1>
          <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-slate-200 max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
