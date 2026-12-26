import { useState, useRef } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Helmet } from "react-helmet";
import { submitInquiry } from "../../admin/lib/archoraStore";

// ─────────────────────────────────────────────
// DESIGN TOKENS (matching Home.tsx)
// ─────────────────────────────────────────────
const C = {
  navy:    "#041c2e",
  navyMid: "#0a2e47",
  blue:    "#1b6ca8",
  teal:    "#4bccd4",
  cream:   "#f5f1eb",
  creamAlt:"#ede9e1",
  red:     "#c0392b",
  white:   "#ffffff",
  dark:    "#0a1628",
};

// ─────────────────────────────────────────────
// SEO
// ─────────────────────────────────────────────
function SEOHead() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://www.archora.in/contact#webpage",
        "url": "https://www.archora.in/contact",
        "name": "Contact ARCHORA | Hospital Design & Healthcare Infrastructure Enquiries",
        "description": "Planning a hospital, clinic, modular OT, or healthcare facility? Contact ARCHORA for expert healthcare infrastructure consultation. Based in Thane, serving clients globally.",
        "isPartOf": { "@id": "https://www.archora.in/#website" },
        "about": { "@id": "https://www.archora.in/#organization" },
        "provider": { "@id": "https://www.archora.in/#professionalservice" },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.archora.in/" },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.archora.in/contact" }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(({ q, a }) => ({
          "@type": "Question",
          "name": q,
          "acceptedAnswer": { "@type": "Answer", "text": a }
        }))
      }
    ]
  };

  return (
    <Helmet>
      <title>Contact ARCHORA | Hospital Design Consultation</title>
      <meta name="description" content="Planning a hospital or healthcare facility? Contact ARCHORA in Thane for feasibility, architecture, modular OT and ICU, engineering, approvals and turnkey project enquiries across India." />
      <meta name="keywords" content="contact ARCHORA, hospital design consultation, healthcare architecture India, hospital planning enquiry, modular OT and ICU design, Thane healthcare infrastructure" />
      <link rel="canonical" href="https://www.archora.in/contact" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.archora.in/contact" />
      <meta property="og:title" content="Contact ARCHORA | Hospital Design Consultation" />
      <meta property="og:description" content="Planning a hospital or healthcare facility? Contact ARCHORA in Thane for feasibility, architecture, modular OT and ICU, engineering, approvals and turnkey project enquiries across India." />
      <meta property="og:image" content="https://www.archora.in/og-image.jpg" />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Contact ARCHORA | Hospital Design Consultation" />
      <meta name="twitter:description" content="Planning a hospital or healthcare facility? Contact ARCHORA for hospital planning, architecture, modular OT/ICU and turnkey project enquiries." />
      <meta name="geo.region" content="IN-MH" />
      <meta name="geo.placename" content="Thane, Maharashtra, India" />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

// ─────────────────────────────────────────────
// SHARED DECORATIONS
// ─────────────────────────────────────────────
function MedicalCross({ size = 20, color = C.red, opacity = 0.85 }: { size?: number; color?: string; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="6.5" y="1" width="7" height="18" rx="1.5" fill={color} opacity={opacity} />
      <rect x="1" y="6.5" width="18" height="7" rx="1.5" fill={color} opacity={opacity} />
    </svg>
  );
}

function SectionLabel({ text, light = false, centered = false }: { text: string; light?: boolean; centered?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: centered ? "center" : "flex-start", gap: 14, marginBottom: 20 }}>
      <span style={{ width: 28, height: 1, background: light ? "rgba(75,204,212,0.6)" : C.blue, display: "block" }} />
      <span style={{ fontFamily: "Calibri, Arial, sans-serif", fontSize: 39, letterSpacing: "0.28em", textTransform: "uppercase", color: light ? "rgba(75,204,212,0.7)" : C.blue }}>
        {text}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────
// ANIMATED FIELD WRAPPER
// ─────────────────────────────────────────────
function FieldGroup({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// FORM INPUT STYLES
// ─────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(75,204,212,0.18)",
  color: C.white,
  fontFamily: "Calibri, Arial, sans-serif",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s, background 0.2s",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  color: "rgba(255,255,255,0.45)",
  fontSize: 9,
  fontFamily: "Calibri, Arial, sans-serif",
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  marginBottom: 8,
};

function FormInput({ id, label, type = "text", placeholder, required }: { id: string; label: string; type?: string; placeholder?: string; required?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}{required && <span style={{ color: C.red, marginLeft: 4 }}>*</span>}</label>
      <input
        id={id} name={id} type={type} placeholder={placeholder} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ ...inputStyle, borderColor: focused ? "rgba(75,204,212,0.6)" : "rgba(75,204,212,0.18)", background: focused ? "rgba(75,204,212,0.05)" : "rgba(255,255,255,0.04)" }}
      />
    </div>
  );
}

