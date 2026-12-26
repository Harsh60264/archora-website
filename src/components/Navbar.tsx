import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { ArchoraLogo } from './ArchoraLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isNavItemActive = (route: PageRoute) => {
    if (route === '/markets/africa' && (currentRoute === '/markets/africa' || currentRoute === '/markets/india')) {
      return true;
    }
    return currentRoute === route;
  };

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[#0B2545]/30 lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-white border-[#CFD9E6] shadow-[0_2px_12px_-4px_rgba(11,37,69,0.08)]'
            : 'bg-white/96 backdrop-blur-sm border-[#DCE4EF]'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 h-[64px] lg:h-[70px]">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C9C] rounded shrink-0"
              aria-label="ARCHORA Home"
            >
              <ArchoraLogo tone="dark" />
            </a>

            {/* Zone 2: Clean Single-Line Navigation */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-8"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item.route);
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:text-[#0F4C9C] ${
                      isActive ? 'text-[#0B2545]' : 'text-[#475569] hover:text-[#0F4C9C]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F4C9C]"
                        transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded btn-primary px-4 lg:px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2545] focus-visible:ring-offset-2"
              >
                <span>Book Scoping Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#DCE4EF] bg-white text-[#0B2545] hover:border-[#0F4C9C] hover:text-[#0F4C9C] transition-colors cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Crisp White Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#DCE4EF] bg-white"
            >
              <nav
                className="mx-auto max-w-[1360px] px-4 py-4 grid grid-cols-2 gap-1.5 max-h-[calc(100svh-70px)] overflow-y-auto"
                aria-label="Mobile Navigation"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = isNavItemActive(item.route);
                  return (
                    <a
                      key={item.route}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.route);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-3 py-2.5 rounded text-[14px] font-medium whitespace-nowrap truncate transition-colors ${
                        isActive
                          ? 'bg-[#EDF3FA] text-[#0F4C9C] border border-[#C6D8EC]'
                          : 'text-[#334155] hover:bg-[#F4F7FB] hover:text-[#0B2545] border border-transparent'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}

                <a
                  href="#/markets/africa"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/markets/africa');
                  }}
                  className={`px-3 py-2 rounded text-[13px] font-medium transition-colors border ${
                    currentRoute === '/markets/africa'
                      ? 'bg-[#EDF3FA] text-[#0F4C9C] border-[#C6D8EC]'
                      : 'text-[#475569] border-[#DCE4EF] bg-[#F4F7FB]'
                  }`}
                >
                  Africa Market
                </a>
                <a
                  href="#/markets/india"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/markets/india');
                  }}
                  className={`px-3 py-2 rounded text-[13px] font-medium transition-colors border ${
                    currentRoute === '/markets/india'
                      ? 'bg-[#EDF3FA] text-[#0F4C9C] border-[#C6D8EC]'
                      : 'text-[#475569] border-[#DCE4EF] bg-[#F4F7FB]'
                  }`}
                >
                  India Turnkey
                </a>

                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/contact');
                  }}
                  className="col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded btn-primary px-5 py-3 text-[13.5px] font-semibold sm:hidden"
                >
                  <span>Book Scoping Call</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
