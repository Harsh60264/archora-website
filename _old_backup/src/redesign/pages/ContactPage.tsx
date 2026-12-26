import { useState, useEffect, type FormEvent } from 'react';
import { motion } from 'framer-motion';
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
  HQ_DETAILS,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { appendInquiry } from '../lib/archoraStore';

interface ContactPageProps {
  selectedFacilityType: string;
  onNavigate: (route: PageRoute) => void;
  onInquirySaved?: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  city: string;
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
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = 'Enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city or country.';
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
      city: form.city.trim(),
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

  return (
    <>
      <PageBanner
        eyebrow="Free Architecture Consultation"
        title="Start Planning Your Healthcare Facility."
        description="Speak directly with ARCHORA’s leadership desk regarding site feasibility, NABH/NABL/AERB compliance, or turnkey execution anywhere in India and worldwide."
        currentLabel="Contact"
        onNavigate={onNavigate}
      />

      <section className="py-10 sm:py-16 lg:py-20 band-twilight border-t border-sky-200/12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {/* Headquarters Card */}
          <aside className="lg:col-span-5 surface-azure-tint rounded-2xl sm:rounded-3xl p-5 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="text-[12px] font-semibold tracking-[0.14em] text-[#5EEAD4] uppercase">
                Headquarters · Mumbai MMR
              </div>
              <h2 className="mt-2.5 text-[1.55rem] font-bold text-white">
                ARCHORA Studio &amp; Engineering Desk
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECC878]/40 bg-[#ECC878]/14 text-[#F5D68A] shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.1em] text-slate-400">Office Address</div>
                    <a
                      href={HQ_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-[14.5px] leading-[1.6] text-slate-200 hover:text-[#F4DEAB] transition-colors"
                    >
                      {HQ_DETAILS.address}
                    </a>
                    <a
                      href={HQ_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5C17B]/35 bg-[#E5C17B]/10 text-[#E5C17B] shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.1em] text-slate-400">Phone &amp; WhatsApp</div>
                    <div className="mt-1 flex items-center gap-3 flex-wrap">
                      <a href={HQ_DETAILS.phoneHref} className="text-[15.5px] font-semibold text-white hover:text-[#E5C17B] tabular-nums">
                        {HQ_DETAILS.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(HQ_DETAILS.phoneDisplay, 'phone')}
                        className="inline-flex items-center gap-1 text-[12px] text-slate-400 hover:text-[#E5C17B] cursor-pointer"
                      >
                        {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-[#E5C17B]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5C17B]/35 bg-[#E5C17B]/10 text-[#E5C17B] shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] uppercase tracking-[0.1em] text-slate-400">Direct Email</div>
                    <div className="mt-1 flex items-center gap-3 flex-wrap">
                      <a href={`mailto:${HQ_DETAILS.email}`} className="text-[14.5px] sm:text-[15.5px] font-semibold text-white hover:text-[#E5C17B] break-all">
                        {HQ_DETAILS.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(HQ_DETAILS.email, 'email')}
                        className="inline-flex items-center gap-1 text-[12px] text-slate-400 hover:text-[#E5C17B] cursor-pointer"
                      >
                        {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-[#E5C17B]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5C17B]/35 bg-[#E5C17B]/10 text-[#E5C17B] shrink-0">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.1em] text-slate-400">Studio Hours</div>
                    <p className="mt-1 text-[14.5px] text-slate-200">{HQ_DETAILS.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-slate-400">India &amp; Global Project Desk</span>
              <a
                href={HQ_DETAILS.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white hover:border-[#E5C17B]/50 hover:text-[#F4DEAB]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#E5C17B]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </aside>

          {/* Enhanced Consultation Form */}
          <div className="lg:col-span-7 glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[420px] flex flex-col items-start justify-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5C17B]/45 bg-[#E5C17B]/12 text-[#E5C17B]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="mt-5 text-[1.65rem] font-bold text-white">
                  Consultation Request Confirmed
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate-300 max-w-lg">
                  Thank you, <span className="font-semibold text-white">{submitted.fullName}</span>. Our
                  healthcare principals will review your{' '}
                  <span className="text-[#F4DEAB]">{submitted.facilityType}</span> ({submitted.bedScale})
                  brief in <span className="text-white">{submitted.city}</span> and respond at{' '}
                  <span className="text-white tabular-nums">{submitted.phone}</span> within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-7 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-[13.5px] font-medium text-white hover:border-[#E5C17B]/55 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Dr. Rajesh Deshmukh"
                      className={`w-full rounded-xl bg-[#0a1830]/90 border px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C17B] ${
                        errors.fullName ? 'border-rose-400/70' : 'border-sky-200/18'
                      }`}
                    />
                    {errors.fullName && <p className="mt-1.5 text-[12px] text-rose-300">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 98200 00000"
                      className={`w-full rounded-xl bg-[#0a1830]/90 border px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C17B] tabular-nums ${
                        errors.phone ? 'border-rose-400/70' : 'border-sky-200/18'
                      }`}
                    />
                    {errors.phone && <p className="mt-1.5 text-[12px] text-rose-300">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-email" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="director@hospital.in"
                      className={`w-full rounded-xl bg-[#0a1830]/90 border px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C17B] ${
                        errors.email ? 'border-rose-400/70' : 'border-sky-200/18'
                      }`}
                    />
                    {errors.email && <p className="mt-1.5 text-[12px] text-rose-300">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-city" className="block text-[13px] font-medium text-slate-300 mb-2">
                      City &amp; Country *
                    </label>
                    <input
                      id="c-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      placeholder="Mumbai, India"
                      className={`w-full rounded-xl bg-[#0a1830]/90 border px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C17B] ${
                        errors.city ? 'border-rose-400/70' : 'border-sky-200/18'
                      }`}
                    />
                    {errors.city && <p className="mt-1.5 text-[12px] text-rose-300">{errors.city}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div className="flex flex-col">
                    <label htmlFor="c-type" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Facility Type
                    </label>
                    <select
                      id="c-type"
                      value={form.facilityType}
                      onChange={(e) => setForm((prev) => ({ ...prev, facilityType: e.target.value }))}
                      className="w-full h-[46px] rounded-xl bg-[#0a1830]/90 border border-sky-200/18 px-3.5 text-[13.5px] text-white focus:outline-none focus:border-[#E5C17B]"
                    >
                      {FACILITY_FORM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0a1830]">{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="c-beds" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Target Scale
                    </label>
                    <select
                      id="c-beds"
                      value={form.bedScale}
                      onChange={(e) => setForm((prev) => ({ ...prev, bedScale: e.target.value }))}
                      className="w-full h-[46px] rounded-xl bg-[#0a1830]/90 border border-sky-200/18 px-3.5 text-[13.5px] text-white focus:outline-none focus:border-[#E5C17B]"
                    >
                      {BED_SCALE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0a1830]">{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="c-stage" className="block text-[13px] font-medium text-slate-300 mb-2">
                      Project Stage
                    </label>
                    <select
                      id="c-stage"
                      value={form.projectStage}
                      onChange={(e) => setForm((prev) => ({ ...prev, projectStage: e.target.value }))}
                      className="w-full h-[46px] rounded-xl bg-[#0a1830]/90 border border-sky-200/18 px-3.5 text-[13.5px] text-white focus:outline-none focus:border-[#E5C17B]"
                    >
                      {PROJECT_STAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0a1830]">{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-brief" className="block text-[13px] font-medium text-slate-300 mb-2">
                    Project Brief
                  </label>
                  <textarea
                    id="c-brief"
                    rows={4}
                    value={form.brief}
                    onChange={(e) => setForm((prev) => ({ ...prev, brief: e.target.value }))}
                    placeholder="Share plot size, target specialties, desired timeline, or NABH/NABL/AERB goals..."
                    className="w-full rounded-xl bg-[#0a1830]/90 border border-sky-200/18 px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C17B] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[12.5px] text-slate-400">
                    Confidential advisory · NDA available on request
                  </span>
                  <button
                    type="submit"
                    className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold cursor-pointer"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
