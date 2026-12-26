import { useState, useEffect, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';
import {
  FACILITY_FORM_OPTIONS,
  BED_SCALE_OPTIONS,
  PROJECT_STAGE_OPTIONS,
  PROJECT_COUNTRIES,
  ENGAGEMENT_SCOPE_OPTIONS,
  HQ_DETAILS,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { appendInquiry, type SiteSettings } from '../lib/archoraStore';

interface ContactPageProps {
  selectedFacilityType: string;
  onNavigate: (route: PageRoute) => void;
  onInquirySaved?: () => void;
  settings?: SiteSettings;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  country: string;
  city: string;
  scope: string;
  facilityType: string;
  bedScale: string;
  projectStage: string;
  brief: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
}

export function ContactPage({
  selectedFacilityType,
  onNavigate,
  onInquirySaved,
  settings,
}: ContactPageProps) {
  const hqAddress = settings?.address || HQ_DETAILS.address;
  const hqPhoneDisplay = settings?.phoneDisplay || HQ_DETAILS.phoneDisplay;
  const hqPhoneHref = settings?.phoneHref || HQ_DETAILS.phoneHref;
  const hqEmail = settings?.email || HQ_DETAILS.email;
  const hqHours = settings?.hours || HQ_DETAILS.hours;
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    country: 'India',
    city: '',
    scope: 'Global Design & Advisory',
    facilityType: selectedFacilityType || 'Hospital',
    bedScale: '31 – 100 Beds',
    projectStage: 'Land / Floorplate Secured',
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (selectedFacilityType && FACILITY_FORM_OPTIONS.includes(selectedFacilityType)) {
      setForm((prev) => ({ ...prev, facilityType: selectedFacilityType }));
    }
  }, [selectedFacilityType]);

  const handleCountryChange = (nextCountry: string) => {
    setForm((prev) => ({
      ...prev,
      country: nextCountry,
      scope: nextCountry !== 'India' ? 'Global Design & Advisory' : prev.scope,
    }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a valid phone or WhatsApp number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city or region.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    appendInquiry({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      country: form.country,
      scope: form.scope,
      city: `${form.city.trim()}, ${form.country}`,
      facilityType: form.facilityType,
      bedScale: form.bedScale,
      projectStage: form.projectStage,
      brief: form.brief.trim(),
    });
    onInquirySaved?.();
    setSubmitted({ ...form });
  };

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const isIndiaSelected = form.country === 'India';

  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Project Scoping & Feasibility"
        title="Schedule a Feasibility Call."
        description="30-minute scoping review with a senior healthcare architect covering site feasibility, bed-mix sizing, accreditation targets (JCI, HBN, COHSASA, or NABH), and delivery scope across India, Africa, or international markets."
        currentLabel="Contact"
        onNavigate={onNavigate}
      />

      <section className="band-mist border-b border-[#DCE4EF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Headquarters Card (Retains Full Registered Address for Local SEO) */}
          <aside className="lg:col-span-5 rounded border border-[#DCE4EF] bg-[#0B2545] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[11.5px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                Global Headquarters · Mumbai MMR
              </div>
              <h2 className="mt-2.5 text-[1.5rem] font-bold text-white">
                ARCHORA Architecture Desk
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-300">
                Serving hospital promoters, doctors, and institutional investors across India,
                Africa, the Gulf, and international markets.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4.5 h-4.5 text-[#93C5FD] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Registered Studio Address
                    </div>
                    <a
                      href={HQ_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-[14px] leading-[1.6] text-slate-100 hover:text-white transition-colors"
                    >
                      {hqAddress}
                    </a>
                    <a
                      href={HQ_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#93C5FD] hover:text-white"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4.5 h-4.5 text-[#93C5FD] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Phone &amp; WhatsApp
                    </div>
                    <div className="mt-1 flex items-center gap-3 flex-wrap">
                      <a href={hqPhoneHref} className="text-[15px] font-semibold text-white hover:text-[#93C5FD] tabular-nums">
                        {hqPhoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(hqPhoneDisplay, 'phone')}
                        className="inline-flex items-center gap-1 text-[12px] text-slate-300 hover:text-white cursor-pointer"
                      >
                        {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-[#93C5FD]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4.5 h-4.5 text-[#93C5FD] mt-1 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Direct Email
                    </div>
                    <div className="mt-1 flex items-center gap-3 flex-wrap">
                      <a href={`mailto:${hqEmail}`} className="text-[15px] font-semibold text-white hover:text-[#93C5FD] break-all">
                        {hqEmail}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(hqEmail, 'email')}
                        className="inline-flex items-center gap-1 text-[12px] text-slate-300 hover:text-white cursor-pointer"
                      >
                        {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-[#93C5FD]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4.5 h-4.5 text-[#93C5FD] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Studio Hours
                    </div>
                    <p className="mt-1 text-[14px] text-slate-200">{hqHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[12.5px] text-slate-300">India &amp; Africa Project Desk</span>
              <a
                href={HQ_DETAILS.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/25 px-4 py-2 text-[13px] font-medium text-white hover:bg-white/10 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </aside>

          {/* Smart Scoping Form */}
          <div className="lg:col-span-7 arch-card p-6 sm:p-9">
            {submitted ? (
              <div className="h-full min-h-[420px] flex flex-col items-start justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded border border-[#C6D8EC] bg-[#EDF3FA] text-[#0F4C9C]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="mt-5 text-[1.6rem] font-bold text-[#0B2545]">
                  Feasibility Call Request Received
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569] max-w-lg">
                  Thank you, <span className="font-semibold text-[#0B2545]">{submitted.fullName}</span>.
                  Our senior healthcare architecture team will review your{' '}
                  <span className="font-medium text-[#0F4C9C]">{submitted.scope}</span> inquiry for a{' '}
                  <span className="text-[#0B2545]">{submitted.facilityType}</span> ({submitted.bedScale})
                  in <span className="text-[#0B2545]">{submitted.city}, {submitted.country}</span> and
                  respond within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-7 btn-outline rounded px-5 py-2.5 text-[13.5px] font-semibold cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Dr. Rajesh Deshmukh"
                      className={`w-full rounded bg-white border px-3.5 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C] ${
                        errors.fullName ? 'border-rose-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.fullName && <p className="mt-1 text-[12px] text-rose-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+254 700 000 000 / +91 98200 00000"
                      className={`w-full rounded bg-white border px-3.5 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C] tabular-nums ${
                        errors.phone ? 'border-rose-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-[12px] text-rose-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-email" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="director@hospital.org"
                      className={`w-full rounded bg-white border px-3.5 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C] ${
                        errors.email ? 'border-rose-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-[12px] text-rose-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-country" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Project Country *
                    </label>
                    <select
                      id="c-country"
                      value={form.country}
                      onChange={(e) => handleCountryChange(e.target.value)}
                      className="w-full h-[42px] rounded bg-white border border-[#CBD5E1] px-3.5 text-[14px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                    >
                      {PROJECT_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                  <div>
                    <label htmlFor="c-city" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      City / Region *
                    </label>
                    <input
                      id="c-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      placeholder={isIndiaSelected ? 'Mumbai, Pune, Bengaluru...' : 'Nairobi, Lagos, Accra...'}
                      className={`w-full rounded bg-white border px-3.5 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C] ${
                        errors.city ? 'border-rose-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.city && <p className="mt-1 text-[12px] text-rose-600">{errors.city}</p>}
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Engagement Scope
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ENGAGEMENT_SCOPE_OPTIONS.map((option) => {
                        const disabled = option === 'India Turnkey Delivery' && !isIndiaSelected;
                        const active = form.scope === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={disabled}
                            onClick={() => setForm((prev) => ({ ...prev, scope: option }))}
                            className={`h-[42px] px-2.5 rounded border text-[12px] font-semibold transition-colors ${
                              disabled
                                ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                                : active
                                  ? 'bg-[#0B2545] border-[#0B2545] text-white cursor-pointer'
                                  : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0F4C9C] cursor-pointer'
                            }`}
                          >
                            {option === 'Global Design & Advisory' ? 'Global Design' : 'India Turnkey'}
                          </button>
                        );
                      })}
                    </div>
                    {!isIndiaSelected && (
                      <p className="mt-1 text-[11.5px] text-[#64748B]">
                        Turnkey execution is India-only. International projects are delivered via Global Design &amp; Advisory with your local AoR.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label htmlFor="c-type" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Facility Type
                    </label>
                    <select
                      id="c-type"
                      value={form.facilityType}
                      onChange={(e) => setForm((prev) => ({ ...prev, facilityType: e.target.value }))}
                      className="w-full h-[42px] rounded bg-white border border-[#CBD5E1] px-3 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                    >
                      {FACILITY_FORM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-beds" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Target Scale
                    </label>
                    <select
                      id="c-beds"
                      value={form.bedScale}
                      onChange={(e) => setForm((prev) => ({ ...prev, bedScale: e.target.value }))}
                      className="w-full h-[42px] rounded bg-white border border-[#CBD5E1] px-3 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                    >
                      {BED_SCALE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-stage" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                      Project Stage
                    </label>
                    <select
                      id="c-stage"
                      value={form.projectStage}
                      onChange={(e) => setForm((prev) => ({ ...prev, projectStage: e.target.value }))}
                      className="w-full h-[42px] rounded bg-white border border-[#CBD5E1] px-3 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                    >
                      {PROJECT_STAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-brief" className="block text-[13px] font-semibold text-[#0B2545] mb-1.5">
                    Project Brief
                  </label>
                  <textarea
                    id="c-brief"
                    rows={4}
                    value={form.brief}
                    onChange={(e) => setForm((prev) => ({ ...prev, brief: e.target.value }))}
                    placeholder="Share plot size, target specialties, desired timeline, or accreditation target (JCI, UK HBN, COHSASA, NABH/NABL)..."
                    className="w-full rounded bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[14px] text-[#0B2545] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[12.5px] text-[#64748B]">
                    Confidential scoping review · NDA available on request
                  </span>
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded px-7 py-3 text-[14px] font-semibold cursor-pointer"
                  >
                    <span>Schedule a Feasibility Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
