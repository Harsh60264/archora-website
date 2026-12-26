import {
  GLOBAL_SERVICES_TIER_A,
  HQ_DETAILS,
  INDIA_TURNKEY_TIER_B,
  JOURNAL_ARTICLES,
  LEADERSHIP_TEAM,
  PROJECT_CASE_STUDIES,
  type DeliveryTierService,
  type JournalArticle,
  type LeaderItem,
  type ProjectCaseStudy,
} from '../data/archoraData';

export type InquiryStatus = 'New' | 'Reviewed' | 'Scheduled' | 'Archived';

export interface ConsultationInquiry {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  country?: string;
  scope?: string;
  facilityType: string;
  bedScale: string;
  projectStage: string;
  brief: string;
  status: InquiryStatus;
}

export interface AdminCredentialsRecord {
  email: string;
  salt: string;
  passwordHash: string;
  updatedAt: string;
}

const KEYS = {
  articles: 'archora_journal_articles_v2',
  inquiries: 'archora_inquiries_v2',
  adminAuth: 'archora_admin_auth_v3',
  adminSession: 'archora_admin_session_v3',
  lockout: 'archora_admin_lockout_v3',
};

const DEFAULT_ADMIN_SEED: AdminCredentialsRecord = {
  email: 'prasad',
  salt: 'a7d39e14f80b6c2291e54a0d387b6f12',
  passwordHash: 'b8139892bf5e4ca115ac45840b8bfa57059038b8750e9c7c889a158703197830',
  updatedAt: '2026-12-26T00:00:00.000Z',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadArticles(): JournalArticle[] {
  const stored = safeRead<JournalArticle[] | null>(KEYS.articles, null);
  if (!Array.isArray(stored) || stored.length === 0) {
    return JOURNAL_ARTICLES;
  }
  const byId = new Map(JOURNAL_ARTICLES.map((a) => [a.id, a]));
  return stored.map((item) => {
    const seed = byId.get(item.id);
    if (!seed) return item;
    return {
      ...seed,
      ...item,
      slug: item.slug || seed.slug,
      author: item.author || seed.author,
      authorRole: item.authorRole || seed.authorRole,
      imageAlt: item.imageAlt || seed.imageAlt,
      metaTitle: item.metaTitle || seed.metaTitle,
      metaDescription: item.metaDescription || seed.metaDescription,
      focusKeyword: item.focusKeyword || seed.focusKeyword,
      metaKeywords: item.metaKeywords?.length ? item.metaKeywords : seed.metaKeywords,
    };
  });
}

export function saveArticles(articles: JournalArticle[]): boolean {
  return safeWrite(KEYS.articles, articles);
}

export function resetDefaultArticles(): JournalArticle[] {
  safeWrite(KEYS.articles, JOURNAL_ARTICLES);
  return JOURNAL_ARTICLES;
}

export function loadInquiries(): ConsultationInquiry[] {
  const stored = safeRead<ConsultationInquiry[]>(KEYS.inquiries, []);
  return Array.isArray(stored) ? stored : [];
}

export function saveInquiries(inquiries: ConsultationInquiry[]): boolean {
  return safeWrite(KEYS.inquiries, inquiries);
}

export function appendInquiry(
  entry: Omit<ConsultationInquiry, 'id' | 'createdAt' | 'status'>
): ConsultationInquiry {
  const existing = loadInquiries();
  const next: ConsultationInquiry = {
    ...entry,
    id: `INQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'New',
  };
  saveInquiries([next, ...existing]);
  return next;
}

// Client-side SHA-256 salted password hashing (never stores plaintext passcodes)
function randomHex(bytes = 16): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hashPasscode(passcode: string, salt: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(`${salt}:${passcode}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic mixing if subtle crypto is unavailable in a non-HTTPS sandbox
  let h = 2166136261;
  const input = `${salt}:${passcode}`;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

export function getAdminCredentials(): AdminCredentialsRecord {
  const stored = safeRead<AdminCredentialsRecord | null>(KEYS.adminAuth, null);
  if (stored && stored.email && stored.passwordHash) {
    return stored;
  }
  safeWrite(KEYS.adminAuth, DEFAULT_ADMIN_SEED);
  return DEFAULT_ADMIN_SEED;
}

export async function setupAdminCredentials(
  email: string,
  passcode: string
): Promise<AdminCredentialsRecord> {
  const salt = randomHex(16);
  const passwordHash = await hashPasscode(passcode, salt);
  const record: AdminCredentialsRecord = {
    email: email.trim().toLowerCase(),
    salt,
    passwordHash,
    updatedAt: new Date().toISOString(),
  };
  safeWrite(KEYS.adminAuth, record);
  return record;
}

export async function verifyAdminLogin(
  email: string,
  passcode: string
): Promise<{ ok: boolean; error?: string }> {
  const lockout = safeRead<{ attempts: number; lockedUntil: number }>(KEYS.lockout, {
    attempts: 0,
    lockedUntil: 0,
  });

  if (Date.now() < lockout.lockedUntil) {
    const secs = Math.ceil((lockout.lockedUntil - Date.now()) / 1000);
    return { ok: false, error: `Too many failed attempts. Please wait ${secs}s before retrying.` };
  }

  const creds = getAdminCredentials();
  const attemptedHash = await hashPasscode(passcode, creds.salt);
  if (email.trim().toLowerCase() === creds.email && attemptedHash === creds.passwordHash) {
    safeWrite(KEYS.lockout, { attempts: 0, lockedUntil: 0 });
    return { ok: true };
  }

  const nextAttempts = lockout.attempts + 1;
  const lockedUntil = nextAttempts >= 5 ? Date.now() + 30_000 : 0;
  safeWrite(KEYS.lockout, { attempts: nextAttempts, lockedUntil });

  if (lockedUntil > 0) {
    return { ok: false, error: 'Locked for 30 seconds after 5 failed attempts.' };
  }
  return {
    ok: false,
    error: `Invalid username or password. ${5 - nextAttempts} attempt(s) remaining.`,
  };
}

export function isAdminSessionActive(): boolean {
  try {
    const raw = window.sessionStorage.getItem(KEYS.adminSession);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { expiresAt: number };
    return Date.now() < parsed.expiresAt;
  } catch {
    return false;
  }
}

export function setAdminSession(active: boolean) {
  try {
    if (active) {
      window.sessionStorage.setItem(
        KEYS.adminSession,
        JSON.stringify({ expiresAt: Date.now() + 2 * 60 * 60 * 1000 })
      );
    } else {
      window.sessionStorage.removeItem(KEYS.adminSession);
    }
  } catch {
    // ignore storage errors
  }
}

// ---------- FULL SITE CMS STORAGE ----------

export interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
  imageAvifUrl?: string;
  cropMode: 'full' | 'svg-crop';
  objectPosition?: 'center' | 'right';
  viewBox?: string;
  imgW?: number;
  imgH?: number;
  enabled: boolean;
}

export interface SiteSettings {
  heroEyebrow: string;
  heroHeadline: string;
  heroSubhead: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroCodes: string;
  slideIntervalSec: number;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string;
  footerSummary: string;
  hours: string;
}

export interface CmsServiceItem extends DeliveryTierService {
  id: string;
  tier: 'A' | 'B';
}

const CMS_KEYS = {
  heroSlides: 'archora_hero_slides_v1',
  siteSettings: 'archora_site_settings_v1',
  projects: 'archora_projects_v1',
  services: 'archora_services_v1',
  leaders: 'archora_leaders_v1',
};

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-daylight-campus',
    label: 'Multispecialty Campus',
    caption: 'Daylight-driven hospital campus with clear emergency & visitor separation.',
    imageUrl: '/assets/aistudio/image_3eb88b8a-hero.webp',
    imageAvifUrl: '/assets/aistudio/image_3eb88b8a-hero.avif',
    cropMode: 'full',
    objectPosition: 'right',
    enabled: true,
  },
  {
    id: 'slide-twilight-bim',
    label: 'Master Planning & BIM',
    caption: 'Integrated clinical zoning, structural grids, and acute-care campus architecture.',
    imageUrl: '/assets/aistudio/download_e182bc32.webp',
    cropMode: 'svg-crop',
    viewBox: '420 75 924 585',
    imgW: 1344,
    imgH: 756,
    enabled: true,
  },
  {
    id: 'slide-healing-atrium',
    label: 'Healing Atrium & Interiors',
    caption: 'Natural light wells and infection-controlled circulation across inpatient zones.',
    imageUrl: '/assets/aistudio/image_a5cfb5ce.webp',
    cropMode: 'svg-crop',
    viewBox: '930 460 414 214',
    imgW: 1451,
    imgH: 940,
    enabled: true,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroEyebrow: 'Specialized Healthcare Architecture · India & Africa',
  heroHeadline: 'Healthcare Architecture Engineered for Clinical Excellence.',
  heroSubhead:
    'Hospital master planning, clinical zoning, and healthcare MEP engineering delivered worldwide, across India, Africa, and international markets. Guided by 18+ years of UK NHS-level leadership, with turnkey execution across India.',
  heroPrimaryCta: 'Book a Project Scoping Call',
  heroSecondaryCta: 'Explore Our Projects',
  heroCodes: 'JCI · UK HTM / HBN · COHSASA · FGI · NABH / NABL',
  slideIntervalSec: 6,
  phoneDisplay: HQ_DETAILS.phoneDisplay,
  phoneHref: HQ_DETAILS.phoneHref,
  email: HQ_DETAILS.email,
  address: HQ_DETAILS.address,
  footerSummary: HQ_DETAILS.footerSummary,
  hours: HQ_DETAILS.hours,
};

export const DEFAULT_CMS_SERVICES: CmsServiceItem[] = [
  ...GLOBAL_SERVICES_TIER_A.map((s) => ({ ...s, id: `svc-${s.number.toLowerCase()}`, tier: 'A' as const })),
  ...INDIA_TURNKEY_TIER_B.map((s) => ({ ...s, id: `svc-${s.number.toLowerCase()}`, tier: 'B' as const })),
];

export const DEFAULT_CMS_LEADERS: LeaderItem[] = LEADERSHIP_TEAM.map((l, idx) => ({
  ...l,
  id: l.id || `leader-${idx + 1}-${l.portraitId}`,
}));

export function loadHeroSlides(): HeroSlide[] {
  const stored = safeRead<HeroSlide[] | null>(CMS_KEYS.heroSlides, null);
  return Array.isArray(stored) && stored.length > 0 ? stored : DEFAULT_HERO_SLIDES;
}
export function saveHeroSlides(slides: HeroSlide[]): boolean {
  return safeWrite(CMS_KEYS.heroSlides, slides);
}
export function resetHeroSlides(): HeroSlide[] {
  safeWrite(CMS_KEYS.heroSlides, DEFAULT_HERO_SLIDES);
  return DEFAULT_HERO_SLIDES;
}

export function loadSiteSettings(): SiteSettings {
  const stored = safeRead<Partial<SiteSettings> | null>(CMS_KEYS.siteSettings, null);
  return { ...DEFAULT_SITE_SETTINGS, ...(stored || {}) };
}
export function saveSiteSettings(settings: SiteSettings): boolean {
  return safeWrite(CMS_KEYS.siteSettings, settings);
}
export function resetSiteSettings(): SiteSettings {
  safeWrite(CMS_KEYS.siteSettings, DEFAULT_SITE_SETTINGS);
  return DEFAULT_SITE_SETTINGS;
}

export function loadProjects(): ProjectCaseStudy[] {
  const stored = safeRead<ProjectCaseStudy[] | null>(CMS_KEYS.projects, null);
  return Array.isArray(stored) && stored.length > 0 ? stored : PROJECT_CASE_STUDIES;
}
export function saveProjects(projects: ProjectCaseStudy[]): boolean {
  return safeWrite(CMS_KEYS.projects, projects);
}
export function resetProjects(): ProjectCaseStudy[] {
  safeWrite(CMS_KEYS.projects, PROJECT_CASE_STUDIES);
  return PROJECT_CASE_STUDIES;
}

export function loadCmsServices(): CmsServiceItem[] {
  const stored = safeRead<CmsServiceItem[] | null>(CMS_KEYS.services, null);
  return Array.isArray(stored) && stored.length > 0 ? stored : DEFAULT_CMS_SERVICES;
}
export function saveCmsServices(services: CmsServiceItem[]): boolean {
  return safeWrite(CMS_KEYS.services, services);
}
export function resetCmsServices(): CmsServiceItem[] {
  safeWrite(CMS_KEYS.services, DEFAULT_CMS_SERVICES);
  return DEFAULT_CMS_SERVICES;
}

export function loadLeaders(): LeaderItem[] {
  const stored = safeRead<LeaderItem[] | null>(CMS_KEYS.leaders, null);
  return Array.isArray(stored) && stored.length > 0 ? stored : DEFAULT_CMS_LEADERS;
}
export function saveLeaders(leaders: LeaderItem[]): boolean {
  return safeWrite(CMS_KEYS.leaders, leaders);
}
export function resetLeaders(): LeaderItem[] {
  safeWrite(CMS_KEYS.leaders, DEFAULT_CMS_LEADERS);
  return DEFAULT_CMS_LEADERS;
}

/**
 * Compresses an uploaded image file via Canvas so it stores safely in localStorage
 * without blowing past browser quota limits.
 */
export function compressImageFileToDataUrl(
  file: File,
  maxWidth = 1400,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
