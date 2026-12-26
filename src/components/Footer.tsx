import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Shield,
  Youtube,
} from 'lucide-react';
import { FOOTER_NAV_ITEMS, HQ_DETAILS } from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import type { SiteSettings } from '../lib/archoraStore';
import { ArchoraLogo } from './ArchoraLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  settings?: SiteSettings;
}

export function Footer({ onNavigate, settings }: FooterProps) {
  const phoneDisplay = settings?.phoneDisplay || HQ_DETAILS.phoneDisplay;
  const phoneHref = settings?.phoneHref || HQ_DETAILS.phoneHref;
  const email = settings?.email || HQ_DETAILS.email;
  const footerSummary = settings?.footerSummary || HQ_DETAILS.footerSummary;
  const hours = settings?.hours || HQ_DETAILS.hours;
  const socialLinks = [
    { label: 'Instagram', href: 'https://www.instagram.com/archoraofficial', icon: Instagram },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/archora/?viewAsMember=true', icon: Linkedin },
    { label: 'Facebook', href: 'https://www.facebook.com/share/1EpNTof8Wi/?mibextid=wwXIfr', icon: Facebook },
    { label: 'YouTube', href: 'https://www.youtube.com/@Archoraofficial', icon: Youtube },
  ];
  return (
    <footer className="bg-[#081C38] text-white border-t border-[#163661]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <ArchoraLogo tone="light" />
            </a>
            <p className="mt-4 text-[14px] leading-[1.65] text-slate-300 max-w-sm">
              Specialized Healthcare Architecture, Clinical Planning &amp; Engineering Consultancy
              serving India, Africa, and international markets. Turnkey execution available across
              India through ARCHORA execution partners.
            </p>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="mt-6 inline-flex items-center gap-2 rounded btn-white px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>Schedule a Feasibility Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              Practice
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={`${item.route}-${item.label}`}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[13.5px] text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines Column */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              Disciplines
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-300">
              <li>
                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Hospital Master Planning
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
                  Clinical Zoning &amp; Design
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
                  Healthcare MEPF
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
                  Clinical Interiors &amp; Healing Environments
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
                  35+ Facility Typologies
                </a>
              </li>
            </ul>
          </div>

          {/* Global HQ Column */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              Global Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-[13.5px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="leading-[1.55] text-white">
                    {footerSummary}
                  </p>
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="inline-block text-[12px] text-[#93C5FD] hover:text-white transition-colors"
                  >
                    View Registered Office Address
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#93C5FD] shrink-0" />
                <a
                  href={phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#93C5FD] shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-slate-300/90">
          <p>
            © {new Date().getFullYear()} ARCHORA Healthcare Architecture ({HQ_DETAILS.domain}). All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span>{hours}</span>
            <div className="flex items-center gap-2" aria-label="ARCHORA social media">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#93C5FD] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href="#/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admin');
              }}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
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
