import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, ExternalLink, Copy, Check, Shield } from 'lucide-react';
import { HQ_DETAILS, NAV_ITEMS } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { ArchoraLogo } from './ArchoraLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(HQ_DETAILS.address).catch(() => {});
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <footer
      className="relative border-t border-sky-200/10"
      style={{
        background:
          'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(56, 189, 248, 0.1) 0%, transparent 70%), linear-gradient(180deg, #061020 0%, #040a16 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.45) 28%, rgba(236,200,120,0.6) 52%, rgba(45,212,191,0.35) 78%, transparent 100%)',
        }}
      />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 sm:gap-10 pb-8 sm:pb-12 border-b border-sky-200/10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              <ArchoraLogo />
            </a>
            <p className="mt-4 text-[14px] leading-[1.65] text-slate-400 max-w-sm">
              India’s premier specialized Healthcare Architecture &amp; Turnkey Infrastructure firm.
              Delivering NABH, NABL, NMC &amp; AERB compliant hospitals and medical campuses across
              India and worldwide.
            </p>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full btn-gold px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Pages Column */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E5C17B]">
              Navigation
            </h3>
            <ul className="mt-3.5 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-2.5 gap-x-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[13.5px] text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verticals Column */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
              Specialties
            </h3>
            <ul className="mt-3.5 sm:mt-4 space-y-2 sm:space-y-2.5 text-[13.5px] text-slate-400">
              <li>
                <a
                  href="#/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/facilities');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Hospitals &amp; ICUs
                </a>
              </li>
              <li>
                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Modular OT Suites
                </a>
              </li>
              <li>
                <a
                  href="#/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/facilities');
                  }}
                  className="hover:text-white transition-colors"
                >
                  AERB Diagnostics
                </a>
              </li>
              <li>
                <a
                  href="#/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/facilities');
                  }}
                  className="hover:text-white transition-colors"
                >
                  IVF &amp; Mother-Child
                </a>
              </li>
              <li>
                <a
                  href="#/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/facilities');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Medical Colleges
                </a>
              </li>
            </ul>
          </div>

          {/* Working Headquarters Location Column */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E5C17B]">
              Headquarters
            </h3>
            <ul className="mt-3.5 sm:mt-4 space-y-3 text-[13.5px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5C17B] mt-0.5 shrink-0" />
                <div className="space-y-1.5">
                  <a
                    href={HQ_DETAILS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block leading-[1.55] text-slate-300 hover:text-[#F4DEAB] transition-colors"
                  >
                    {HQ_DETAILS.address}
                  </a>
                  <div className="flex items-center gap-3 text-[12px]">
                    <a
                      href={HQ_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-[#7DD3FC] transition-colors font-medium"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-[#E5C17B] transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3 h-3 text-[#E5C17B]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5C17B] shrink-0" />
                <a href={HQ_DETAILS.phoneHref} className="hover:text-[#E5C17B] transition-colors tabular-nums">
                  {HQ_DETAILS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#E5C17B] shrink-0" />
                <a href={`mailto:${HQ_DETAILS.email}`} className="hover:text-[#E5C17B] transition-colors break-all">
                  {HQ_DETAILS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-slate-500">
          <p>© {new Date().getFullYear()} ARCHORA Healthcare Architecture ({HQ_DETAILS.domain}). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{HQ_DETAILS.hours}</span>
            <a
              href="#/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admin');
              }}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#E5C17B] transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Studio</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