function FormTextarea({ id, label, placeholder, rows = 5, required }: { id: string; label: string; placeholder?: string; rows?: number; required?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}{required && <span style={{ color: C.red, marginLeft: 4 }}>*</span>}</label>
      <textarea
        id={id} name={id} placeholder={placeholder} rows={rows} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ ...inputStyle, resize: "vertical", lineHeight: 1.75, borderColor: focused ? "rgba(75,204,212,0.6)" : "rgba(75,204,212,0.18)", background: focused ? "rgba(75,204,212,0.05)" : "rgba(255,255,255,0.04)" }}
      />
    </div>
  );
}

function FormSelect({ id, label, options, required }: { id: string; label: string; options: string[]; required?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}{required && <span style={{ color: C.red, marginLeft: 4 }}>*</span>}</label>
      <select
        id={id}
        name={id}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ ...inputStyle, borderColor: focused ? "rgba(75,204,212,0.6)" : "rgba(75,204,212,0.18)", background: focused ? "rgba(75,204,212,0.05)" : "#0a2233", color: C.white }}
      >
        {options.map((option) => <option key={option} value={option} style={{ background: "#0a2233", color: C.white }}>{option}</option>)}
      </select>
    </div>
  );
}

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const faqs = [
  {
    q: "What types of healthcare projects does ARCHORA handle?",
    a: "ARCHORA handles hospitals, multispeciality clinics, modular OTs, ICU setups, IVF labs, diagnostic centres, medical colleges, and healthcare renovation projects across India."
  },
  {
    q: "Does ARCHORA work outside Maharashtra?",
    a: "Yes. We provide healthcare infrastructure services globally. Remote consultations are available and our team can visit project sites anywhere."
  },
  {
    q: "How quickly will ARCHORA respond to my enquiry?",
    a: "Our team responds to all project enquiries within 24 working hours. For urgent queries, you can reach us directly on WhatsApp at +91 72184 44700."
  },
  {
    q: "What is the first step to start a project with ARCHORA?",
    a: "Simply fill in the enquiry form or WhatsApp us. Our team will schedule an initial consultation call to understand your project requirements, completely free of charge."
  },
  {
    q: "Does ARCHORA provide NABH-compliant designs?",
    a: "Yes. All our hospital and healthcare facility designs are planned in alignment with NABH standards to support your accreditation process."
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError("The enquiry form is not configured yet. Please contact us by WhatsApp or email.");
      return;
    }

    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", accessKey);
    formData.append("subject", "New Enquiry from ARCHORA Website");
    formData.append("from_name", "ARCHORA Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        try {
          await submitInquiry({
            fullName: String(formData.get("fullName") ?? ""),
            phone: String(formData.get("phone") ?? ""),
            email: String(formData.get("email") ?? ""),
            city: String(formData.get("city") ?? ""),
            brief: [
              `Project country: ${String(formData.get("projectCountry") ?? "")}`,
              `Required scope: ${String(formData.get("projectScope") ?? "")}`,
              `Message: ${String(formData.get("message") ?? "")}`,
            ].join("\n"),
          });
        } catch (error) {
          setSubmitWarning(
            error instanceof Error
              ? `Your enquiry was emailed, but could not be added to the admin inbox: ${error.message}`
              : "Your enquiry was emailed, but could not be added to the admin inbox."
          );
        }
      } else {
        setSubmitError("Something went wrong sending your enquiry. Please try WhatsApp instead, or email us directly.");
      }
    } catch {
      setSubmitError("Couldn't reach the server. Please check your connection or try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead />

      <div style={{ fontFamily: "Calibri, Arial, sans-serif", overflowX: "hidden", background: C.navy }}>
        <style>{`
          @keyframes spinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes spinCCW { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }

          /* ============ RESPONSIVE LAYOUT RULES ============ */

          /* Shared section wrapper: fixed 80px side padding crushed mobile content. */
          .contact-wrap {
            max-width: 1600px;
            margin: 0 auto;
            padding: 0 80px;
            box-sizing: border-box;
          }
          @media (max-width: 1024px) {
            .contact-wrap { padding: 0 48px; }
          }
          @media (max-width: 640px) {
            .contact-wrap { padding: 0 24px; }
          }

          .contact-hero-wrap {
            position: relative;
            height: 100%;
            max-width: 1600px;
            margin: 0 auto;
            padding: 48px 80px 0;
            display: flex;
            align-items: center;
            z-index: 10;
            box-sizing: border-box;
          }
          @media (max-width: 1024px) {
            .contact-hero-wrap { padding: 40px 48px 0; }
          }
          @media (max-width: 640px) {
            .contact-hero-wrap { padding: 32px 24px 0; }
          }

          /* Form rows: Name+Phone, Email+City. Two columns crush on mobile,
             so stack into a single column under 600px. */
          .contact-form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          @media (max-width: 600px) {
            .contact-form-row {
              grid-template-columns: 1fr;
              gap: 24px;
            }
          }

          /* Map address overlay: needs a max-width so long text can't run
             past the viewport edge on narrow phones. */
          .contact-map-overlay {
            position: absolute;
            bottom: 16px;
            left: 16px;
            background: ${C.navy};
            padding: 12px 18px;
            border-left: 3px solid ${C.red};
            backdrop-filter: blur(8px);
            max-width: calc(100% - 32px);
            box-sizing: border-box;
          }
        `}</style>

        {/* ══════════════════════════════════════════
            HERO
        ══════════════════════════════════════════ */}
        <section style={{ position: "relative", height: "52vh", minHeight: 360, overflow: "hidden", background: "linear-gradient(160deg, #040e1a 0%, #071e30 60%, #04141f 100%)" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(75,209,217,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />

          <div className="contact-hero-wrap">
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <span style={{ color: "rgba(255,255,255,0.90)", fontSize: 13, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", fontFamily: "Calibri, Arial, sans-serif" }}>
                  Healthcare Infrastructure Partner
                </span>
              </div>
              <h1 style={{
                fontSize: "clamp(2rem, 8vw, 4.4rem)", color: C.white,
                fontFamily: "Calibri, Arial, sans-serif", fontWeight: 600,
                lineHeight: 1.1, marginBottom: 16, letterSpacing: "-0.01em",
              }}>
                Let's Build Your<br />
                <em style={{ color: C.teal, fontStyle: "italic" }}>Healthcare Facility</em> Together
              </h1>
              <p style={{ color: "rgba(255,255,255,0.52)", fontSize: 16, lineHeight: 1.75, maxWidth: 520, fontFamily: "Calibri, Arial, sans-serif" }}>
                Tell us about your project and our team will get back to you within 24 working hours.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            MAIN: FORM + CONTACT INFO
        ══════════════════════════════════════════ */}
        <section aria-labelledby="enquiry-heading" style={{ background: C.dark, padding: "64px 0", position: "relative", overflow: "hidden" }}>
          <div className="contact-wrap" style={{ position: "relative" }}>
            <div style={{ maxWidth: 640, margin: "0 auto" }}>

              {/* ── ENQUIRY FORM ── */}
              <div>
                <motion.div {...fadeUp}>
                  <SectionLabel text="Send Us an Enquiry" light />
                  <h2 id="enquiry-heading" style={{ color: C.white, fontSize: "clamp(1.6rem, 6vw, 2.4rem)", fontFamily: "Calibri, Arial, sans-serif", fontWeight: 400, marginBottom: 12, lineHeight: 1.2 }}>
                    Start a Conversation
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.38)", fontSize: 16, lineHeight: 1.75, marginBottom: 36 }}>
                    We work with doctors, hospital owners, healthcare investors, and chains across India.
                    Fill in the details below, no sales pressure, just honest expert advice.
                  </p>
                </motion.div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        padding: "44px 28px", border: "1px solid rgba(75,204,212,0.25)",
                        background: "rgba(75,204,212,0.04)", textAlign: "center",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                        <div style={{ width: 56, height: 56, border: `2px solid ${C.teal}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13l4 4L19 7" stroke={C.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <h3 style={{ color: C.white, fontSize: 22, fontFamily: "Calibri, Arial, sans-serif", fontWeight: 400, marginBottom: 12 }}>
                        Enquiry Received
                      </h3>
                      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, lineHeight: 1.75, maxWidth: 360, margin: "0 auto 28px" }}>
                        Our team will get back to you within 24 working hours. For urgent queries, WhatsApp us directly.
                      </p>
                      {submitWarning && (
                        <p role="alert" style={{ color: "#fca5a5", fontSize: 13, lineHeight: 1.6, maxWidth: 500, margin: "0 auto 20px" }}>
                          {submitWarning}
                        </p>
                      )}
                      <a
                        href="https://wa.me/917218444700?text=Hi%20ARCHORA%2C%20I%20am%20interested%20in%20discussing%20a%20healthcare%20infrastructure%20project."
                        target="_blank" rel="noopener noreferrer"
                        style={{
                          display: "inline-flex", alignItems: "center", gap: 8,
                          padding: "11px 26px", background: "#25d366", color: C.white,
                          border: "none", fontSize: 10, letterSpacing: "0.16em",
                          textTransform: "uppercase", fontFamily: "Calibri, Arial, sans-serif",
                          cursor: "pointer", textDecoration: "none",
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Chat on WhatsApp
                      </a>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      style={{ display: "flex", flexDirection: "column", gap: 24 }}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
                    >
                      {/* Row 1: Name + Phone */}
                      <div className="contact-form-row">
                        <FieldGroup delay={0.05}>
                          <FormInput id="fullName" label="Full Name" placeholder="Dr. Rajesh Sharma" required />
                        </FieldGroup>
                        <FieldGroup delay={0.1}>
                          <FormInput id="phone" label="Phone Number" type="tel" placeholder="+91 98765 43210" required />
                        </FieldGroup>
                      </div>

                      {/* Row 2: Email + City */}
                      <div className="contact-form-row">
                        <FieldGroup delay={0.15}>
                          <FormInput id="email" label="Email Address" type="email" placeholder="dr.sharma@hospital.com" />
                        </FieldGroup>
                        <FieldGroup delay={0.2}>
                          <FormInput id="city" label="City / Project Location" placeholder="Mumbai, Maharashtra" />
                        </FieldGroup>
                      </div>

                      {/* Row 3: Project country + scope */}
                      <div className="contact-form-row">
                        <FieldGroup delay={0.25}>
                          <FormSelect
                            id="projectCountry"
                            label="Project Country"
                            required
                            options={["India", "Africa", "Gulf / Middle East", "Other International Market"]}
                          />
                        </FieldGroup>
                        <FieldGroup delay={0.25}>
                          <FormSelect
                            id="projectScope"
                            label="Required Scope"
                            required
                            options={["Architecture & Hospital Planning", "Compliance & Engineering", "PMC / Project Management", "India Turnkey Execution", "Medical Equipment Planning", "Feasibility / DPR"]}
                          />
                        </FieldGroup>
                      </div>

                      {/* Message */}
                      <FieldGroup delay={0.3}>
                        <FormTextarea
                          id="message" label="Message / Project Brief"
                          placeholder="Tell us about your project, bed count, services planned, timeline, site details, or anything you'd like us to know..."
                          rows={5}
                        />
                      </FieldGroup>

                      {/* Submit */}
                      <FieldGroup delay={0.4}>
                        <SubmitButton submitting={submitting} />
                        {submitError && (
                          <p style={{ marginTop: 14, fontSize: 13, color: C.red, fontFamily: "Calibri, Arial, sans-serif", lineHeight: 1.6 }}>
                            {submitError}
                          </p>
                        )}
                        <p style={{ marginTop: 16, fontSize: 11, color: "rgba(255,255,255,0.22)", fontFamily: "Calibri, Arial, sans-serif", lineHeight: 1.7 }}>
                          Your information is safe with us. We never share your details with third parties.{" "}
                          <Link to="/why-us?tab=privacy" style={{ color: "rgba(75,204,212,0.5)", textDecoration: "underline" }}>Privacy Policy</Link>
                        </p>
                      </FieldGroup>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            MAP
        ══════════════════════════════════════════ */}
        <motion.section
          aria-label="Office location map"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          style={{ height: 340, position: "relative", overflow: "hidden" }}
        >
          <iframe
            title="ARCHORA Healthcare Infrastructure office location, Thane, Maharashtra"
            src="https://maps.google.com/maps?q=903+Niramaya+Heights+Parsik+Nagar+Kalwa+Thane&output=embed"
            style={{ width: "100%", height: "100%", border: "none", filter: "invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.85)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Address overlay */}
          <div className="contact-map-overlay">
            <p style={{ color: C.white, fontSize: 12, margin: 0, fontFamily: "Calibri, Arial, sans-serif" }}>ARCHORA, Thane East, Maharashtra</p>
            <p style={{ color: "rgba(255,255,255,0.38)", fontSize: 10, margin: "4px 0 0", fontFamily: "Calibri, Arial, sans-serif", letterSpacing: "0.1em" }}>903 Niramaya Heights · Mon–Sat 10AM–7PM</p>
          </div>
        </motion.section>

        {/* ══════════════════════════════════════════
            FAQ
        ══════════════════════════════════════════ */}
        <section aria-labelledby="faq-heading" style={{ background: C.dark, padding: "64px 0", position: "relative", overflow: "hidden" }}>
          <div className="contact-wrap" style={{ maxWidth: 1000, position: "relative" }}>
            <motion.div style={{ textAlign: "center", marginBottom: 48 }} {...fadeUp}>
              <SectionLabel text="Frequently Asked Questions" light centered />
              <h2 id="faq-heading" style={{ color: C.white, fontSize: "clamp(1.6rem, 6vw, 2.6rem)", fontFamily: "Calibri, Arial, sans-serif", fontWeight: 400, margin: 0 }}>
                Common Questions About Working With ARCHORA
              </h2>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    style={{
                      width: "100%", textAlign: "left", background: openFaq === i ? "rgba(75,204,212,0.06)" : "rgba(255,255,255,0.02)",
                      border: "none", borderBottom: "1px solid rgba(75,204,212,0.1)",
                      padding: "20px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16,
                      transition: "background 0.25s",
                    }}
                  >
                    <span style={{ color: C.white, fontSize: 15.5, fontFamily: "Calibri, Arial, sans-serif", fontWeight: 400, lineHeight: 1.4 }}>
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ color: C.teal, fontSize: 20, lineHeight: 1, flexShrink: 0, opacity: 0.7 }}
                    >+</motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        id={`faq-answer-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div style={{ padding: "16px 18px 22px", background: "rgba(75,204,212,0.03)", borderBottom: "1px solid rgba(75,204,212,0.1)" }}>
                          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.85, margin: 0 }}>{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            FINAL CTA
        ══════════════════════════════════════════ */}
        <section aria-labelledby="final-cta" style={{ background: "#060f1e", padding: "80px 0", position: "relative", overflow: "hidden" }}>
          {[700, 520, 360].map((size, i) => (
            <div
              key={size} aria-hidden="true"
              className="decor-ring-c"
              style={{ position: "absolute", top: "50%", left: "50%", width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, borderRadius: "50%", border: `1px solid rgba(75,204,212,${0.02 + i * 0.01})`, pointerEvents: "none", willChange: "transform", animation: `${i % 2 === 0 ? "spinCW" : "spinCCW"} ${70 + i * 20}s linear infinite` }}
            />
          ))}

          <div className="contact-wrap" style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 10 }}>
            <motion.div {...fadeUp}>
              <SectionLabel text="Ready to Start?" light centered />
              <h2 id="final-cta" style={{ color: C.white, fontSize: "clamp(1.9rem, 7vw, 3.4rem)", fontFamily: "Calibri, Arial, sans-serif", fontWeight: 400, lineHeight: 1.15, marginBottom: 20 }}>
                Planning a Healthcare Facility?<br />
                <em style={{ color: C.teal, fontStyle: "italic" }}>Let's Talk.</em>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16, lineHeight: 1.85, maxWidth: 480, margin: "0 auto 36px" }}>
                Whether you are starting from zero or need expert support at any stage, ARCHORA is ready to help you design, build, and deliver.
              </p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="#enquiry-heading"
                  style={{ padding: "14px 32px", background: C.blue, color: C.white, textDecoration: "none", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "Calibri, Arial, sans-serif", transition: "background 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.teal; (e.currentTarget as HTMLAnchorElement).style.color = C.navy; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.blue; (e.currentTarget as HTMLAnchorElement).style.color = C.white; }}
                >
                  Send an Enquiry
                </a>
                <a
                  href="https://wa.me/917218444700?text=Hi%20ARCHORA%2C%20I%20am%20interested%20in%20discussing%20a%20healthcare%20infrastructure%20project."
                  target="_blank" rel="noopener noreferrer"
                  style={{ padding: "14px 32px", background: "transparent", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "Calibri, Arial, sans-serif", display: "flex", alignItems: "center", gap: 8 }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#25d366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us
                </a>
              </div>
              <p style={{ color: "rgba(255,255,255,0.18)", marginTop: 28, fontSize: 10, fontFamily: "Calibri, Arial, sans-serif", letterSpacing: "0.12em" }}>
                No obligation · No sales pressure · Free initial consultation
              </p>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// SUBMIT BUTTON
// ─────────────────────────────────────────────
function SubmitButton({ submitting }: { submitting?: boolean }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="submit"
      disabled={submitting}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "15px 40px", background: hover && !submitting ? C.teal : C.blue,
        color: hover && !submitting ? C.navy : C.white,
        border: "none", fontSize: 10, letterSpacing: "0.2em",
        textTransform: "uppercase", fontFamily: "Calibri, Arial, sans-serif",
        cursor: submitting ? "default" : "pointer", transition: "all 0.25s ease",
        display: "flex", alignItems: "center", gap: 10, width: "100%", justifyContent: "center",
        opacity: submitting ? 0.7 : 1,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
      {submitting ? "Sending..." : "Submit Enquiry, We respond within 24 working hours"}
    </button>
  );
}