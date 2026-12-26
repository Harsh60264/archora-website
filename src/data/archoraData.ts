import type { PageRoute } from '../hooks/usePageSeo';
import type { BuiltInCoverId, RealPortraitId, RealProjectImageId } from '../components/MediaCrops';

export interface NavItem {
  label: string;
  route: PageRoute;
  href: string;
}

export interface HeroDockItem {
  number: string;
  title: string;
  description: string;
  route: PageRoute;
  facilityFilter?: FacilityVertical;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface LeaderItem {
  id?: string;
  name: string;
  initials: string;
  portraitId: RealPortraitId;
  customImageUrl?: string;
  linkedinUrl?: string;
  role: string;
  credential: string;
  bio: string;
  specialties: string[];
  credentialsList: string[];
  expertise: string[];
  fullProfile: string[];
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string;
  standards: string;
  scopePoints: string[];
  idealFor: string;
  typicalTimeline: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  duration: string;
  milestone: string;
}

export type FacilityVertical =
  | 'All Verticals'
  | 'Hospitals'
  | 'Diagnostic & Imaging'
  | 'Laboratories'
  | 'Fertility & Reproductive Health'
  | 'Medical & Nursing Education'
  | 'Primary & Ambulatory Care'
  | 'Specialised & Emerging';

export interface FacilityItem {
  code: string;
  id: string;
  title: string;
  vertical: Exclude<FacilityVertical, 'All Verticals'>;
  accreditation: string;
  scale: string;
  description: string;
  keyRequirements: string[];
  consultationType: string;
}

export interface ProjectCaseStudy {
  id: string;
  blueprintId: 'hospital' | 'radiology' | 'surgical';
  imageId: RealProjectImageId;
  customImageUrl?: string;
  isHero?: boolean;
  highlightTag: string;
  statusBadge: string;
  title: string;
  location: string;
  typology: string;
  year: string;
  scaleTag: string;
  summary: string;
  scope: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  compliance: string;
}

export interface WhyPillarItem {
  number: string;
  metric: string;
  label: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  generalArchitect: string;
  archora: string;
}

export interface AudienceSegmentItem {
  title: string;
  description: string;
  route: PageRoute;
  facilityFilter?: FacilityVertical;
}

export type FaqCategoryId =
  | 'general'
  | 'design'
  | 'costs'
  | 'modular-ot'
  | 'nabh'
  | 'getting-started';

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  label: string;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  tag: string;
}

export interface PrivacyPolicySection {
  title: string;
  body: string;
}

