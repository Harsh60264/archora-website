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
      setScrolled(window.scrollY > 28);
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

  return (
    <>
      {/* Subtle tap-outside backdrop for mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[#02040a]/60 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 z-50 px-2.5 sm:px-5 lg:px-8 pt-2 sm:pt-2.5 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1400px] rounded-2xl transition-all duration-300 glass-nav ${
            scrolled ? 'border-white/18 shadow-[0_18px_46px_-14px_rgba(0,0,0,0.92)]' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-2.5 sm:gap-4 px-3 sm:px-5 lg:px-6 h-[52px] sm:h-[58px] lg:h-[62px]">
            {/* Left Official ARCHORA Brand Logo */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B] rounded-xl shrink-0"
              aria-label="ARCHORA Home"
            >
              <ArchoraLogo />
            </a>

            {/* Center Multi-Page Navigation Links (enabled from lg:1024px upward) */}
            <nav
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-7"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[12.5px] xl:text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:text-[#E5C17B] ${
                      isActive ? 'text-white' : 'text-slate-300/90 hover:text-[#E5C17B]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#38BDF8]/80 via-[#E5C17B] to-[#CFA252]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right CTA + Mobile Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full btn-gold px-4 xl:px-5 py-2 text-[12.5px] xl:text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/14 bg-white/[0.05] text-slate-100 hover:border-[#E5C17B]/50 hover:text-[#E5C17B] transition-colors cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Compact Multi-Page Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden overflow-hidden border-t border-white/10"
              >
                <nav
                  className="px-3 py-3 grid grid-cols-2 gap-1.5 max-h-[calc(100svh-76px)] overflow-y-auto"
                  aria-label="Mobile Navigation"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = currentRoute === item.route;
                    return (
                      <a
                        key={item.route}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.route);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap truncate transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#E5C17B]/18 to-[#38BDF8]/10 text-[#F4DEAB] border border-[#E5C17B]/35'
                            : 'text-slate-200 hover:bg-white/[0.06] hover:text-white border border-transparent'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/contact');
                    }}
                    className="col-span-2 mt-1 inline-flex items-center justify-center gap-2 rounded-full btn-gold px-5 py-2.5 text-[13px] font-semibold sm:hidden"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