export interface JournalTableBlock {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface JournalArticleSection {
  heading: string;
  body: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
  table?: JournalTableBlock;
  callout?: string;
}

export interface JournalArticle {
  id: string;
  number: string;
  slug?: string;
  category: string;
  readTime: string;
  date: string;
  author?: string;
  authorRole?: string;
  title: string;
  excerpt: string;
  tags: string[];
  featured?: boolean;
  status: 'published' | 'draft';
  coverId?: BuiltInCoverId;
  customImageUrl?: string;
  imageAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  metaKeywords?: string[];
  canonicalUrl?: string;
  keyTakeaways: string[];
  sections: JournalArticleSection[];
}

export interface MasterplanPreset {
  id: 'tertiary' | 'college' | 'diagnostics';
  name: string;
  subtitle: string;
  area: string;
  capacity: string;
  compliance: string;
  levels: string;
  zones: { name: string; color: string; share: string }[];
}

export interface ReadinessItem {
  id: string;
  label: string;
  phase: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', route: '/about', href: '#/about' },
  { label: 'Services', route: '/services', href: '#/services' },
  { label: 'Markets', route: '/markets/africa', href: '#/markets/africa' },
  { label: 'Facilities', route: '/facilities', href: '#/facilities' },
  { label: 'Projects', route: '/projects', href: '#/projects' },
  { label: 'Why Us', route: '/why-us', href: '#/why-us' },
  { label: 'Journal', route: '/journal', href: '#/journal' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', route: '/', href: '#/' },
  { label: 'About Us', route: '/about', href: '#/about' },
  { label: 'Services', route: '/services', href: '#/services' },
  { label: 'Africa Market', route: '/markets/africa', href: '#/markets/africa' },
  { label: 'India Market', route: '/markets/india', href: '#/markets/india' },
  { label: 'Facilities (35)', route: '/facilities', href: '#/facilities' },
  { label: 'Projects', route: '/projects', href: '#/projects' },
  { label: 'Why Us & FAQs', route: '/why-us', href: '#/why-us' },
  { label: 'Journal', route: '/journal', href: '#/journal' },
  { label: 'Contact', route: '/contact', href: '#/contact' },
];

export const HERO_DOCK_ITEMS: HeroDockItem[] = [
  {
    number: '01',
    title: 'Hospitals & Clinics',
    description: '10 to 500+ Beds · OPD, Modular OTs & ICUs',
    route: '/facilities',
    facilityFilter: 'Hospitals',
  },
  {
    number: '02',
    title: 'Medical Colleges',
    description: 'Academic & Research Campuses · NMC & Global Norms',
    route: '/facilities',
    facilityFilter: 'Medical & Nursing Education',
  },
  {
    number: '03',
    title: 'Diagnostic & Imaging Centers',
    description: 'MRI, CT, Nuclear Medicine & Pathology Labs',
    route: '/facilities',
    facilityFilter: 'Diagnostic & Imaging',
  },
  {
    number: '04',
    title: 'Clinical Interiors & Fit-Outs',
    description: 'Healing Environments, Cleanrooms & Smart MGPS',
    route: '/services',
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  {
    value: '18+ Yrs',
    label: 'UK NHS-Level Leadership',
    detail: 'Healthcare capital planning & programme governance led by senior architects.',
  },
  {
    value: '100%',
    label: 'Healthcare Projects Only',
    detail: 'A dedicated, specialist practice focused exclusively on complex healthcare facilities.',
  },
  {
    value: '10',
    label: 'Core Service Disciplines',
    detail: '6 global architecture & advisory services plus 4 India turnkey extensions.',
  },
  {
    value: '35+',
    label: 'Clinical Facility Typologies',
    detail: 'Across 7 healthcare verticals, from boutique clinics to 500+ bed campuses.',
  },
];

export const LEADERSHIP_TEAM: LeaderItem[] = [
  {
    "name": "Prasad Patil",
    "initials": "PP",
    "portraitId": "prasad",
    "linkedinUrl": "https://www.linkedin.com/in/prasad-patil/",
    "role": "Founder & CEO",
    "credential": "MSc Rennes School of Business · Global Operations",
    "bio": "Leads ARCHORA with a mission to replace fragmented, multi-vendor hospital construction with a single-window delivery system aligning strategy, budgets, and commissioning across India and MENA.",
    "specialties": [
      "Business Strategy",
      "Global Operations",
      "Single-Window Delivery"
    ],
    "credentialsList": [
      "Founder & CEO, ARCHORA Healthcare Infrastructure",
      "MSc Supply Chain Management, Rennes School of Business, France",
      "Advanced Strategy, Kozminski University, Poland"
    ],
    "expertise": [
      "Business Strategy",
      "Client Relations",
      "Global Operations",
      "Single-Window Delivery Model"
    ],
    "fullProfile": [
      "Prasad Patil founded ARCHORA Healthcare Infrastructure to fix what he saw as a structurally broken industry, hospital projects in India are typically split across disconnected vendors for design, compliance, and construction, with no single party accountable for the outcome. ARCHORA was built as the alternative: one team, one contract, one point of accountability from the first brief to final handover.",
      "His academic foundation in supply chain management and global operations (an MSc from Rennes School of Business in France, complemented by an Advanced Strategy programme at Kozminski University in Poland) shaped a systems-level understanding of how complex, multi-party delivery processes fail and how they can be redesigned for accountability. His operational experience managing global vehicle logistics at Stellantis reinforced that thinking at scale, across complex, multicultural operating environments.",
      "As CEO, Prasad leads ARCHORA's strategy, business development, and client relationships, working directly with every client from first enquiry through to delivery. ARCHORA is currently delivering projects across India and expanding toward the MENA region."
    ]
  },
  {
    "name": "Ar. Vivek Patil",
    "initials": "VP",
    "portraitId": "vivek",
    "linkedinUrl": "https://www.linkedin.com/in/ar-vivek-patil/",
    "role": "Director & Principal Architect",
    "credential": "COA Registered Architect · B.Arch, Mumbai University",
    "bio": "Registered Architect leading NABH & JCI compliant hospital architecture, modular OT/ICU design, clinical zoning, and turnkey execution across India.",
    "specialties": [
      "Hospital Architecture",
      "Modular OT & ICU",
      "NABH & JCI"
    ],
    "credentialsList": [
      "Director & Principal Architect, ARCHORA",
      "Registered Architect, Council of Architecture India",
      "Bachelor of Architecture, Mumbai University"
    ],
    "expertise": [
      "Hospital Architecture",
      "Modular OT & ICU Design",
      "NABH & JCI Compliance",
      "Clinical Workflow Planning"
    ],
    "fullProfile": [
      "Ar. Vivek Patil is ARCHORA's Director and Principal Architect, leading architecture, clinical planning, and project delivery for healthcare facilities across India. As a Registered Architect with the Council of Architecture, he specializes exclusively in designing hospitals and healthcare infrastructure that combine operational efficiency, regulatory compliance, and patient-centered care.",
      "During the early years of his professional career, Vivek contributed to the planning and execution of large-scale architectural and infrastructure projects for leading organizations including Reliance Industries, Godrej, Larsen & Toubro (L&T), and the Navi Mumbai International Airport development. This experience provided him with a strong foundation in multidisciplinary coordination, technical detailing, quality management, and large-scale project execution.",
      "Recognizing the growing need for specialized healthcare infrastructure, he dedicated his practice entirely to hospital architecture. Over the years, he has worked with healthcare consultants, hospitals, and medical institutions across India, designing projects ranging from outpatient clinics and diagnostic centres to multi-speciality and super-speciality hospitals.",
      "His expertise spans NABH and JCI compliance, infection prevention and control, evidence-based healthcare planning, modular Operation Theatres, Intensive Care Units, Cath Labs, CSSD, medical gas systems, and healthcare MEPF integration. He believes that every healthcare facility should function as a clinical tool-enhancing patient outcomes while improving operational efficiency for doctors, nurses, and hospital administrators.",
      "At ARCHORA, Vivek leads every stage of project delivery, including hospital architecture, master planning, clinical zoning, modular OT and ICU design, healthcare MEPF engineering, medical equipment planning, interior design, and turnkey execution."
    ]
  },
  {
    "name": "Ar. Aditya Kashikar",
    "initials": "AK",
    "portraitId": "aditya",
    "linkedinUrl": "https://www.linkedin.com/in/aditya-kashikar/",
    "role": "Lead Healthcare Consultant",
    "credential": "18+ Yrs UK NHS Programmes · NEC3/4 Accredited PM",
    "bio": "Brings over 18 years of healthcare capital planning and programme leadership from the UK NHS to optimise hospital governance, procurement, and clinical flows in India.",
    "specialties": [
      "NHS Governance",
      "Capital Planning",
      "Risk Management"
    ],
    "credentialsList": [
      "18+ Years of Healthcare Infrastructure Experience",
      "NEC3/4 Accredited Project Manager",
      "MAPM & MACQP"
    ],
    "expertise": [
      "Healthcare Capital Planning",
      "NHS Programme Governance",
      "Contract & Procurement Strategy",
      "Risk & Change Management"
    ],
    "fullProfile": [
      "Ar. Aditya Kashikar is ARCHORA's SME and Lead Healthcare Advisory Consultant, bringing over 18 years of healthcare capital planning and infrastructure programme leadership from the UK's National Health Service to the Indian market.",
      "An architect by initial training with an MSc in Construction Management, Development Economics and International Development from the University of Greenwich, he is also an NEC3/4 Accredited Project Manager and a Member of both the Association for Project Management and the Association of Construction Quality Professionals.",
      "He has worked within a leading technical management consultancy environment, delivering projects across public sector government frameworks.",
      "His portfolio has spanned new-build inpatient facilities, a COVID-19 Lighthouse Testing Laboratory, pathology service centralisation, and ward remodelling and bed capacity programmes, including work with Imperial College Healthcare, Barts Health, Sussex Partnership, Northwest Anglia Hospitals, and St George's University Hospitals.",
      "At ARCHORA, Aditya provides the advisory layer behind every project's capital planning, clinical briefing, governance, and risk management, bringing the same standard of design quality, construction efficiency, and programme discipline applied to National Health Service hospital projects for nearly two decades to ARCHORA's clients in India."
    ]
  },
  {
    "name": "Dr. Kalpesh Tarmale",
    "initials": "KT",
    "portraitId": "kalpesh",
    "role": "Healthcare Advisor",
    "credential": "Founder, Niramaya Life Hospital · COVID Yodha Award",
    "bio": "Hospital founder with 20+ years of frontline clinical operations validating workflows and advising on rural and tier-2/tier-3 hospital infrastructure.",
    "specialties": [
      "Clinical Validation",
      "Tier-2/3 Advisory",
      "Govt. Schemes"
    ],
    "credentialsList": [
      "Founder & Medical Director, Niramaya Life Hospital",
      "BAMS, Maharashtra University of Health Sciences",
      "COVID Yodha Award, Govt. of Maharashtra (2021)"
    ],
    "expertise": [
      "Clinical Workflow Validation",
      "Rural & Tier-2/3 Hospital Advisory",
      "Government Scheme Compliance",
      "Community Health Infrastructure"
    ],
    "fullProfile": [
      "Dr. Kalpesh Kashinath Tarmale brings over two decades of frontline clinical and healthcare operations experience to his role as Healthcare Advisor at ARCHORA. As Founder and Medical Director of Niramaya Life Hospital in Vasind, Shahapur Taluka (a 36-bed multispeciality hospital with a 4-bed ICU, 3-bed NICU, dedicated operation theatre, and dialysis unit, serving a catchment of more than 45 villages across Thane District), he has built, operated, and grown a healthcare facility from the ground up.",
      "After completing his BAMS from Maharashtra University of Health Sciences in 2004 and beginning practice in Vasind the following year, Dr. Tarmale established Niramaya Life Hospital in 2019 to meet the region's acute need for quality multispeciality care. The hospital is empanelled under Ayushman Bharat and the Mahatma Jyotiba Phule Jan Arogya Yojana, and runs weekly medical camps across surrounding villages. During the pandemic, it served as the only private COVID-19 treatment facility in Shahapur Taluka, work recognised with the Government of Maharashtra's COVID Yodha award in 2021.",
      "At ARCHORA, Dr. Tarmale contributes the practitioner's perspective, validating clinical workflows, advising on rural and tier-2/tier-3 hospital infrastructure, and ensuring every design reflects the lived reality of running a hospital, not just the standards written on paper."
    ]
  }
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    "number": "01",
    "id": "feasibility-studies-dprs",
    "title": "Feasibility Studies & DPRs",
    "tagline": "Data-backed project validation before you commit capital.",
    "description": "Catchment demand analysis, specialty bed-mix modelling, CapEx/OpEx forecasts, and bankable Detailed Project Reports (DPRs) before you commit capital.",
    "deliverables": "Market Audit · Bed Mix · Financial DPR",
    "standards": "Financial & Site Viability",
    "scopePoints": [
      "Demographic & healthcare catchment gap analysis",
      "Optimal specialty bed-mix and revenue-generating area ratios",
      "Plot/floorplate FSI, zoning & expansion feasibility audit",
      "CapEx, OpEx, IRR & bankable Detailed Project Report (DPR)"
    ],
    "idealFor": "Promoters, investors, hospital trusts & new campus founders",
    "typicalTimeline": "3 – 5 Weeks"
  },
  {
    "number": "02",
    "id": "healthcare-architecture-clinical-space-planning",
    "title": "Healthcare Architecture & Clinical Space Planning",
    "tagline": "Every square foot designed to serve a clinical purpose.",
    "description": "Scientific OPD, IPD, Emergency, and diagnostic adjacencies engineered with clean/dirty vertical separation and zero-cross-contamination circulation cores.",
    "deliverables": "3D Master Plan · Clinical Zoning · BIM",
    "standards": "IPHS · FGI · HTM Inspired",
    "scopePoints": [
      "Unidirectional patient, staff, sterile, and BMW waste circulation",
      "Departmental adjacency matrices & nurse sightline optimization",
      "AI-assisted 3D campus massing, daylight & biophilic healing studies",
      "Full Revit BIM coordination & Good-for-Construction (GFC) drawings"
    ],
    "idealFor": "Greenfield hospitals, brownfield conversions & campus expansions",
    "typicalTimeline": "6 – 12 Weeks"
  },
  {
    "number": "03",
    "id": "regulatory-compliance-accreditation-ready-design",
    "title": "Regulatory Compliance & Accreditation-Ready Design",
    "tagline": "Compliance built in from the first drawing. Never retrofitted.",
    "description": "Statutory healthcare norms, fire egress, CSSD barrier zoning, PCPNDT segregation, and radiation shielding integrated into blueprints from Day 1.",
    "deliverables": "NABH 6th Ed. · AERB eLORA · NMC Norms",
    "standards": "Day-1 Statutory Alignment",
    "scopePoints": [
      "NABH HCO/SHCO, NABL (ISO 15189), JCI & IPHS spatial audits",
      "AERB eLORA shielding layouts for LINAC, PET-CT, CT & Cath Labs",
      "NBC 2016 hospital fire compartmentalisation & ramp/exit egress",
      "ART Act 2021, Surrogacy Act & PCPNDT mandatory zone separation"
    ],
    "idealFor": "Hospitals seeking hassle-free first-attempt accreditation",
    "typicalTimeline": "Embedded Across Design"
  },
  {
    "number": "04",
    "id": "hospital-licensing-approvals-support",
    "title": "Hospital Licensing & Approvals Support",
    "tagline": "Expert guidance through every statutory approval.",
    "description": "End-to-end documentation, authority liaison, and statutory clearances spanning municipal sanctions, Fire NOC, PCB, BMW, and Clinical Establishment registration.",
    "deliverables": "Fire NOC · Pollution Control · Clinical Reg.",
    "standards": "State & Central Clearances",
    "scopePoints": [
      "Municipal building plan sanctions & change-of-use clearances",
      "Chief Fire Officer (CFO) provisional & final Fire NOC filings",
      "State Pollution Control Board (Consent to Establish/Operate) & BMW",
      "Clinical Establishment Act, Drug/Blood Bank & AERB approvals"
    ],
    "idealFor": "New hospitals, diagnostic chains & upgraded care facilities",
    "typicalTimeline": "Parallel · 8 – 20 Weeks"
  },
  {
    "number": "05",
    "id": "structural-design-healthcare-facilities",
    "title": "Structural Design for Healthcare Facilities",
    "tagline": "Engineering built for the unique loads of healthcare.",
    "description": "Seismic-resilient RCC & steel structures engineered for heavy MRI/CT/LINAC point loads, vibration-sensitive imaging slabs, and long-span clinical flexibility.",
    "deliverables": "Seismic Frame · Equipment Slabs · Bunkers",
    "standards": "IS Codes · Vibration Isolation",
    "scopePoints": [
      "Heavy-point-load framing for MRI, CT, PET-CT & Cath Lab gantries",
      "High-density baryte/concrete radiation bunker design for LINACs",
      "Long-span column-free grids enabling future ward reconfiguration",
      "Roof reinforcement for HVAC chillers, cooling towers & O2 tanks"
    ],
    "idealFor": "Multi-storey hospitals, oncology bunkers & medical colleges",
    "typicalTimeline": "6 – 10 Weeks"
  },
  {
    "number": "06",
    "id": "mep-engineering-healthcare",
    "title": "MEP Engineering for Healthcare",
    "tagline": "Mechanical, Electrical & Plumbing, zero tolerance for failure.",
    "description": "Dedicated HEPA HVAC pressure cascades, redundant Medical Gas Pipeline Systems (MGPS), isolated power panels, STP/ETP, and BMS building automation.",
    "deliverables": "Laminar HVAC · MGPS · Electrical · BMS",
    "standards": "HTM 02-01 · NBC Part 4",
    "scopePoints": [
      "Positive/negative pressure differential zoning & AHU redundancy",
      "HTM 02-01 Medical Gas Pipeline Systems (O2, N2O, Vacuum, Air)",
      "Uninterrupted DG, UPS, IPS & IT-earthing for OT & ICU safety",
      "Central STP/ETP, RO loops (Dialysis/CSSD), Fire Hydrant & BMS"
    ],
    "idealFor": "All acute-care hospitals, cleanroom labs & imaging hubs",
    "typicalTimeline": "6 – 12 Weeks"
  },
  {
    "number": "07",
    "id": "modular-ot-icu-infrastructure",
    "title": "Modular OT & ICU Infrastructure",
    "tagline": "Cleanroom-grade surgical and critical care environments.",
    "description": "Antimicrobial modular operating theatres, positive/negative pressure isolation suites, pendant gas booms, and cleanroom ICU clusters built for zero turbulence.",
    "deliverables": "ISO Class 5–7 OT · Cleanroom ICUs",
    "standards": "ISO 14644 · NABH OT Guidelines",
    "scopePoints": [
      "Seamless antimicrobial HPL/SS/glass modular wall & ceiling panels",
      "Vertical laminar airflow HEPA canopies with 20–25+ ACPH control",
      "Surgeon control panels, X-ray viewers, pendant booms & pass boxes",
      "Dedicated positive/negative pressure isolation ICU & NICU suites"
    ],
    "idealFor": "Surgical blocks, ortho/cardiac centres, IVF & critical care units",
    "typicalTimeline": "8 – 14 Weeks Execution"
  },
  {
    "number": "08",
    "id": "turnkey-civil-interior-execution",
    "title": "Turnkey Civil & Interior Execution",
    "tagline": "From foundation to finishing, single-window accountability.",
    "description": "Single-point civil construction, seamless antibacterial vinyl flooring, hygienic wall cladding, acoustic ceilings, and biophilic healing interior fit-outs.",
    "deliverables": "Civil Build · Clinical Fit-Out · Wayfinding",
    "standards": "Hospital-Grade Finishes",
    "scopePoints": [
      "End-to-end RCC, masonry, waterproofing & facade execution",
      "Seamless antibacterial vinyl, epoxy flooring & corner-guard systems",
      "Calm acoustic patient rooms, circadian lighting & biophilic lounges",
      "Integrated multilingual hospital wayfinding & nurse-station joinery"
    ],
    "idealFor": "Promoters seeking fixed-scope single-window construction",
    "typicalTimeline": "5 – 18 Months"
  },
  {
    "number": "09",
    "id": "medical-equipment-planning-procurement",
    "title": "Medical Equipment Planning & Procurement",
    "tagline": "Right equipment, right location, right budget.",
    "description": "Department-wise equipment BOQ, vendor-neutral technical specifications, pre-installation utility matrices, and turnkey OEM installation coordination.",
    "deliverables": "Room Data Sheets · Utility Matrix · Install",
    "standards": "Vendor-Neutral Specs",
    "scopePoints": [
      "Room-by-room Equipment Layout & Utility Data Sheets (RDS)",
      "Vendor-neutral technical BOQs & comparative bid evaluation",
      "OEM pre-installation readiness (power, chilled water, RF cage)",
      "Coordinated delivery, rigging paths, calibration & warranty tracking"
    ],
    "idealFor": "New hospitals, diagnostic chains & specialty centres",
    "typicalTimeline": "Ongoing Through Handover"
  },
  {
    "number": "10",
    "id": "project-management-commissioning",
    "title": "Project Management & Commissioning",
    "tagline": "On time. On budget. No surprises.",
    "description": "Strict schedule, vendor, and cost governance culminating in third-party HVAC validation, MGPS purity checks, mock drills, and operational handover.",
    "deliverables": "PMO Governance · Testing · Go-Live",
    "standards": "Audit-Ready Handover",
    "scopePoints": [
      "CPM scheduling, milestone billing checks & quality site audits",
      "Multi-vendor coordination across civil, MEP, OT & medical OEMs",
      "Third-party particle count, laminar flow & MGPS purity validation",
      "Snag closure, O&M manuals, staff orientation & Day-1 mock drills"
    ],
    "idealFor": "Every capital hospital project from 10 to 500+ beds",
    "typicalTimeline": "Concept to Go-Live"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Free Consultation',
    summary: 'Initial site evaluation, clinical vision alignment, bed-capacity framing, and regulatory roadmap review with our principals.',
    duration: 'Week 1',
    milestone: 'Strategic Project Brief',
  },
  {
    number: '02',
    title: 'Feasibility & Master Planning',
    summary: 'Catchment analytics, DPR modelling, massing studies, and AI-assisted 3D campus zoning with daylight and expansion simulations.',
    duration: 'Weeks 2–5',
    milestone: 'Approved 3D Masterplan & DPR',
  },
  {
    number: '03',
    title: 'Design & Day-1 Compliance',
    summary: 'Detailed clinical floorplates, BIM coordination, Structural/MEP/MGPS schematics, and NABH, NABL, NMC & AERB validation.',
    duration: 'Weeks 6–14',
    milestone: 'GFC Drawing & Compliance Dossier',
  },
  {
    number: '04',
    title: 'Approvals & Licensing',
    summary: 'Submission and technical follow-through for municipal sanctions, Fire NOC, PCB consents, AERB layout approvals, and statutory permits.',
    duration: 'Weeks 12–20',
    milestone: 'Clearances & Construction Sanctions',
  },
  {
    number: '05',
    title: 'Turnkey Construction & Fit-Out',
    summary: 'Single-window site execution covering civil works, MEP & MGPS routing, modular OT cleanrooms, shielding, and healing interiors.',
    duration: 'Months 5–18',
    milestone: 'Substantial Mechanical Completion',
  },
  {
    number: '06',
    title: 'Commissioning & Handover',
    summary: 'Equipment calibration, particle count & laminar airflow testing, MGPS purity checks, staff orientation, and Day-1 go-live support.',
    duration: 'Final 4–6 Weeks',
    milestone: 'Accreditation-Ready Operations',
  },
];

export const READINESS_CHECKLIST: ReadinessItem[] = [
  { id: 'site', label: 'Plot / Leased Floorplate Feasibility & FSI Check', phase: 'Stage 01–02' },
  { id: 'dpr', label: 'Bed-Mix Strategy & Bankable Financial DPR', phase: 'Stage 02' },
  { id: 'nabh', label: 'Day-1 NABH Clean / Dirty Zoning & Egress', phase: 'Stage 03' },
  { id: 'aerb', label: 'AERB Radiation Shielding (CT / MRI / Cath Lab)', phase: 'Stage 03–04' },
  { id: 'ot', label: 'Modular OT HEPA Laminar Flow & MGPS Routing', phase: 'Stage 05' },
  { id: 'comm', label: 'HVAC Validation, Equipment Install & Handover', phase: 'Stage 06' },
];

export const FACILITY_VERTICALS: FacilityVertical[] = [
  'All Verticals',
  'Hospitals',
  'Diagnostic & Imaging',
  'Laboratories',
  'Fertility & Reproductive Health',
  'Medical & Nursing Education',
  'Primary & Ambulatory Care',
  'Specialised & Emerging',
];

/**
 * Exact 35 specialized facility types across 7 official categories matching archora.in/facilities (F-01 to F-35).
 */
export const FACILITIES: FacilityItem[] = [
  {
    "code": "F-01",
    "id": "multi-speciality-hospital",
    "title": "Multi-Speciality Hospital",
    "vertical": "Hospitals",
    "accreditation": "NABH HCO Accreditation",
    "scale": "50 – 300 Beds",
    "description": "Comprehensive acute care hospitals uniting OPD, Emergency, modular OTs, CSSD, diagnostics, and ICU clusters with clean/dirty segregation.",
    "keyRequirements": [
      "Separate public, emergency, service & BMW circulation cores",
      "Direct trauma lift access from ER to CT, Cath Lab & OT suites",
      "Centralised CSSD with strict dirty-to-sterile barrier zoning"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-02",
    "id": "super-speciality-hospital",
    "title": "Super-Speciality Hospital",
    "vertical": "Hospitals",
    "accreditation": "NABH HCO Accreditation",
    "scale": "150 – 500+ Beds",
    "description": "Flagship tertiary and quaternary centres integrating neuro, transplant, cardiac, and robotic hybrid operating suites.",
    "keyRequirements": [
      "High-acuity laminar hybrid OTs & transplant isolation ICUs",
      "Redundant N+1 MGPS, power backup & critical HVAC AHUs",
      "Dedicated VIP, international patient & academic conference wings"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-03",
    "id": "oncology-cancer-hospital",
    "title": "Oncology & Cancer Hospital",
    "vertical": "Hospitals",
    "accreditation": "NABH HCO + AERB Radiation Facility Licence",
    "scale": "50 – 250 Beds",
    "description": "Integrated cancer institutes featuring LINAC bunkers, brachytherapy, PET-CT vaults, nuclear medicine hot labs, and chemo day-care bays.",
    "keyRequirements": [
      "High-density baryte/concrete radiation bunkers with AERB approval",
      "Positive-pressure bone marrow transplant (BMT) HEPA suites",
      "Biophilic daylight chemo bays reducing patient treatment fatigue"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-04",
    "id": "nursing-home-small-hospital",
    "title": "Nursing Home & Small Hospital",
    "vertical": "Hospitals",
    "accreditation": "NABH SHCO or Entry Level Certification",
    "scale": "10 – 50 Beds",
    "description": "Capital-efficient inpatient facilities engineered for rapid operational turnaround, compact vertical lifts, and central nursing oversight.",
    "keyRequirements": [
      "Maximized revenue-generating bed ratios on compact urban plots",
      "Stretcher-compliant lift, corridor & staircase egress sizing",
      "Integrated mini-CSSD, single/twin modular OT & triage bay"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-05",
    "id": "eye-care-hospital",
    "title": "Eye Care Hospital & Clinic",
    "vertical": "Hospitals",
    "accreditation": "NABH Eye Care Organisation (ECO)",
    "scale": "2,500 – 45,000 sq.ft",
    "description": "Micro-surgical ophthalmic theatres, dark-room refraction lanes, optical retail frontage, and sterile LASIK cleanroom suites.",
    "keyRequirements": [
      "Vibration-free LASIK/phaco suites with tight humidity control",
      "High-throughput outpatient refraction & dilation loops",
      "Integrated pharmacy, optical gallery & same-day recovery pods"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-06",
    "id": "dental-hospital",
    "title": "Dental Hospital & Clinic",
    "vertical": "Hospitals",
    "accreditation": "NABH Dental Healthcare Accreditation",
    "scale": "1,500 – 25,000 sq.ft",
    "description": "Ergonomic multi-chair operatories, CBCT shielded rooms, vacuum/compressor utility decks, and rapid autoclave sterilization loops.",
    "keyRequirements": [
      "Concealed floor trenches for suction, compressed air & water lines",
      "Lead-lined CBCT/OPG room aligned with AERB shielding norms",
      "Dedicated sterilization bay with ultrasonic & Class-B autoclaves"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-07",
    "id": "ayush-hospital",
    "title": "AYUSH Hospital",
    "vertical": "Hospitals",
    "accreditation": "NABH AYUSH Hospital Accreditation",
    "scale": "20 – 150 Beds",
    "description": "Integrative Ayurveda, Yoga, Naturopathy & Siddha campuses pairing serene biophilic therapy suites with hospital-grade hygiene.",
    "keyRequirements": [
      "Oil-resistant anti-slip Panchakarma therapy floors & drainage",
      "Dedicated steam, herbal pharmacy & daylight Yoga pavilions",
      "Biophilic landscaped courtyards promoting restorative recovery"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-08",
    "id": "rehabilitation-care-home",
    "title": "Rehabilitation & Care Home",
    "vertical": "Hospitals",
    "accreditation": "NABH Care Homes Accreditation",
    "scale": "25 – 120 Beds",
    "description": "Barrier-free restorative care residences uniting physiotherapy gyms, hydrotherapy, assisted-living suites, and sunlit therapeutic gardens.",
    "keyRequirements": [
      "Universal barrier-free widths, handrails & zero-threshold showers",
      "Acoustic circadian-lit suites with nurse-call telemetry",
      "Gait training courts, hydrotherapy & occupational therapy decks"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-09",
    "id": "cardiac-hospital-cath-lab",
    "title": "Cardiac Hospital & Cath Lab",
    "vertical": "Hospitals",
    "accreditation": "NABH HCO + AERB (Cath Lab)",
    "scale": "40 – 200 Beds",
    "description": "Shielded digital Cath Labs, hybrid CTVS surgical suites, step-down ICCUs, and uninterrupted UPS/MGPS life-support redundancy.",
    "keyRequirements": [
      "2 mm lead-equivalent Cath Lab shielding & control-room sightlines",
      "Hybrid CTVS theatre directly adjacent to ICCU recovery bays",
      "High-capacity dedicated UPS & isolated cardiac power panels"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-10",
    "id": "diagnostic-centre",
    "title": "Diagnostic Centre",
    "vertical": "Diagnostic & Imaging",
    "accreditation": "NABH MIS Accreditation + NABL",
    "scale": "3,000 – 25,000 sq.ft",
    "description": "High-volume integrated diagnostic hubs combining MRI/CT/X-ray imaging, ultrasound, ECG/TMT, phlebotomy, and pathology collection.",
    "keyRequirements": [
      "Fast queue-free OPD check-in & separate PCPNDT waiting area",
      "Dedicated specimen pneumatic/pass-box transfer to lab wings",
      "Heavy equipment rigging corridors & acoustic scan-room walls"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-11",
    "id": "radiology-imaging-centre",
    "title": "Radiology & Imaging Centre",
    "vertical": "Diagnostic & Imaging",
    "accreditation": "NABH MIS Accreditation",
    "scale": "2,500 – 15,000 sq.ft",
    "description": "Specialized 3T MRI, 128-slice CT, digital radiography, and mammography suites engineered for precision shielding and patient comfort.",
    "keyRequirements": [
      "RF Faraday cage, vibration-isolated slabs & helium quench ducting",
      "5-Gauss magnetic exclusion zones & non-ferrous prep rooms",
      "Calm ambient lighting reducing claustrophobia inside scan bays"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-12",
    "id": "nuclear-medicine-centre",
    "title": "Nuclear Medicine Centre",
    "vertical": "Diagnostic & Imaging",
    "accreditation": "AERB Radiation Facility Licence",
    "scale": "Radiation Shielded",
    "description": "Shielded gamma-camera suites, radiopharmaceutical hot labs, decay tanks, and strict unidirectional radioactive patient transit.",
    "keyRequirements": [
      "Hot-lab fume hoods, lead bricks & shielded dose dispensing hatches",
      "Dedicated delay/decay effluent tanks before municipal discharge",
      "AERB eLORA compliant zoning separating hot & cold staff zones"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-13",
    "id": "pet-ct-advanced-imaging",
    "title": "PET-CT & Advanced Imaging Centre",
    "vertical": "Diagnostic & Imaging",
    "accreditation": "AERB Radiation Facility Licence",
    "scale": "4,000 – 12,000 sq.ft",
    "description": "Turnkey PET-CT and cyclotron-ready molecular imaging centres designed for high-energy FDG isotope shielding and clinical speed.",
    "keyRequirements": [
      "Lead-lined individual uptake rooms with dedicated hot toilets",
      "Shielded gantry vault with direct console & camera observation",
      "Strict radiation monitoring & post-injection waiting segregation"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-14",
    "id": "clinical-pathology-laboratory",
    "title": "Clinical Pathology Laboratory",
    "vertical": "Laboratories",
    "accreditation": "NABL Accreditation (ISO 15189)",
    "scale": "2,000 – 30,000 sq.ft",
    "description": "Unidirectional diagnostic laboratories covering hematology, histopathology, cytology, automated tracks, and climate-locked archives.",
    "keyRequirements": [
      "Linear sample flow: accessioning → processing → reporting → waste",
      "Chemical fume extraction, eyewash stations & solvent storage",
      "24/7 precision temperature & humidity monitoring for analyzers"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-15",
    "id": "biochemistry-microbiology-lab",
    "title": "Biochemistry & Microbiology Laboratory",
    "vertical": "Laboratories",
    "accreditation": "NABL Accreditation (ISO 15189)",
    "scale": "2,500 – 20,000 sq.ft",
    "description": "High-throughput automated analyzer tracks paired with negative-pressure microbiology containment and sterile media preparation zones.",
    "keyRequirements": [
      "RO-grade ultra-pure water loops feeding automated analyzers",
      "Negative-pressure BSL-2 culture wings with HEPA exhaust",
      "Dedicated bio-waste autoclaving exit away from sample intake"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-16",
    "id": "blood-bank",
    "title": "Blood Bank",
    "vertical": "Laboratories",
    "accreditation": "NABH Blood Bank Accreditation",
    "scale": "2,000 – 8,000 sq.ft",
    "description": "Compliant blood centres with donor screening flow, component separation cleanrooms, redundant cold storage, and issue windows.",
    "keyRequirements": [
      "Drug Controller & NABH compliant segregated donor-to-issue flow",
      "Redundant power-backed walk-in cold rooms & ultra-low freezers",
      "Positive-pressure component separation & aseptic QC suites"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-17",
    "id": "molecular-genetics-laboratory",
    "title": "Molecular & Genetics Laboratory",
    "vertical": "Laboratories",
    "accreditation": "NABL Accreditation (ISO 15189)",
    "scale": "BSL-2 / PCR Cleanroom",
    "description": "Contamination-free PCR, NGS genomics, and cytogenetics laboratories featuring strict three-room directional pressure zoning.",
    "keyRequirements": [
      "Separate reagent prep, extraction & amplification rooms (no backtrack)",
      "UV-interlocked pass-through hatches & dedicated airlock vestibules",
      "Anti-vibration benches & ultra-low-noise server racks for NGS data"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-18",
    "id": "research-clinical-trial-laboratory",
    "title": "Research & Clinical Trial Laboratory",
    "vertical": "Laboratories",
    "accreditation": "NABL Accreditation",
    "scale": "8,000 – 60,000 sq.ft",
    "description": "Controlled clinical research, bioavailability, and central trial laboratories built for GLP audit readiness and long-term specimen custody.",
    "keyRequirements": [
      "Volunteer screening wards, phlebotomy bays & monitoring desks",
      "Access-controlled cold-chain biobank & regulatory document vaults",
      "Dual-backup power, BMS data logging & audit-trail security"
    ],
    "consultationType": "Diagnostic Lab"
  },
  {
    "code": "F-19",
    "id": "ivf-lab-fertility-centre",
    "title": "IVF Lab & Fertility Centre",
    "vertical": "Fertility & Reproductive Health",
    "accreditation": "ART (Regulation) Act 2021 + ICMR Registration",
    "scale": "3,500 – 18,000 sq.ft",
    "description": "VOC-free positive-pressure embryology cleanrooms, cryo-storage vaults, discreet patient entries, and calm recovery suites.",
    "keyRequirements": [
      "ISO Class 5–6 VOC-free embryology lab with carbon/HEPA filtration",
      "Direct pass-box link between Ovum Pick-Up OT & embryology bench",
      "LN2 cryo-vault with oxygen-depletion sensors & calm private lounges"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-20",
    "id": "surrogacy-centre",
    "title": "Surrogacy Centre",
    "vertical": "Fertility & Reproductive Health",
    "accreditation": "Surrogacy (Regulation) Act 2021 + State Surrogacy Board",
    "scale": "4,000 – 16,000 sq.ft",
    "description": "Regulated reproductive care centres integrating confidential counselling pods, sterile procedure suites, and compliant maternal oversight.",
    "keyRequirements": [
      "Strict privacy-first reception, consultation & documentation rooms",
      "Integrated ultrasound, OPU OT & high-dependency observation bays",
      "Full legal record vaults & ART/Surrogacy Act spatial compliance"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-21",
    "id": "medical-college-teaching-hospital",
    "title": "Medical College & Teaching Hospital",
    "vertical": "Medical & Nursing Education",
    "accreditation": "NMC (National Medical Commission) Approval",
    "scale": "100 – 250 MBBS Seats",
    "description": "Master-planned academic campuses uniting tiered lecture theatres, pre-clinical labs, hostels, and NMC-compliant teaching hospitals.",
    "keyRequirements": [
      "Exact NMC MSR ratios across academic, hospital & hostel zones",
      "Dissection halls, skill labs, auditorium & digital library hub",
      "Phased campus masterplan enabling future PG/super-speciality growth"
    ],
    "consultationType": "Medical College"
  },
  {
    "code": "F-22",
    "id": "nursing-college-school",
    "title": "Nursing College & School of Nursing",
    "vertical": "Medical & Nursing Education",
    "accreditation": "INC Approval + State Nursing Council",
    "scale": "40,000 – 180,000 sq.ft",
    "description": "Purpose-built nursing education campuses featuring OSCE simulation wards, foundation labs, collaborative atriums, and safe hostels.",
    "keyRequirements": [
      "Nursing foundation, OBG, pediatric & community health demo labs",
      "Tiered classrooms, AV library & student common breakout courts",
      "Secure residential hostels with warden quarters & dining halls"
    ],
    "consultationType": "Medical College"
  },
  {
    "code": "F-23",
    "id": "pharmacy-college",
    "title": "Pharmacy College",
    "vertical": "Medical & Nursing Education",
    "accreditation": "PCI (Pharmacy Council of India) Approval",
    "scale": "30,000 – 120,000 sq.ft",
    "description": "Modern pharmaceutical science institutions covering pharmaceutics, pharmacology, machine rooms, medicinal gardens, and R&D wings.",
    "keyRequirements": [
      "Fume-hood equipped chemistry, pharmaceutics & analysis labs",
      "Dedicated machine room, animal house & medicinal herb garden",
      "PCI-aligned seminar halls, museum & digital research library"
    ],
    "consultationType": "Medical College"
  },
  {
    "code": "F-24",
    "id": "allied-health-sciences-college",
    "title": "Allied Health Sciences College",
    "vertical": "Medical & Nursing Education",
    "accreditation": "State Health University Affiliation",
    "scale": "35,000 – 200,000 sq.ft",
    "description": "Multidisciplinary training campuses for physiotherapy, imaging tech, optometry, OT technologists, and clinical research programs.",
    "keyRequirements": [
      "Modular simulation suites mirroring real OT, ICU & radiology pods",
      "Anatomy/physiology labs & interactive student research studios",
      "Seamless connectivity with parent clinical teaching hospitals"
    ],
    "consultationType": "Medical College"
  },
  {
    "code": "F-25",
    "id": "dental-college",
    "title": "Dental College",
    "vertical": "Medical & Nursing Education",
    "accreditation": "DCI (Dental Council of India) Approval",
    "scale": "80,000 – 220,000 sq.ft",
    "description": "Comprehensive dental teaching institutes featuring phantom-head pre-clinical labs, multi-department chair arrays, and sterilization hubs.",
    "keyRequirements": [
      "9 DCI specialty clinical departments with concealed chair utilities",
      "Ceramic, casting, phantom-head & oral pathology teaching labs",
      "Centralised sterilization, CBCT/X-ray block & patient reception"
    ],
    "consultationType": "Medical College"
  },
  {
    "code": "F-26",
    "id": "clinic-polyclinic",
    "title": "Clinic & Polyclinic",
    "vertical": "Primary & Ambulatory Care",
    "accreditation": "NABH Allopathic Clinics Accreditation",
    "scale": "1,200 – 15,000 sq.ft",
    "description": "Modern consultation suites integrating specialist OPD rooms, acoustics, pharmacy, phlebotomy, and calm hospitality-grade wayfinding.",
    "keyRequirements": [
      "High-privacy acoustic consult rooms & ergonomic doctor circulation",
      "Integrated reception, sample collection & dispensary frontage",
      "Brand-consistent luxury interiors scalable across multi-city chains"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-27",
    "id": "day-care-surgery-centre",
    "title": "Day Care Surgery Centre",
    "vertical": "Primary & Ambulatory Care",
    "accreditation": "NABH SHCO Accreditation",
    "scale": "10 – 30 Beds",
    "description": "Ambulatory surgical centres with twin cleanroom OTs, step-down recovery pods, and streamlined same-day discharge workflows.",
    "keyRequirements": [
      "Rapid pre-op → clean OT → Phase I/II recovery linear layout",
      "Compact modular HEPA OT paired with point-of-use sterilization",
      "Easy ambulance drop-off & comfortable family waiting lounge"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-28",
    "id": "dialysis-centre",
    "title": "Dialysis Centre",
    "vertical": "Primary & Ambulatory Care",
    "accreditation": "NABH SHCO Accreditation",
    "scale": "10 – 40 Stations",
    "description": "Standalone and hospital-integrated renal dialysis centres featuring medical-grade RO water loops and soothing ergonomic patient bays.",
    "keyRequirements": [
      "Segregated Hepatitis B/C positive isolation rooms & dedicated machines",
      "Stainless/PEX medical RO loop with continuous disinfection access",
      "Central nurse sightlines, daylight windows & reclinable care bays"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-29",
    "id": "primary-health-centre-phc",
    "title": "Primary Health Centre (PHC)",
    "vertical": "Primary & Ambulatory Care",
    "accreditation": "Government NHM Standards",
    "scale": "2,500 – 10,000 sq.ft",
    "description": "Accessible community primary healthcare centres designed for immunization, maternal care, basic diagnostics, and durable low-maintenance operation.",
    "keyRequirements": [
      "Barrier-free rural/urban intake with clear OPD & MCH segregation",
      "Natural cross-ventilation, solar-ready roofs & durable hygienic finishes",
      "Basic pathology lab, vaccine cold-chain room & emergency observation"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-30",
    "id": "stroke-care-centre",
    "title": "Stroke Care Centre",
    "vertical": "Primary & Ambulatory Care",
    "accreditation": "NABH Primary & Advanced Stroke Centre Certification",
    "scale": "15 – 60 Dedicated Beds",
    "description": "Rapid-response neuro-emergency hubs engineered to slash door-to-needle time through instant CT/MRI-to-neuro-ICU adjacency.",
    "keyRequirements": [
      "Zero-friction ambulance bay opening directly into triage & CT suite",
      "Bi-plane neuro-intervention Cath Lab linked to neuro-HDU/ICU",
      "Integrated neuro-rehabilitation, speech & dysphagia therapy pods"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-31",
    "id": "psychiatry-mental-health-hospital",
    "title": "Psychiatry & Mental Health Hospital",
    "vertical": "Specialised & Emerging",
    "accreditation": "Mental Healthcare Act 2017 + State MHA Registration",
    "scale": "20 – 100 Beds",
    "description": "Anti-ligature behavioural health campuses blending safety hardware seamlessly inside warm biophilic timber interiors and daylight therapy courts.",
    "keyRequirements": [
      "Anti-ligature fixtures, laminated safety glass & sightline supervision",
      "Warm non-institutional daylight lounges & enclosed sensory gardens",
      "Dedicated de-escalation, counselling & family therapy suites"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-32",
    "id": "addiction-rehabilitation-centre",
    "title": "Addiction & Rehabilitation Centre",
    "vertical": "Specialised & Emerging",
    "accreditation": "IRCA Accreditation (NABH)",
    "scale": "20 – 80 Beds",
    "description": "Dignified de-addiction and recovery retreats balancing monitored clinical detox wards with group therapy, fitness, and restorative nature.",
    "keyRequirements": [
      "Controlled perimeter entry with serene enclosed outdoor courtyards",
      "Monitored medical detox bay segregated from residential recovery wings",
      "Group counselling halls, art/occupational therapy & dining commons"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-33",
    "id": "palliative-care-centre",
    "title": "Palliative Care Centre",
    "vertical": "Specialised & Emerging",
    "accreditation": "NABH Care Homes Accreditation",
    "scale": "15 – 60 Beds",
    "description": "Compassionate long-term comfort facilities prioritizing acoustic calm, family-stay suites, garden vistas, and unobtrusive medical support.",
    "keyRequirements": [
      "Private family-inclusive suites with concealed MGPS & ceiling hoists",
      "Direct wheelchair access from inpatient beds to shaded gardens",
      "Quiet reflection rooms, soft indirect lighting & warm materials"
    ],
    "consultationType": "Hospital"
  },
  {
    "code": "F-34",
    "id": "wellness-preventive-health-centre",
    "title": "Wellness & Preventive Health Centre",
    "vertical": "Specialised & Emerging",
    "accreditation": "NABH Certification",
    "scale": "3,000 – 25,000 sq.ft",
    "description": "Executive health-check, longevity, and preventive medicine sanctuaries merging hotel-grade luxury lounges with rapid clinical diagnostics.",
    "keyRequirements": [
      "Hospitality-inspired arrival lounges with smooth timed check-up flow",
      "Integrated imaging, stress-test, phlebotomy & lifestyle consult pods",
      "Calm spa-like dining, acoustic privacy & natural daylight design"
    ],
    "consultationType": "Clinic"
  },
  {
    "code": "F-35",
    "id": "hospital-hotel-medical-tourism",
    "title": "Hospital Hotel & Medical Tourism Facility",
    "vertical": "Specialised & Emerging",
    "accreditation": "NABH MVTF Empanelment",
    "scale": "30 – 150 Suites",
    "description": "International patient recovery residences combining 5-star hospitality comfort with accessible nursing desks, step-down monitoring, and concierge care.",
    "keyRequirements": [
      "Step-down recovery suites equipped with nurse call & medical O2",
      "Barrier-free family-companion rooms, prayer & dietary kitchens",
      "Seamless skybridge/ambulance connectivity to partner tertiary hospitals"
    ],
    "consultationType": "Hospital"
  }
];

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    "id": "suresh-matre-hospital",
    "blueprintId": "hospital",
    "imageId": "suresh-matre",
    "isHero": true,
    "highlightTag": "300-bed · Full Turnkey",
    "statusBadge": "Design Phase, In Progress",
    "title": "Suresh Matre Multispecialty Hospital",
    "location": "Mankoli, Mumbai, Maharashtra",
    "typology": "Full Turnkey",
    "year": "Ongoing",
    "scaleTag": "250–500+ Beds",
    "summary": "Flagship 300-bed full-turnkey multispecialty hospital spanning 2,00,000 sq ft in Mankoli, Mumbai-engineered from master planning through Day-1 NABH accreditation readiness.",
    "scope": [
      "Comprehensive architectural master planning & clinical space zoning",
      "Full turnkey civil, structural, MEP & centralized MGPS engineering",
      "Modular laminar-airflow OT suites, high-acuity ICUs & diagnostic core",
      "Day-1 NABH compliance, Fire NOC & commissioning governance"
    ],
    "metrics": [
      {
        "label": "Capacity",
        "value": "300 Beds"
      },
      {
        "label": "Project Value",
        "value": "₹150 Cr+"
      },
      {
        "label": "Built Area",
        "value": "2,00,000 Sq Ft"
      },
      {
        "label": "Scope",
        "value": "Full Turnkey"
      }
    ],
    "challenge": "Delivering a ₹150 Cr+ flagship tertiary-care hospital in the fast-growing Mankoli corridor with strict segregation of emergency trauma, outpatient volumes, sterile surgical flows, and inpatient recovery.",
    "solution": "ARCHORA structured a 2,00,000 sq ft single-window turnkey programme pairing vertically separated clinical cores, future-ready medical equipment utility matrices, and NABH-first spatial precision from schematic drawings.",
    "compliance": "NABH 6th Ed. · NBC 2016 Fire · AERB eLORA · MPCB"
  },
  {
    "id": "binar-multispecialty-hospital",
    "blueprintId": "hospital",
    "imageId": "binar-hospital",
    "highlightTag": "110-bed · Architecture & Design",
    "statusBadge": "Ongoing",
    "title": "Multispecialty Hospital",
    "location": "Binar, Madhya Pradesh",
    "typology": "Architecture & Design",
    "year": "Ongoing",
    "scaleTag": "100–250 Beds",
    "summary": "110-bed regional multispecialty hospital master-planned for high clinical throughput, clean-to-dirty corridor discipline, and seamless departmental expansion.",
    "scope": [
      "End-to-end healthcare architecture & departmental adjacency design",
      "OPD, IPD, Emergency, Diagnostics & Surgical block integration",
      "Natural daylighting, patient comfort & intuitive wayfinding planning",
      "NABH-aligned clinical MEP & equipment readiness drawings"
    ],
    "metrics": [
      {
        "label": "Capacity",
        "value": "110 Beds"
      },
      {
        "label": "Location",
        "value": "Binar, MP"
      },
      {
        "label": "Engagement",
        "value": "Arch & Design"
      },
      {
        "label": "Status",
        "value": "Ongoing"
      }
    ],
    "challenge": "Balancing full multispecialty clinical capabilities within an efficient capital footprint while ensuring regional patients experience dignified, clutter-free care pathways.",
    "solution": "A disciplined clinical grid places emergency and imaging on the primary arrival plate with stacked surgical and inpatient wings engineered for zero cross-contamination and long-term adaptability.",
    "compliance": "NABH Standards · State Clinical Est. · Fire NOC"
  },
  {
    "id": "jogeshwari-hospital-redevelopment",
    "blueprintId": "surgical",
    "imageId": "jogeshwari-redev",
    "highlightTag": "20–25 Beds · Full Redevelopment",
    "statusBadge": "Ongoing",
    "title": "Multispecialty Hospital Redevelopment",
    "location": "Jogeshwari, Mumbai, Maharashtra",
    "typology": "Full Redevelopment",
    "year": "Ongoing",
    "scaleTag": "10–50 Beds",
    "summary": "Complete brownfield redevelopment transforming a dense Mumbai healthcare facility into a modern 20–25 bed multispecialty hospital with upgraded OT and clinical suites.",
    "scope": [
      "Existing building structural audit & full spatial re-zoning",
      "Modernized surgical/procedure suites & upgraded recovery bays",
      "Replacement HVAC, medical gas routing & electrical safety panels",
      "Compact sterile workflow, nurse station sightlines & NABH alignment"
    ],
    "metrics": [
      {
        "label": "Capacity",
        "value": "20–25 Beds"
      },
      {
        "label": "Location",
        "value": "Jogeshwari"
      },
      {
        "label": "Scope",
        "value": "Redevelopment"
      },
      {
        "label": "Status",
        "value": "Ongoing"
      }
    ],
    "challenge": "Upgrading an existing urban Mumbai footprint with tight floorplate dimensions and structural constraints into a compliant, contemporary multispecialty hospital.",
    "solution": "ARCHORA re-engineered the internal layout around unidirectional patient flows, high-efficiency procedure rooms, compact utility risers, and durable antimicrobial finishes.",
    "compliance": "NABH SHCO · MCGM Clinical Reg. · Fire Safety"
  },
  {
    "id": "chembur-commercial-conversion",
    "blueprintId": "radiology",
    "imageId": "chembur-conversion",
    "highlightTag": "Floor Renovation · NABH Compliant",
    "statusBadge": "Ongoing",
    "title": "Commercial Suite Conversion",
    "location": "Chembur, Mumbai, Maharashtra",
    "typology": "Floor Renovation",
    "year": "Ongoing",
    "scaleTag": "Renovation",
    "summary": "Precision floor renovation converting a Chembur commercial suite into a fully NABH-compliant healthcare environment with hygienic circulation and safe egress.",
    "scope": [
      "Commercial-to-clinical shell feasibility & MEP capacity audit",
      "Barrier-free wheelchair circulation & safe fire egress alignment",
      "Antimicrobial flooring, acoustic partitioning & clean finishes",
      "Turnkey interior execution meeting NABH compliance standards"
    ],
    "metrics": [
      {
        "label": "Type",
        "value": "Floor Renovation"
      },
      {
        "label": "Location",
        "value": "Chembur"
      },
      {
        "label": "Standard",
        "value": "NABH Compliant"
      },
      {
        "label": "Status",
        "value": "Ongoing"
      }
    ],
    "challenge": "Adapting a non-clinical commercial floorplate to strict hospital-grade hygiene, ventilation, accessibility, and statutory egress requirements without disrupting adjacent floors.",
    "solution": "Engineered lightweight acoustic zoning, seamless healthcare surfaces, dedicated fresh-air/exhaust balancing, and code-compliant doorway widths for fast approval and launch.",
    "compliance": "NABH Compliant · Accessibility · Fire Egress Norms"
  }
];

export const WHY_FOUR_PILLARS: WhyPillarItem[] = [
  {
    number: '01',
    metric: '100%',
    label: 'Healthcare Focus',
    title: 'Nothing Outside Healthcare.',
    description:
      'We do not design offices, residences, or retail centres. Healthcare architecture and engineering are all we do: every process, standard, and specialist partner is dedicated to clinical outcomes.',
  },
  {
    number: '02',
    metric: 'Day-1',
    label: 'Compliance Ready',
    title: 'Compliance Built In. Not Bolted On.',
    description:
      'JCI, UK NHS HTM/HBN, FGI, WHO, COHSASA, SafeCare, NABH, NABL, and radiation safety are embedded from the first schematic sketch, never retrofitted after construction.',
  },
  {
    number: '03',
    metric: 'AoR',
    label: 'Global Delivery',
    title: 'Worldwide Design. Local Collaboration.',
    description:
      'For Africa, Gulf, and international projects we partner smoothly with your local Architect of Record (AoR). In India, our execution partners extend into single-window turnkey delivery.',
  },
  {
    number: '04',
    metric: 'NHS',
    label: 'Standard Expertise',
    title: '18+ Years of Global Governance.',
    description:
      'UK NHS-level hospital planning discipline paired with frontline clinical validation, ensuring international best practices work inside real-world budgets and local operating conditions.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Healthcare specialisation',
    generalArchitect: 'Rarely',
    archora: 'Exclusively',
  },
  {
    criterion: 'NABH compliance knowledge',
    generalArchitect: 'Limited',
    archora: 'In-house from Day 1',
  },
  {
    criterion: 'MEP for healthcare',
    generalArchitect: 'Outsourced',
    archora: 'In-house specialist',
  },
  {
    criterion: 'OT and ICU infrastructure',
    generalArchitect: 'Unknown vendor',
    archora: 'Managed by ARCHORA',
  },
  {
    criterion: 'Cost transparency upfront',
    generalArchitect: 'Rarely',
    archora: 'Always',
  },
  {
    criterion: 'Single window delivery',
    generalArchitect: 'Multiple vendors',
    archora: 'One team, one contract',
  },
  {
    criterion: 'Retrofit risk',
    generalArchitect: 'Very high',
    archora: 'Eliminated by design',
  },
  {
    criterion: 'Focus area',
    generalArchitect: 'Residential, commercial, hospitals',
    archora: 'Healthcare infrastructure only',
  },
];

export const WHO_WE_WORK_WITH: AudienceSegmentItem[] = [
  {
    title: 'Doctors & Clinicians',
    description:
      'Planning your first clinic, nursing home, or hospital? Infrastructure that matches your clinical vision, ready to operate from day one.',
    route: '/facilities',
    facilityFilter: 'Hospitals',
  },
  {
    title: 'Hospital Owners & Chains',
    description:
      'Expanding an existing facility or building a new branch? Brownfield upgrades and greenfield projects with the same depth of expertise.',
    route: '/projects',
  },
  {
    title: 'Healthcare Investors',
    description:
      'Feasibility studies, DPRs, and turnkey delivery that protect your capital and your timeline, before and after you commit.',
    route: '/services',
  },
  {
    title: 'Medical & Nursing Colleges',
    description:
      'Building or expanding a campus? ARCHORA designs and delivers INC and NMC-compliant educational and clinical infrastructure.',
    route: '/facilities',
    facilityFilter: 'Medical & Nursing Education',
  },
  {
    title: 'Diagnostic Centres & Labs',
    description:
      'NABL-compliant spaces with the right technical infrastructure for every department and imaging modality.',
    route: '/facilities',
    facilityFilter: 'Diagnostic & Imaging',
  },
  {
    title: 'Healthcare Consultants',
    description:
      'The infrastructure partner your clients need. We work collaboratively with consultants and advisors across India.',
    route: '/contact',
  },
];

export const FOUNDER_QUOTE = {
  quote:
    'In tier 2 and tier 3 cities across India, brilliant doctors with real vision are hiring general architects and paying for it twice, once for the wrong design and once for the retrofit. That gap is why ARCHORA exists.',
  attribution: 'Prasad Patil, Founder & CEO, ARCHORA',
};

export const FAQ_CATEGORIES: FaqCategoryMeta[] = [
  { id: 'general', label: 'General, About ARCHORA' },
  { id: 'design', label: 'Hospital Design & Architecture' },
  { id: 'costs', label: 'Hospital Construction & Costs' },
  { id: 'modular-ot', label: 'Modular Operation Theatres' },
  { id: 'nabh', label: 'NABH Compliance' },
  { id: 'getting-started', label: 'Getting Started With ARCHORA' },
];

export const WHY_US_FAQS: FaqItem[] = [
  {
    "id": "faq-gen-1",
    "category": "general",
    "tag": "General",
    "question": "What is ARCHORA and what does the company do?",
    "answer": "ARCHORA is a healthcare infrastructure company based in Thane, Maharashtra, serving clients internationally. We specialise in hospital design, hospital construction, healthcare interiors, MEP services, modular OTs, ICU setup, IVF labs, diagnostic centres, NABH-compliant facility planning, and turnkey healthcare project delivery. We work exclusively in the healthcare sector."
  },
  {
    "id": "faq-gen-2",
    "category": "general",
    "tag": "General",
    "question": "Is ARCHORA only a design firm or do you also construct?",
    "answer": "ARCHORA offers both. We provide end-to-end turnkey healthcare infrastructure services, from concept design and architectural planning all the way through construction, interiors, MEP installation, and commissioning. Most of our clients prefer the turnkey model because it eliminates coordination gaps between multiple vendors."
  },
  {
    "id": "faq-gen-3",
    "category": "general",
    "tag": "General",
    "question": "Where does ARCHORA operate? Only Maharashtra or globally?",
    "answer": "We are headquartered in Thane, Maharashtra, but we take on healthcare infrastructure projects across India and internationally. We have worked on projects in multiple states and countries, and are fully equipped for remote consultations, site visits, and project execution anywhere."
  },
  {
    "id": "faq-gen-4",
    "category": "general",
    "tag": "General",
    "question": "What makes ARCHORA different from a regular architecture firm?",
    "answer": "ARCHORA works exclusively in healthcare infrastructure. Our team understands infection control zoning, NABH compliance requirements, clinical workflows, MEP specifications for medical-grade environments, and the operational realities of running a hospital, not just the aesthetics of the building. A general architect may not account for the difference between a clean zone and a sterile zone in an OT complex, at ARCHORA, this is our baseline."
  },
  {
    "id": "faq-gen-5",
    "category": "general",
    "tag": "General",
    "question": "Does ARCHORA handle renovation and expansion projects or only new builds?",
    "answer": "Both. We handle greenfield projects (new hospitals and facilities built from scratch) as well as renovation, expansion, and refurbishment of existing healthcare facilities. In renovation projects, we work in phases to minimise disruption to ongoing operations."
  },
  {
    "id": "faq-des-1",
    "category": "design",
    "tag": "Design",
    "question": "What is the first step in designing a hospital?",
    "answer": "The first step is a functional brief, a structured discussion about your clinical vision, patient volume targets, service mix, bed count, future expansion plans, and site constraints. Before any drawing is made, we need to understand what the hospital needs to do operationally. Skipping the functional brief and jumping straight to drawings is one of the most common and expensive mistakes in hospital projects."
  },
  {
    "id": "faq-des-2",
    "category": "design",
    "tag": "Design",
    "question": "How much space is required per bed in a hospital?",
    "answer": "As a general benchmark, hospitals require approximately 600 to 1,000 square feet of built-up area per bed, including all supporting spaces such as OPD, diagnostics, OT, ICU, pharmacy, admin, and circulation. The actual requirement depends on your specialty mix, bed count, NABH compliance level, and state-specific regulations."
  },
  {
    "id": "faq-des-3",
    "category": "design",
    "tag": "Design",
    "question": "What is zoning in hospital design and why does it matter?",
    "answer": "Zoning refers to the grouping of spaces based on infection risk, access levels, and operational relationships, unrestricted (public), semi-restricted (clinical), and restricted (sterile: OT, ICU). Correct zoning prevents cross-contamination, improves infection control, ensures efficient staff workflows, and is a core requirement for NABH accreditation."
  },
  {
    "id": "faq-des-4",
    "category": "design",
    "tag": "Design",
    "question": "Can ARCHORA design a hospital if we already have drawings from another firm?",
    "answer": "Yes. We can review your existing drawings and provide a detailed assessment covering clinical workflow efficiency, NABH compliance gaps, infection control zoning, MEP integration, and future scalability. In most cases, our reviews identify 10–20 critical improvements that save significant costs and prevent operational problems after the hospital opens."
  },
  {
    "id": "faq-cost-1",
    "category": "costs",
    "tag": "Costs",
    "question": "What is the cost of building a hospital in India in 2025?",
    "answer": "Hospital construction costs vary significantly. Basic 30–50 bed hospital: ₹50–70 lakh per bed (₹25–45 crore total). Mid-range multispeciality: ₹70–90 lakh per bed (₹45–90 crore). 200-bed multispeciality: ₹80 lakh–₹1 crore+ per bed (₹80–150 crore). Metro/premium specialty: ₹1 crore+ per bed. These figures exclude land cost and GST."
  },
  {
    "id": "faq-cost-2",
    "category": "costs",
    "tag": "Costs",
    "question": "What are the hidden costs in hospital construction most people underestimate?",
    "answer": "Commonly underestimated costs include: medical gas pipeline systems, HVAC and laminar airflow, fire detection and suppression, nurse call systems, biomedical waste management, generator and UPS infrastructure (three separate power systems required), NABH compliance upgrades (typically adds 8–12% to total cost), and regulatory approvals and licensing fees. Budget approximately 10–15% of total construction cost for these essential line items."
  },
  {
    "id": "faq-cost-3",
    "category": "costs",
    "tag": "Costs",
    "question": "How long does it take to build a hospital in India?",
    "answer": "Small clinic (500–2,000 sq ft): 3–6 months. Standalone diagnostic centre: 4–8 months. 20–30 bed hospital: 12–18 months. 50–100 bed hospital: 18–30 months. 200+ bed multispeciality hospital: 3–5 years. These timelines include design, approvals, construction, and commissioning."
  },
  {
    "id": "faq-cost-4",
    "category": "costs",
    "tag": "Costs",
    "question": "What is a turnkey hospital project?",
    "answer": "A turnkey hospital project means ARCHORA manages the entire project from design to commissioning, architecture, structure, interiors, MEP, medical gas, OT and ICU setup, CSSD, and handover. You receive a fully operational, ready-to-use facility with a single point of accountability."
  },
  {
    "id": "faq-ot-1",
    "category": "modular-ot",
    "tag": "Modular OT",
    "question": "What is a modular OT and how is it different from a conventional OT?",
    "answer": "A modular OT is a prefabricated, factory-manufactured operation theatre assembled on-site using interlocking wall, ceiling, and floor panels. Modular OTs are faster to install (4–8 weeks vs. months), have seamless antimicrobial surfaces, are designed to meet NABH and ASHRAE infection control standards by default, and allow future reconfiguration."
  },
  {
    "id": "faq-ot-2",
    "category": "modular-ot",
    "tag": "Modular OT",
    "question": "How much does a modular OT cost in India?",
    "answer": "Basic modular OTs start at approximately ₹50–70 lakh for a standard major OT, excluding civil works and medical equipment. Costs scale with size, HVAC integration, laminar airflow specifications, and number of OTs. ARCHORA provides detailed scope-based quotations after a site assessment."
  },
  {
    "id": "faq-ot-3",
    "category": "modular-ot",
    "tag": "Modular OT",
    "question": "Is a modular OT NABH compliant?",
    "answer": "Yes, when properly designed and installed. NABH requires seamless non-porous surfaces, dedicated AHUs with HEPA filtration, proper air pressure differentials, antifungal finishes, touchless doors, and specific minimum air changes. ARCHORA's modular OT designs are built to comply with these requirements, and post-installation validation is included."
  },
  {
    "id": "faq-nabh-1",
    "category": "nabh",
    "tag": "NABH",
    "question": "What is NABH and why is it important for hospitals in India?",
    "answer": "NABH (National Accreditation Board for Hospitals & Healthcare Providers) is India's premier hospital accreditation body. NABH accreditation is required for empanelment with most insurance companies including Ayushman Bharat, builds patient trust, differentiates your facility from non-accredited competitors, and is mandatory for many government tenders and PPP healthcare contracts."
  },
  {
    "id": "faq-nabh-2",
    "category": "nabh",
    "tag": "NABH",
    "question": "Does NABH compliance increase construction cost?",
    "answer": "Yes, NABH 6th Edition standards increase total hospital construction cost by approximately 8–12%. This includes requirements for digital systems, tele-ICU infrastructure, advanced HVAC, and cybersecurity provisions. However, the long-term business value, insurance empanelment, premium positioning, and operational quality, far outweighs the additional upfront investment."
  },
  {
    "id": "faq-nabh-3",
    "category": "nabh",
    "tag": "NABH",
    "question": "Can ARCHORA design a facility that is ready for NABH accreditation from day one?",
    "answer": "Yes. ARCHORA designs all hospital and healthcare facilities with NABH compliance built into the design from the very beginning, not retrofitted after construction. This approach is significantly more cost-effective than completing a conventional build and then making expensive changes to meet accreditation requirements."
  },
  {
    "id": "faq-start-1",
    "category": "getting-started",
    "tag": "Getting Started",
    "question": "Is the initial consultation with ARCHORA free?",
    "answer": "Yes. Our initial project consultation is completely free of charge. We use this conversation to understand your vision, project scale, location, timeline, and budget expectations, and to give you an honest assessment of what your project involves. There is no obligation after the consultation."
  },
  {
    "id": "faq-start-2",
    "category": "getting-started",
    "tag": "Getting Started",
    "question": "Can ARCHORA help with a project that has already started but run into problems?",
    "answer": "Yes. We are regularly brought in to rescue projects that have stalled, run into regulatory issues, or require design corrections mid-construction. If your project is facing challenges (design, compliance, contractor, or budget related) speak to our team. We will assess the current status honestly and recommend the most efficient path forward."
  },
  {
    "id": "faq-start-3",
    "category": "getting-started",
    "tag": "Getting Started",
    "question": "What information should I prepare before speaking to ARCHORA?",
    "answer": "It helps to have a rough idea of: project type (hospital, clinic, OT, ICU, IVF lab), intended bed count or scale, site location and status, target timeline, approximate budget range, and any specific regulatory requirements. You do not need to have all of this ready, our team is experienced at helping clients clarify their own requirements."
  }
];

export const PRIVACY_POLICY_SECTIONS: PrivacyPolicySection[] = [
  {
    title: '1. Information We Collect',
    body: 'When you submit an inquiry or consultation request through archora.in, we may collect your name, email address, phone number, organization name, facility type, city/location, and project brief details voluntarily provided by you.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your information is used strictly to respond to project inquiries, prepare preliminary feasibility or consultation agendas, communicate updates regarding ongoing engagements, and improve our healthcare architecture resources.',
  },
  {
    title: '3. Confidentiality & Non-Disclosure',
    body: 'Hospital plans, site locations, financial DPR assumptions, and commercial briefs shared with ARCHORA are treated as strictly confidential and are never sold, rented, or disclosed to unrelated third parties.',
  },
  {
    title: '4. Local Preferences & Cookies',
    body: 'This website may store lightweight browser preferences locally on your device to remember interface selections such as active filters or draft journal content in the content workspace.',
  },
  {
    title: '5. Contact Our Privacy Desk',
    body: 'To request access to, correction of, or deletion of your submitted inquiry information, please write to contact@archora.in or reach our Thane East headquarters at +91 72184 44700.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    "id": "blueprint-for-success-nabh",
    "number": "01",
    "slug": "blueprint-for-success-master-planning-nabh-turnkey-hospital-architecture",
    "category": "Hospital Design",
    "readTime": "5–6 min read",
    "date": "October 9, 2026",
    "author": "Prasad Patil",
    "authorRole": "Founder & CEO",
    "title": "The Blueprint for Success: Master Planning, NABH Compliance, and Turnkey Hospital Architecture",
    "excerpt": "Discover how specialized hospital master planning, Day-1 NABH compliance integration, modular OT/ICU engineering, and turnkey execution build high-efficiency, profitable medical facilities.",
    "tags": [
      "Master Planning",
      "NABH",
      "Turnkey Architecture"
    ],
    "featured": true,
    "status": "published",
    "coverId": "blueprint",
    "imageAlt": "Isometric architectural cutaway blueprint of a turnkey NABH-compliant hospital",
    "metaTitle": "Hospital Master Planning & NABH Turnkey Architecture | ARCHORA",
    "metaDescription": "Learn how Day-1 NABH compliance, master planning, modular OT/ICU engineering, and turnkey hospital execution cut delays and boost ROI.",
    "focusKeyword": "turnkey hospital architecture",
    "metaKeywords": [
      "turnkey hospital architecture",
      "hospital master planning India",
      "NABH compliant hospital design",
      "modular OT engineering"
    ],
    "keyTakeaways": [
      "Integrate clinical zoning, fire egress, and clean/dirty vertical cores before structural grids are locked.",
      "Unify architecture, MEP, MGPS, and equipment utility matrices inside one coordinated BIM model.",
      "Prevent multi-quarter commissioning delays through single-window turnkey governance."
    ],
    "sections": [
      {
        "heading": "Why Master Planning Dictates 25-Year Profitability",
        "body": "In hospital infrastructure, early massing and circulation decisions permanently shape staffing efficiency, energy spend, and patient throughput. A thoughtfully planned podium-and-tower campus positions Emergency, Radiology, and Critical Care along rapid vertical transit spines."
      },
      {
        "heading": "Day-1 NABH & Statutory Integration",
        "body": "Treating NABH, AERB, and NBC Fire compliance as post-design checklists causes expensive demolitions. Embedding statutory norms in schematic drawings ensures smooth inspection clearance and faster revenue ramp-up."
      },
      {
        "heading": "Turnkey Accountability From Concept to Handover",
        "body": "By bringing feasibility DPR, design, statutory licensing, modular OT engineering, civil build, and final HVAC/MGPS validation under one accountable roof, promoters eliminate inter-vendor friction."
      }
    ]
  },
  {
    "id": "healing-by-design-recovery",
    "number": "02",
    "slug": "healing-by-design-hospital-architecture-patient-recovery",
    "category": "Hospital Design",
    "readTime": "7–8 min read",
    "date": "June 27, 2025",
    "author": "Ar. Vivek Patil",
    "authorRole": "Director & Principal Architect",
    "title": "Healing by Design: How Hospital Architecture Directly Influences Patient Recovery",
    "excerpt": "Every corridor, window orientation, ceiling height, and material choice has a measurable impact on how quickly patients recover. The built environment is a silent but powerful caregiver.",
    "tags": [
      "Biophilic Design",
      "NABH",
      "Patient Recovery"
    ],
    "status": "published",
    "coverId": "healing",
    "imageAlt": "Modern healing hospital campus illuminated at twilight with calm biophilic glass facade",
    "metaTitle": "Healing by Design: Hospital Architecture & Recovery | ARCHORA",
    "metaDescription": "Explore how daylighting, acoustics, biophilic interiors, and smart wayfinding accelerate patient recovery while meeting NABH hygiene standards.",
    "focusKeyword": "healing hospital architecture",
    "metaKeywords": [
      "healing hospital architecture",
      "biophilic hospital design",
      "patient recovery environment",
      "healthcare interior design"
    ],
    "keyTakeaways": [
      "Daylight orientation and glare-free circadian lighting shorten inpatient stress responses.",
      "Acoustic absorption lowers night-time alarm fatigue in ICUs and recovery wards.",
      "Intuitive visual wayfinding calms visitors and reduces staff interruption loops."
    ],
    "sections": [
      {
        "heading": "The Built Environment as a Clinical Partner",
        "body": "Evidence-based healthcare design shows that daylight views, calm acoustics, and intuitive spatial clarity directly correlate with reduced patient anxiety, fewer perceived pain episodes, and improved staff morale."
      },
      {
        "heading": "Hospitality Warmth With Infection-Control Discipline",
        "body": "Warm timber tones, soft indirect cove lighting, and nature-inspired finishes can coexist seamlessly with non-porous, chemical-resistant surfaces required for stringent hospital disinfection."
      }
    ]
  },
  {
    "id": "hospital-licenses-approvals-india",
    "number": "03",
    "slug": "hospital-licenses-approvals-india-design-to-commissioning-guide",
    "category": "Healthcare Compliance",
    "readTime": "9–10 min read",
    "date": "July 1, 2025",
    "author": "Ar. Vivek Patil",
    "authorRole": "Director & Principal Architect",
    "title": "Hospital Licenses & Approvals in India: A Complete Design-to-Commissioning Guide (2025)",
    "excerpt": "From Land Use Clearance to NABH accreditation, a practitioner’s guide to every regulatory approval required, and how your design decisions directly determine how smoothly you move through them.",
    "tags": [
      "NABH",
      "Licensing",
      "Compliance"
    ],
    "status": "published",
    "coverId": "licenses",
    "imageAlt": "Hospital administrative compliance and licensing documentation desk",
    "metaTitle": "Hospital Licenses & Approvals Guide India (2025) | ARCHORA",
    "metaDescription": "Complete checklist of hospital licenses in India including Fire NOC, MPCB, Clinical Establishments Act, AERB eLORA, PCPNDT, and NABH.",
    "focusKeyword": "hospital licenses India",
    "metaKeywords": [
      "hospital licenses India",
      "hospital approvals checklist",
      "AERB eLORA approval",
      "NABH licensing process"
    ],
    "keyTakeaways": [
      "Sequence civic sanctions, Fire NOC, MPCB consent, and AERB eLORA approvals in parallel.",
      "Include BMW segregation rooms, STP/ETP sizing, and ramp gradients in initial drawings.",
      "Maintain an audit-ready technical dossier across construction and commissioning."
    ],
    "sections": [
      {
        "heading": "Navigating India’s Multi-Layered Regulatory Stack",
        "body": "Launching a hospital requires coordinated clearances across municipal authorities, Fire Services, Pollution Control Boards, Clinical Establishments Act registration, PCPNDT, Drug Licence, and radiation regulators like AERB."
      },
      {
        "heading": "Parallel Critical-Path Execution",
        "body": "Running licensing sequentially can stall opening by 9 to 14 months. Preparing compliance-verified drawing sets during schematic design allows parallel statutory reviews alongside site preparation."
      }
    ]
  },
  {
    "id": "hospital-zoning-circulation",
    "number": "04",
    "slug": "hospital-zoning-circulation-planning-safety-hygiene-efficiency",
    "category": "Hospital Design",
    "readTime": "8–9 min read",
    "date": "July 4, 2025",
    "author": "Ar. Aditya Kashikar",
    "authorRole": "Lead Healthcare Consultant",
    "title": "Hospital Zoning & Circulation Planning: Designing for Safety, Hygiene, and Efficiency",
    "excerpt": "Patients moving through the wrong corridors. Waste crossing clean zones. Sterile areas compromised by inadequate air pressure differentials. These are not hypothetical problems, they are real operational risks.",
    "tags": [
      "Zoning",
      "Infection Control",
      "NABH"
    ],
    "status": "published",
    "coverId": "zoning",
    "imageAlt": "Modern zoned hospital clinical procedure room with hygienic finishes",
    "metaTitle": "Hospital Zoning & Circulation Planning Guide | ARCHORA",
    "metaDescription": "Design safe hospital circulation separating public, trauma, clinician, sterile supply, and biomedical waste corridors for zero cross-contamination.",
    "focusKeyword": "hospital zoning planning",
    "metaKeywords": [
      "hospital zoning planning",
      "hospital circulation design",
      "clean dirty corridor separation",
      "infection control architecture"
    ],
    "keyTakeaways": [
      "Enforce five independent streams: Public, Staff, Critical Trauma, Clean Supply, and Soiled/BMW.",
      "Maintain positive-to-negative pressure cascades across OTs, CSSD, and isolation suites.",
      "Keep Emergency directly linked to Diagnostics and surgical vertical cores."
    ],
    "sections": [
      {
        "heading": "The Five-Stream Circulation Principle",
        "body": "Clear separation between ambulatory outpatients, ambulance trauma cases, clinicians, sterile supplies, and biomedical waste dramatically cuts cross-contamination hazards and boosts emergency response speed."
      },
      {
        "heading": "Spatial Zoning for 24/7 Operational Calm",
        "body": "Grouping noise-heavy diagnostic intake and public lounges away from quiet inpatient wings elevates both healing quality and security control during night shifts."
      }
    ]
  },
  {
    "id": "modular-ot-nabh-guide",
    "number": "05",
    "slug": "how-to-design-modular-ot-nabh-standards-complete-guide",
    "category": "Modular OT",
    "readTime": "9–10 min read",
    "date": "July 11, 2025",
    "author": "Ar. Vivek Patil",
    "authorRole": "Director & Principal Architect",
    "title": "How to Design a Modular OT That Meets NABH Standards: Complete Guide (2025)",
    "excerpt": "The operating theatre is the most demanding space in any hospital. A well-designed modular OT makes doing the right thing easy-the right air pressure differentials, zoning, surface finishes, and HEPA throw.",
    "tags": [
      "Modular OT",
      "Laminar Airflow",
      "HVAC"
    ],
    "status": "published",
    "coverId": "modular-ot",
    "imageAlt": "Hospital inpatient recovery room and surgical care environment",
    "metaTitle": "Modular OT Design Guide for NABH Standards | ARCHORA",
    "metaDescription": "Technical specifications for NABH modular operating theatres including 20-25 ACH laminar HEPA airflow, positive pressure cascades, and finishes.",
    "focusKeyword": "modular OT design NABH",
    "metaKeywords": [
      "modular OT design NABH",
      "laminar airflow operating theatre",
      "ISO Class 5 OT HVAC",
      "hospital cleanroom design"
    ],
    "keyTakeaways": [
      "Maintain 20–25 ACH with unidirectional HEPA laminar airflow over the surgical table.",
      "Step positive pressure cleanly: OT (+2.5 to +5 Pa) > Clean Corridor > General Zone.",
      "Validate particle counts, DOP/PAO filter integrity, and recovery time prior to go-live."
    ],
    "sections": [
      {
        "heading": "Cleanroom Physics Over Standard Comfort Cooling",
        "body": "Conventional AC mixes room air-unacceptable during invasive surgery. Dedicated surgical AHUs deliver vertical sterile laminar streams that sweep airborne particulates out through low-level return grilles."
      },
      {
        "heading": "Antimicrobial Finishes & Integrated Pendants",
        "body": "Joint-free stainless steel or antibacterial glass wall panels paired with ceiling-mounted surgical booms eliminate floor clutter and enable rapid terminal cleaning between cases."
      }
    ]
  },
  {
    "id": "digitally-integrated-ots",
    "number": "06",
    "slug": "digitally-integrated-ots-modern-surgeons-design-guide",
    "category": "Modular OT",
    "readTime": "9–10 min read",
    "date": "July 18, 2025",
    "author": "Dr. Kalpesh Tarmale",
    "authorRole": "Healthcare Advisor",
    "title": "Digitally Integrated OTs: What Modern Surgeons Expect & How to Design for It",
    "excerpt": "Modern surgeons work within a digital ecosystem. An OT that cannot support real-time imaging, electronic records, smart environmental controls, and seamless communication is already outdated.",
    "tags": [
      "Smart OT",
      "PACS Integration",
      "Digital OT"
    ],
    "status": "published",
    "coverId": "digital-ot",
    "imageAlt": "Digitally integrated modular operating table with smart surgical monitor suite",
    "metaTitle": "Digitally Integrated Smart OT Design Guide | ARCHORA",
    "metaDescription": "Design future-ready digital operating theatres with PACS routing, 4K surgical video, glass touch controls, and robotic boom ergonomics.",
    "focusKeyword": "digitally integrated OT",
    "metaKeywords": [
      "digitally integrated OT",
      "smart operating theatre design",
      "hybrid OT PACS integration",
      "surgical boom planning"
    ],
    "keyTakeaways": [
      "Pre-wire flush glass touch control panels for HVAC, lighting, gases, and PACS routing.",
      "Plan redundant fiber/power risers for 4K surgical video streaming and hybrid C-arms.",
      "Coordinate sterile ergonomic boom arcs in BIM to prevent monitor collisions."
    ],
    "sections": [
      {
        "heading": "Inside the Connected Surgical Suite",
        "body": "Today’s hybrid and integrated operating theatres blend intraoperative imaging, live telemedicine teaching feeds, EMR access, and environmental automation into a calm, cable-free workspace."
      },
      {
        "heading": "Future-Proofing Infrastructure Behind the Panels",
        "body": "Accessible service corridors and oversized conduit sleeves allow hospitals to upgrade cameras, robotic arms, and display ecosystems without shutting down active surgical schedules."
      }
    ]
  },
  {
    "id": "5-common-layout-mistakes",
    "number": "07",
    "slug": "5-common-mistakes-hospital-layout-planning-avoid",
    "category": "Hospital Design",
    "readTime": "9–10 min read",
    "date": "July 22, 2025",
    "author": "Ar. Aditya Kashikar",
    "authorRole": "Lead Healthcare Consultant",
    "title": "5 Common Mistakes in Hospital Layout Planning (And How to Avoid Them)",
    "excerpt": "Poor hospital layout planning costs money, delays commissioning, and endangers patients. These five mistakes appear consistently across projects of every scale-and every one of them is avoidable.",
    "tags": [
      "Hospital Planning",
      "Workflow Design",
      "NABH"
    ],
    "status": "published",
    "coverId": "layout-mistakes",
    "imageAlt": "Sunlit multi-level hospital atrium with clear circulation walkways",
    "metaTitle": "5 Common Hospital Layout Planning Mistakes | ARCHORA",
    "metaDescription": "Avoid the 5 costliest hospital layout mistakes-tight ceiling plenums, mixed lifts, weak sightlines, and late MEP planning-before slab pour.",
    "focusKeyword": "hospital layout planning mistakes",
    "metaKeywords": [
      "hospital layout planning mistakes",
      "hospital floorplan design",
      "healthcare BIM simulation",
      "CSSD OT planning"
    ],
    "keyTakeaways": [
      "Undersizing mechanical shafts and ceiling plenums forces costly last-minute redesigns.",
      "Ignoring future expansion zones traps growing hospitals inside rigid shells.",
      "Mixing public elevators with soiled-utility and bed-transfer cores breaches NABH norms."
    ],
    "sections": [
      {
        "heading": "The Top Five Layout Traps",
        "body": "Over 60% of preventable rework stems from tight slab-to-slab heights, undersized CSSD/storage rooms, tangled OPD queues, missing nurse sightlines in ICUs, and late OEM utility planning for MRI/CT."
      },
      {
        "heading": "Stress-Testing Plans Before Groundbreaking",
        "body": "Walking clinicians through 3D BIM models and operational simulations catches bottlenecks digitally-when fixing a door swing or riser costs nothing compared to concrete demolition."
      }
    ]
  },
  {
    "id": "hospital-fire-safety-nbc",
    "number": "08",
    "slug": "hospital-fire-safety-norms-nbc-2016-nabh-evacuation-guide",
    "category": "Healthcare Compliance",
    "readTime": "10–11 min read",
    "date": "July 26, 2025",
    "author": "Ar. Vivek Patil",
    "authorRole": "Director & Principal Architect",
    "title": "Hospital Fire Safety Norms: NBC 2016, NABH Compliance & Evacuation Design Guide",
    "excerpt": "Fire safety in hospitals is a life-safety obligation, not a checkbox. Design decisions around compartmentalisation, horizontal evacuation routes, refuge areas, and suppression systems save lives.",
    "tags": [
      "Fire Safety",
      "NBC 2016",
      "NABH"
    ],
    "status": "published",
    "coverId": "fire-safety",
    "imageAlt": "Wide hospital emergency exit corridor designed per NBC 2016 fire norms",
    "metaTitle": "Hospital Fire Safety Norms: NBC 2016 & NABH Guide | ARCHORA",
    "metaDescription": "Design life-safe hospitals under NBC 2016 Part 4 and NABH norms with horizontal evacuation compartments, refuge floors, and MGPS shutoffs.",
    "focusKeyword": "hospital fire safety NBC 2016",
    "metaKeywords": [
      "hospital fire safety NBC 2016",
      "NABH fire evacuation design",
      "hospital refuge area norms",
      "Fire NOC hospital India"
    ],
    "keyTakeaways": [
      "Design 2-hour fire-rated horizontal compartments so bed-bound ICU patients can relocate safely.",
      "Size dual pressurized staircases, ramps, and refuge areas strictly per NBC 2016 Part 4.",
      "Isolate oxygen manifold stores, DG yards, and UPS banks with dedicated detection & suppression."
    ],
    "sections": [
      {
        "heading": "Why Horizontal Evacuation Matters in Acute Care",
        "body": "Unlike offices, critically ill and post-operative patients cannot evacuate rapidly down stairs. Defend-in-place compartmentalization lets staff wheel beds horizontally across smoke-sealed fire doors in minutes."
      },
      {
        "heading": "Coordinating Sprinklers, Smoke Extract & MGPS Shutoffs",
        "body": "Automatic zonal medical gas shutoff valves, addressable smoke detection, and clear external fire-tender driveways ensure instant readiness during both Fire NOC audits and real emergencies."
      }
    ]
  },
  {
    "id": "startup-timeline-double",
    "number": "09",
    "slug": "why-hospital-startup-timeline-doubles-how-archora-prevents-it",
    "category": "Hospital Planning",
    "readTime": "10–11 min read",
    "date": "February 20, 2026",
    "author": "Prasad Patil",
    "authorRole": "Founder & CEO",
    "title": "Why Your Hospital Startup Timeline Will Double (And How ARCHORA Prevents It)",
    "excerpt": "Most hospital projects in India take 30+ months and blow their budget. The losses are avoidable, and they happen before a single wall is built-in the planning assumptions and sequencing choices.",
    "tags": [
      "Hospital Timeline",
      "NABH-First Design",
      "Turnkey Delivery"
    ],
    "status": "published",
    "coverId": "timeline",
    "imageAlt": "Long sunlit curved hospital corridor illustrating streamlined clinical planning",
    "metaTitle": "How to Prevent Hospital Construction Delays | ARCHORA",
    "metaDescription": "Why hospital startups take 30+ months in India and how early DPR, equipment utility matrices, and parallel approvals cut delivery time.",
    "focusKeyword": "hospital startup timeline India",
    "metaKeywords": [
      "hospital startup timeline India",
      "hospital construction delays",
      "NABH-first hospital design",
      "turnkey hospital project management"
    ],
    "keyTakeaways": [
      "Freeze specialty mix and major medical equipment specs early to eliminate mid-build change orders.",
      "Run procurement, licensing, and BIM coordination concurrently rather than sequentially.",
      "Use one single-window project governance desk to track milestones and contractor dependencies."
    ],
    "sections": [
      {
        "heading": "Where Hidden Schedule Delays Hide",
        "body": "Unresolved vendor specifications, piecemeal architect-to-MEP handoffs, and surprise municipal or AERB queries quietly inflate 15-month schedules into 30+ month capital drains."
      },
      {
        "heading": "Compressed, Predictable Turnkey Delivery",
        "body": "By locking feasibility DPR, equipment utility matrices, and Day-1 compliance up front, ARCHORA cuts rework loops and aligns construction directly toward operational revenue."
      }
    ]
  },
  {
    "id": "every-hospital-needs-a-view",
    "number": "10",
    "slug": "why-every-hospital-needs-a-view-nature-daylight-recovery",
    "category": "Hospital Design",
    "readTime": "8–9 min read",
    "date": "September 8, 2026",
    "author": "Ar. Vivek Patil",
    "authorRole": "Director & Principal Architect",
    "title": "Why Every Hospital Needs a View: Nature, Daylight and Patient Recovery",
    "excerpt": "How daylight, natural views, courtyards, and greenery can create healthier and more supportive hospital environments-without compromising clinical function or infection control.",
    "tags": [
      "Biophilic Design",
      "Daylight",
      "Healing Gardens"
    ],
    "status": "published",
    "coverId": "nature-view",
    "imageAlt": "Private biophilic hospital recovery suite overlooking sunlit courtyard greenery",
    "metaTitle": "Biophilic Hospital Design: Daylight & Nature Views | ARCHORA",
    "metaDescription": "Discover how hospital courtyards, shaded daylighting, and views of nature improve patient recovery outcomes and reduce clinical staff fatigue.",
    "focusKeyword": "biophilic hospital design",
    "metaKeywords": [
      "biophilic hospital design",
      "hospital daylight recovery",
      "healing garden hospital architecture",
      "luxury hospital suite design"
    ],
    "keyTakeaways": [
      "Position landscaped courtyards and window screens to bring diffused greenery into recovery suites.",
      "Use solar shading louvers to welcome soft daylight while cutting peak HVAC cooling loads.",
      "Provide staff respite terraces with natural views to reduce clinical burnout."
    ],
    "sections": [
      {
        "heading": "Biophilic Calm on Compact Urban Plots",
        "body": "Even dense city hospitals can carve internal lightwells, vertical planter façades, and shaded viewing balconies so patients and families remain connected to shifting daylight and living greenery."
      },
      {
        "heading": "Energy Efficiency Meets Human Dignity",
        "body": "Thoughtful façade glazing and patterned sun-breakers deliver panoramic outdoor views while maintaining strict indoor thermal stability and privacy."
      }
    ]
  }
];

export const MASTERPLAN_PRESETS: MasterplanPreset[] = [
  {
    id: 'tertiary',
    name: '150-Bed Tertiary Hospital',
    subtitle: 'Greenfield Podium & Twin-Wing Acute Care Tower',
    area: '1,15,000 sq.ft',
    capacity: '150 Beds · 5 Modular OTs',
    compliance: 'NABH 6th Ed. HCO · AERB · NBC Fire',
    levels: 'B2 + G + 8 Floors',
    zones: [
      { name: 'Emergency & Radiology Podium', color: '#38BDF8', share: '24%' },
      { name: 'Surgical OT & Critical Care Core', color: '#E5C17B', share: '28%' },
      { name: 'Inpatient Healing Towers', color: '#94A3B8', share: '34%' },
      { name: 'CSSD, MGPS & Central Utilities', color: '#64748B', share: '14%' },
    ],
  },
  {
    id: 'college',
    name: 'NMC Medical College Campus',
    subtitle: 'Integrated Teaching Hospital, Academic Block & Research Spine',
    area: '4,80,000 sq.ft',
    capacity: '150 MBBS Seats · 600 Beds',
    compliance: 'NMC & INC Compliant · NABH HCO',
    levels: 'G + 6 Academic · G + 9 Hospital',
    zones: [
      { name: 'Academic Lecture & Sim Labs', color: '#38BDF8', share: '30%' },
      { name: 'Teaching Hospital Wards', color: '#E5C17B', share: '42%' },
      { name: 'Research & Diagnostics Bridge', color: '#94A3B8', share: '16%' },
      { name: 'Central Plaza & Residential Core', color: '#64748B', share: '12%' },
    ],
  },
  {
    id: 'diagnostics',
    name: 'Diagnostic & Imaging Hub',
    subtitle: 'AERB Shielded Radiology Podium & NABL Molecular Floor',
    area: '18,500 sq.ft',
    capacity: '3T MRI · 128-Slice CT · BSL-2 Lab',
    compliance: 'AERB eLORA · NABL ISO 15189',
    levels: 'Ground + Mezzanine Technical Deck',
    zones: [
      { name: 'Shielded MRI & CT Vaults', color: '#38BDF8', share: '32%' },
      { name: 'Unidirectional Pathology Lab', color: '#E5C17B', share: '26%' },
      { name: 'Calm Patient Lounge & Prep', color: '#94A3B8', share: '28%' },
      { name: 'Chiller, UPS & Quench Shaft', color: '#64748B', share: '14%' },
    ],
  },
];

export const FACILITY_FORM_OPTIONS = [
  'Hospital',
  'Clinic',
  'Medical College',
  'Diagnostic Lab',
  'Modular OT',
  'IVF / Fertility Center',
  'Oncology / Cardiac Center',
  'Rehabilitation / Care Home',
];

export const BED_SCALE_OPTIONS = [
  'Diagnostic / Clinic (No Beds)',
  '10 – 30 Beds',
  '31 – 100 Beds',
  '101 – 250 Beds',
  '251 – 500+ Beds / Campus',
];

export const PROJECT_STAGE_OPTIONS = [
  'Idea / Feasibility Stage',
  'Land / Floorplate Secured',
  'Brownfield / Renovation',
  'Upgrade for NABH / NABL / AERB',
  'Ready for Turnkey Construction',
];

export const HQ_DETAILS = {
  "address": "903 Niramaya Heights, Parsik Nagar, Kalwa, Thane East, Thane 400605, Maharashtra, India",
  "footerSummary": "Mumbai Metropolitan Region (Thane), India · Serving India, Africa & Global Markets",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=903+Niramaya+Heights+Parsik+Nagar+Kalwa+Thane+East+400605+Maharashtra+India",
  "mapsEmbedQuery": "903+Niramaya+Heights+Parsik+Nagar+Kalwa+Thane+East+400605+Maharashtra+India",
  "phoneDisplay": "+91 72184 44700",
  "phoneHref": "tel:+917218444700",
  "whatsappHref": "https://wa.me/917218444700",
  "email": "contact@archora.in",
  "domain": "archora.in",
  "hours": "Mon – Sat · 9:30 AM – 6:30 PM IST"
};

// ---------------- TWO-TIER GLOBAL POSITIONING ----------------

export interface DeliveryTierService {
  number: string;
  title: string;
  scopeBadge: string;
  summary: string;
  deliverables: string;
  standards: string;
}

export const GLOBAL_SERVICES_TIER_A: DeliveryTierService[] = [
  {
    number: 'A1',
    title: 'Feasibility Studies & Bankable DPRs',
    scopeBadge: 'Global',
    summary:
      'Catchment demand studies, clinical bed-mix modelling, CapEx/OpEx projections, and lender-ready Detailed Project Reports structured for PE investors, diaspora promoters, and DFIs.',
    deliverables: 'Market Audit · Bed Mix · Financial DPR',
    standards: 'IFC / World Bank · Bankable Briefs',
  },
  {
    number: 'A2',
    title: 'Hospital Master Planning & Architecture',
    scopeBadge: 'Global',
    summary:
      'Phased campus master plans, clean/dirty zoning cores, clinical workflow adjacencies, daylighting, and clinical interiors & healing environments engineered for long-term expansion.',
    deliverables: 'Master Plan · Clinical Zoning · Schematic & DD',
    standards: 'FGI · UK HBN · WHO Frameworks',
  },
  {
    number: 'A3',
    title: 'International Accreditation & Compliance',
    scopeBadge: 'Global',
    summary:
      'Independent spatial and life-safety compliance reviews built into schematic drawings, covering JCI, UK HTM/HBN, COHSASA/SafeCare, FGI, WHO, and NABH/NABL.',
    deliverables: 'Compliance Audits · Egress · IPC Zoning',
    standards: 'JCI · COHSASA · SafeCare · NABH',
  },
  {
    number: 'A4',
    title: 'Healthcare MEP & Specialized Structural Design',
    scopeBadge: 'Global',
    summary:
      'Pressure-cascade HVAC, HTM 02-01 medical gas pipelines, resilient power/water/PSA oxygen planning, heavy imaging slabs, and radiation bunker engineering.',
    deliverables: 'HVAC · MGPS · Power · Structural Loads',
    standards: 'HTM 03-01 · HTM 02-01 · ASHRAE 170',
  },
  {
    number: 'A5',
    title: 'Vendor-Neutral Medical Equipment Planning',
    scopeBadge: 'Global',
    summary:
      'Room-by-room Equipment Data Sheets, pre-installation utility matrices, and unbiased technical specifications protecting promoters from vendor lock-in.',
    deliverables: 'RDS · Utility Matrix · Technical BOQ',
    standards: 'OEM-Neutral Specifications',
  },
  {
    number: 'A6',
    title: 'BIM Coordination & PMC (with Local AoR)',
    scopeBadge: 'Global',
    summary:
      'Coordinated Revit BIM packages, value-engineering reviews, remote construction oversight, and structured handoff with your local Architect of Record.',
    deliverables: 'BIM Clash Detection · AoR Dossier · QA',
    standards: 'ISO 19650 · NEC3/4 Governance',
  },
];

export const INDIA_TURNKEY_TIER_B: DeliveryTierService[] = [
  {
    number: 'B1',
    title: 'Modular OT & ICU Supply and Installation',
    scopeBadge: 'India Only',
    summary:
      'Prefabricated antimicrobial operating theatres, laminar HEPA canopies, pendant booms, and positive/negative pressure isolation ICU suites delivered through execution partners.',
    deliverables: 'ISO Class 5–7 OT · Validation Testing',
    standards: 'ISO 14644 · NABH OT Guidelines',
  },
  {
    number: 'B2',
    title: 'Turnkey Civil & Clinical Interiors Execution',
    scopeBadge: 'India Only',
    summary:
      'End-to-end RCC, masonry, antibacterial flooring, acoustic patient rooms, and clinical interiors & healing environments under single-window India contracts.',
    deliverables: 'Civil Build · Clinical Fit-Out · Wayfinding',
    standards: 'NBC 2016 · Hospital-Grade Finishes',
  },
  {
    number: 'B3',
    title: 'Indian Statutory Licensing & Approvals',
    scopeBadge: 'India Only',
    summary:
      'Documentation and authority liaison spanning NABH, NABL, NMC, INC, AERB eLORA radiation licences, PCPNDT segregation, Fire NOC, MPCB/BMW, and Clinical Establishment registration.',
    deliverables: 'Fire NOC · AERB · MPCB · NABH Filings',
    standards: 'State & Central Indian Regulations',
  },
  {
    number: 'B4',
    title: 'Medical Equipment Procurement & Commissioning',
    scopeBadge: 'India Only',
    summary:
      'Comparative tender evaluation, OEM rigging supervision, third-party HVAC particle validation, MGPS purity testing, and Day-1 operational handover in India.',
    deliverables: 'Procurement · Calibration · Go-Live Drills',
    standards: 'Audit-Ready Commissioning',
  },
];

export const INTERNATIONAL_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Site & Feasibility Discovery',
    summary:
      'Catchment analysis, climate & infrastructure audit (power, water, oxygen), regulatory mapping, and bankable clinical bed-mix framing with promoters and investors.',
    output: 'Feasibility Brief & Programme Schedule',
  },
  {
    step: '02',
    title: 'Concept, Clinical Zoning & BIM Design',
    summary:
      'Master planning, clean/dirty circulation cores, Room Data Sheets, healthcare MEP schematics, and coordinated Revit BIM models aligned to JCI, HTM/HBN, COHSASA, or NABH.',
    output: 'Coordinated Schematic & DD BIM Package',
  },
  {
    step: '03',
    title: 'Local Architect of Record (AoR) Handoff',
    summary:
      'Seamless technical collaboration with your registered local Architect of Record and structural engineer for country-specific building codes, permits, and municipal approvals.',
    output: 'Permit-Ready AoR Coordination Dossier',
  },
  {
    step: '04',
    title: 'Supervision & Commissioning Support',
    summary:
      'Scheduled milestone reviews, RFIs, shop-drawing checks, equipment pre-installation audits, and remote or on-site commissioning sign-off through facility opening.',
    output: 'Accreditation-Ready Operational Sign-Off',
  },
];

export const COMPLIANCE_MATRIX = {
  globalAfrica: [
    { code: 'JCI', label: 'Joint Commission International' },
    { code: 'UK HTM / HBN', label: 'NHS Technical & Building Notes' },
    { code: 'FGI', label: 'Facility Guidelines Institute' },
    { code: 'WHO', label: 'Health Facility Standards' },
    { code: 'IFC / WB EHS', label: 'Development Bank Safeguards' },
    { code: 'COHSASA / SafeCare', label: 'African Quality Accreditation' },
  ],
  india: [
    { code: 'NABH', label: '6th Edition Hospital Standards' },
    { code: 'NABL', label: 'ISO 15189 Medical Laboratories' },
    { code: 'NMC / INC', label: 'Medical & Nursing Campuses' },
    { code: 'AERB eLORA', label: 'Radiation Shielding & Bunkers' },
    { code: 'NBC 2016', label: 'Fire & Life-Safety Egress' },
    { code: 'PCPNDT / ART', label: 'Diagnostic & Fertility Zoning' },
  ],
};

export interface StandardComparisonRow {
  parameter: string;
  nabh: string;
  jci: string;
  ukHbn: string;
}

export const STANDARD_COMPARISON_TABLE: StandardComparisonRow[] = [
  {
    parameter: 'Primary Geographic Scope',
    nabh: 'India (mandatory for Ayushman Bharat & major insurers)',
    jci: 'Global, Africa, Gulf & international patient hospitals',
    ukHbn: 'United Kingdom NHS & benchmark Commonwealth markets',
  },
  {
    parameter: 'Operating Theatre Air Changes',
    nabh: 'Minimum 20 ACPH (super-speciality 25+ ACPH) with HEPA',
    jci: '20–25+ ACPH positive pressure (+2.5 to +15 Pa) per ASHRAE 170',
    ukHbn: '25 ACPH conventional / ultraclean canopy per HTM 03-01',
  },
  {
    parameter: 'Infection Prevention Zoning',
    nabh: 'Restricted / Semi-restricted / Unrestricted + CSSD barrier',
    jci: 'Risk-based ICRA barriers & strict dirty-to-sterile separation',
    ukHbn: 'Dedicated single-bed isolation lobbies & HBN 00-09 suites',
  },
  {
    parameter: 'Medical Gas Pipeline Reference',
    nabh: 'HTM 02-01 / ISO 7396 aligned manifold & alarm panels',
    jci: 'NFPA 99 or ISO 7396 / HTM 02-01 dual-source redundancy',
    ukHbn: 'Strict HTM 02-01 AVSU zoning & duplex plant resilience',
  },
  {
    parameter: 'Space Planning Emphasis',
    nabh: '600–850 sq ft/bed baseline; cost-sensitive acute density',
    jci: '750–1,000+ sq ft/bed; patient safety, privacy & wayfinding',
    ukHbn: 'High single-room acuity, standardized room ergonomics (HBN)',
  },
];

export const QUOTABLE_ENGINEERING_FACT =
  'In a JCI- and HTM 03-01-aligned operating theatre, positive pressure is maintained at a minimum of 20 to 25 air changes per hour with HEPA filtration to prevent airborne contamination across the sterile surgical field.';

export const AFRICA_MARKET_FAQS = [
  {
    q: 'How does ARCHORA design hospitals in Kenya, Nigeria, Ghana, or Mozambique without a local branch office?',
    a: 'We deliver full specialist hospital planning, clinical zoning, Room Data Sheets, healthcare MEP schematics, medical equipment planning, and Revit BIM packages remotely, then collaborate directly with your registered local Architect of Record (AoR) and structural engineer for country-specific building codes and municipal permits.',
  },
  {
    q: 'Can you align our feasibility study and design to IFC, AfDB, or DFI lender requirements?',
    a: 'Yes. Our bankable Detailed Project Reports (DPRs) integrate catchment demand, phased bed-mix CapEx/OpEx modelling, and IFC/World Bank EHS safeguards so private equity sponsors, diaspora hospital founders, and development finance institutions can evaluate risk cleanly.',
  },
  {
    q: 'How do you handle unreliable grid power, water supply, and medical oxygen in African contexts?',
    a: 'We design resilient hospital utility spines from schematic stage, pairing solar-hybrid power backup, borehole/RO water storage, tropical passive envelope strategies, and on-site PSA oxygen generation with HTM 02-01 medical gas pipelines.',
  },
  {
    q: 'Which accreditation frameworks do you target for African hospitals?',
    a: 'Depending on promoter goals, we align layouts to Joint Commission International (JCI), COHSASA, SafeCare, UK NHS HTM/HBN, FGI, and WHO health facility standards.',
  },
];

export const INDIA_MARKET_FAQS = [
  {
    q: 'Can ARCHORA handle both architecture and turnkey execution in India?',
    a: 'Yes. Every commission starts with specialized healthcare architecture, clinical zoning, and NABH/NABL-aligned MEP engineering. For Indian doctor-promoters and hospital groups, we also offer single-window turnkey civil construction, modular OT/ICU installation, equipment procurement, and statutory licensing through ARCHORA execution partners.',
  },
  {
    q: 'Which Indian statutory approvals and accreditations are integrated into Day-1 drawings?',
    a: 'We design to NABH (6th Edition), NABL (ISO 15189), NMC/INC campus norms, AERB eLORA radiation shielding, PCPNDT waiting segregation, NBC 2016 fire egress, Fire NOC, MPCB/BMW consent, and Clinical Establishment registration.',
  },
  {
    q: 'Do you take up hospital conversions and brownfield redevelopments in Indian metro cities?',
    a: 'Yes. We actively execute floor conversions, commercial-to-hospital retrofits, and operational hospital expansions, resolving structural loads, lift cores, MEP risers, and fire exits without halting adjacent active floors.',
  },
];

export const AFRICA_MARKET_PRIORITIES = [
  {
    title: 'Phased & Modular Expansion',
    description:
      'Master plans designed as 50 → 120 → 250-bed capital phases so promoters can open generating revenue early and expand vertically or horizontally without shutting clinical wings.',
  },
  {
    title: 'Power, Water & PSA Oxygen Resilience',
    description:
      'Tropical climate envelopes, solar-hybrid power redundancy, borehole/RO water treatment, and on-site PSA oxygen generation integrated directly into the site utility spine.',
  },
  {
    title: 'IPC, Natural Ventilation & Pressure Cascades',
    description:
      'Evidence-based infection prevention balancing passive cross-ventilation in low-acuity OPD/wards with sealed HEPA pressure cascades in OTs, ICUs, and TB/isolation rooms.',
  },
  {
    title: 'Bankable DPRs for PE, Diaspora & DFIs',
    description:
      'Clinical bed-mix, CapEx/OpEx schedules, and EHS compliance aligned for private equity groups, diaspora hospital founders, and development lenders such as IFC and AfDB.',
  },
];

export const INDIA_MARKET_PRIORITIES = [
  {
    title: 'Doctor-Promoter Capital Efficiency',
    description:
      'Layouts tuned to Indian urban plot sizes, FSI ratios, and revenue-generating bed mixes, maximizing clinical throughput without compromising NABH accreditation clearances.',
  },
  {
    title: 'Day-1 NABH, NABL, NMC & AERB',
    description:
      'Every corridor width, ramp gradient, PCPNDT waiting zone, radiation bunker wall, and CSSD barrier is locked in schematic drawings before excavation begins.',
  },
  {
    title: 'Optional Single-Window Turnkey Execution',
    description:
      'Through Archora execution partners in India, promoters can extend architecture directly into civil construction, modular OT/ICU supply, clinical interiors, and commissioning.',
  },
  {
    title: 'Statutory Licensing & Approvals Liaison',
    description:
      'Coordinated submissions covering Fire NOC, Pollution Control Board consents, BMW management, Clinical Establishment Act, Drug/Blood Bank, and AERB eLORA.',
  },
];

export const PROJECT_COUNTRIES = [
  'India',
  'Kenya',
  'Nigeria',
  'Ghana',
  'Tanzania',
  'Uganda',
  'Rwanda',
  'South Africa',
  'Mozambique',
  'Zambia',
  'Ethiopia',
  'United Arab Emirates',
  'Saudi Arabia',
  'Oman',
  'Qatar',
  'United Kingdom',
  'Other International',
];

export const ENGAGEMENT_SCOPE_OPTIONS = [
  'Global Design & Advisory',
  'India Turnkey Delivery',
] as const;

