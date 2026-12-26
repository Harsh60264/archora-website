import { useState, useMemo, type FormEvent, type ChangeEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Star,
  Download,
  RotateCcw,
  FileText,
  Inbox,
  LayoutDashboard,
  KeyRound,
  Check,
  X,
  Upload,
  Copy,
  ArrowUp,
  ArrowDown,
  Search,
  Globe,
  Sparkles,
  UserCheck,
  Link2,
  AlertCircle,
  Table2,
  List as ListIcon,
  Quote,
  AlignLeft,
  Image as ImageIcon,
  Building2,
  Layers,
  Users,
} from 'lucide-react';
import {
  LEADERSHIP_TEAM,
  type JournalArticle,
  type JournalArticleSection,
  type LeaderItem,
  type ProjectCaseStudy,
} from '../data/archoraData';
import type { PageRoute } from '../hooks/usePageSeo';
import {
  getAdminCredentials,
  setupAdminCredentials,
  verifyAdminLogin,
  isAdminSessionActive,
  setAdminSession,
  loadInquiries,
  saveInquiries,
  resetDefaultArticles,
  type CmsServiceItem,
  type ConsultationInquiry,
  type HeroSlide,
  type InquiryStatus,
  type SiteSettings,
} from '../lib/archoraStore';
import {
  BUILT_IN_COVERS,
  BUILT_IN_COVER_KEYS,
  JournalCover,
  type BuiltInCoverId,
} from '../components/MediaCrops';
import { ArchoraLogo } from '../components/ArchoraLogo';
import {
  HeroSettingsManager,
  ProjectsManager,
  ServicesManager,
  LeadersManager,
} from '../components/AdminSiteManager';

interface AdminPageProps {
  articles: JournalArticle[];
  onArticlesChange: (next: JournalArticle[]) => void;
  heroSlides: HeroSlide[];
  onHeroSlidesChange: (next: HeroSlide[]) => void;
  siteSettings: SiteSettings;
  onSiteSettingsChange: (next: SiteSettings) => void;
  projects: ProjectCaseStudy[];
  onProjectsChange: (next: ProjectCaseStudy[]) => void;
  services: CmsServiceItem[];
  onServicesChange: (next: CmsServiceItem[]) => void;
  leaders: LeaderItem[];
  onLeadersChange: (next: LeaderItem[]) => void;
  onNavigate: (route: PageRoute) => void;
  onPreviewArticle: (article: JournalArticle) => void;
  inquiryVersion: number;
}

type AdminTab =
  | 'overview'
  | 'hero'
  | 'journal'
  | 'projects'
  | 'services'
  | 'leaders'
  | 'inquiries'
  | 'security';

const ARTICLE_CATEGORIES = [
  'Hospital Design',
  'Healthcare Compliance',
  'Modular OT',
  'Hospital Planning',
  'Radiation Engineering',
  'Clinical Operations',
];

const AUTHOR_PRESETS = [
  ...LEADERSHIP_TEAM.map((l) => ({ name: l.name, role: l.role })),
  { name: 'ARCHORA Editorial Desk', role: 'Healthcare Architecture Advisory' },
];

const INQUIRY_STATUSES: InquiryStatus[] = ['New', 'Reviewed', 'Scheduled', 'Archived'];

function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function getSectionPlainText(section: JournalArticleSection): string {
  const tableText = section.table
    ? [
        section.table.caption || '',
        ...section.table.headers,
        ...section.table.rows.flat(),
      ].join(' ')
    : '';
  return [
    section.heading,
    section.body,
    ...(section.paragraphs || []),
    ...(section.bullets || []),
    section.callout || '',
    tableText,
  ].join(' ');
}

function countWords(article: JournalArticle, takeawaysRaw: string): number {
  const parts = [
    article.title,
    article.excerpt,
    takeawaysRaw,
    ...article.sections.map((s) => getSectionPlainText(s)),
  ];
  const joined = parts.join(' ').trim();
  if (!joined) return 0;
  return joined.split(/\s+/).filter(Boolean).length;
}

function computeSeoAudit(
  draft: JournalArticle,
  metaKeywordsList: string[],
  fullBodyText: string
) {
  const titleLen = (draft.metaTitle || draft.title).trim().length;
  const descLen = (draft.metaDescription || draft.excerpt).trim().length;
  const slug = (draft.slug || '').trim();
  const focus = (draft.focusKeyword || '').trim().toLowerCase();
  const alt = (draft.imageAlt || '').trim();

  const focusInTitle =
    Boolean(focus) &&
    ((draft.metaTitle || '').toLowerCase().includes(focus) ||
      draft.title.toLowerCase().includes(focus));
  const focusInBody = Boolean(focus) && fullBodyText.toLowerCase().includes(focus);

  const checks = [
    {
      label: 'Focus Keyword set & used in title',
      ok: Boolean(focus) && focusInTitle,
      hint: !focus
        ? 'Add a primary search keyword'
        : focusInTitle
          ? 'Found in headline/meta title'
          : 'Include keyword in Title or Meta Title',
    },
    {
      label: 'Focus Keyword appears in content',
      ok: focusInBody,
      hint: focus ? (focusInBody ? 'Present in body text' : 'Use keyword inside excerpt or body') : 'Set keyword first',
    },
    {
      label: 'Meta Title length (30–60 chars)',
      ok: titleLen >= 30 && titleLen <= 60,
      hint: `${titleLen} / 60 characters`,
    },
    {
      label: 'Meta Description (120–160 chars)',
      ok: descLen >= 120 && descLen <= 160,
      hint: `${descLen} / 160 characters`,
    },
    {
      label: 'Clean URL Slug set',
      ok: slug.length >= 4 && /^[a-z0-9-]+$/.test(slug),
      hint: slug ? `/journal/${slug}` : 'Generate or enter slug',
    },
    {
      label: 'Cover Image Alt Text present',
      ok: alt.length >= 8,
      hint: alt.length >= 8 ? 'Accessible & image-SEO ready' : 'Add descriptive alt text (min 8 chars)',
    },
    {
      label: '3+ Meta Keywords added',
      ok: metaKeywordsList.length >= 3,
      hint: `${metaKeywordsList.length} keyword${metaKeywordsList.length === 1 ? '' : 's'} configured`,
    },
  ];

  const score = checks.filter((c) => c.ok).length;
  return { checks, score, total: checks.length, titleLen, descLen };
}

function getQuickSeoScore(article: JournalArticle): number {
  const titleLen = (article.metaTitle || article.title || '').trim().length;
  const descLen = (article.metaDescription || article.excerpt || '').trim().length;
  let score = 0;
  if (article.focusKeyword?.trim()) score += 1;
  if (article.slug?.trim()) score += 1;
  if (titleLen >= 30 && titleLen <= 65) score += 1;
  if (descLen >= 110 && descLen <= 165) score += 1;
  if (article.imageAlt?.trim()) score += 1;
  if ((article.metaKeywords?.length ?? 0) >= 3) score += 1;
  return score;
}

function createEmptyDraft(nextNumber: string): JournalArticle {
  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  return {
    id: `article-${Date.now().toString(36)}`,
    number: nextNumber,
    slug: '',
    category: 'Hospital Design',
    readTime: '5–6 min read',
    date: today,
    author: 'Prasad Patil',
    authorRole: 'Founder & CEO',
    title: '',
    excerpt: '',
    tags: ['Hospital Design', 'NABH'],
    featured: false,
    status: 'published',
    coverId: 'blueprint',
    customImageUrl: '',
    imageAlt: '',
    metaTitle: '',
    metaDescription: '',
    focusKeyword: '',
    metaKeywords: ['hospital design', 'NABH compliance', 'healthcare architecture'],
    canonicalUrl: '',
    keyTakeaways: [''],
    sections: [{ heading: 'Overview', body: '' }],
  };
}

export function AdminPage({
  articles,
  onArticlesChange,
  heroSlides,
  onHeroSlidesChange,
  siteSettings,
  onSiteSettingsChange,
  projects,
  onProjectsChange,
  services,
  onServicesChange,
  leaders,
  onLeadersChange,
  onNavigate,
  onPreviewArticle,
  inquiryVersion,
}: AdminPageProps) {
  const [hasCreds, setHasCreds] = useState<boolean>(() => Boolean(getAdminCredentials()));
  const [authenticated, setAuthenticated] = useState<boolean>(() => isAdminSessionActive());

  // Auth form states
  const [authEmail, setAuthEmail] = useState('');
  const [authPasscode, setAuthPasscode] = useState('');
  const [authConfirm, setAuthConfirm] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [toast, setToast] = useState<string | null>(null);

  // Editor states
  const [editingDraft, setEditingDraft] = useState<JournalArticle | null>(null);
  const [tagsInput, setTagsInput] = useState('');
  const [metaKeywordsList, setMetaKeywordsList] = useState<string[]>([]);
  const [keywordChipInput, setKeywordChipInput] = useState('');
  const [takeawaysInput, setTakeawaysInput] = useState('');
  const [editorError, setEditorError] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Inquiries state (re-read whenever inquiryVersion increments)
  const [inquiries, setInquiries] = useState<ConsultationInquiry[]>(() => loadInquiries());
  const [syncedVersion, setSyncedVersion] = useState(inquiryVersion);
  if (inquiryVersion !== syncedVersion) {
    setSyncedVersion(inquiryVersion);
    setInquiries(loadInquiries());
  }

  // Passcode update & import state
  const [newPasscode, setNewPasscode] = useState('');
  const [confirmNewPasscode, setConfirmNewPasscode] = useState('');
  const [securityMsg, setSecurityMsg] = useState('');
  const [importError, setImportError] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleSetupAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (authEmail.trim().length < 3) {
      setAuthError('Enter a valid username (min 3 characters).');
      return;
    }
    if (authPasscode.length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (authPasscode !== authConfirm) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      await setupAdminCredentials(authEmail, authPasscode);
      setHasCreds(true);
      setAdminSession(true);
      setAuthenticated(true);
      setAuthPasscode('');
      setAuthConfirm('');
      showToast('Admin studio initialized and unlocked.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const result = await verifyAdminLogin(authEmail, authPasscode);
      if (!result.ok) {
        setAuthError(result.error || 'Authentication failed.');
        return;
      }
      setAdminSession(true);
      setAuthenticated(true);
      setAuthPasscode('');
      showToast('Signed in to ARCHORA Admin Studio.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setAdminSession(false);
    setAuthenticated(false);
    setEditingDraft(null);
  };

  const startNewArticle = () => {
    const nextNum = String(articles.length + 1).padStart(2, '0');
    const draft = createEmptyDraft(nextNum);
    setEditingDraft(draft);
    setTagsInput(draft.tags.join(', '));
    setMetaKeywordsList(draft.metaKeywords || []);
    setKeywordChipInput('');
    setTakeawaysInput('');
    setEditorError('');
    setActiveTab('journal');
  };

  const startEditArticle = (article: JournalArticle) => {
    const cloned = JSON.parse(JSON.stringify(article)) as JournalArticle;
    if (!cloned.slug) cloned.slug = slugifyText(cloned.title);
    if (!cloned.author) {
      cloned.author = 'ARCHORA Editorial Desk';
      cloned.authorRole = 'Healthcare Architecture Advisory';
    }
    setEditingDraft(cloned);
    setTagsInput(cloned.tags.join(', '));
    setMetaKeywordsList(cloned.metaKeywords?.length ? [...cloned.metaKeywords] : []);
    setKeywordChipInput('');
    setTakeawaysInput(cloned.keyTakeaways.join('\n'));
    setEditorError('');
    setActiveTab('journal');
  };

  const handleDuplicateArticle = (article: JournalArticle) => {
    const nextNum = String(articles.length + 1).padStart(2, '0');
    const copy: JournalArticle = {
      ...(JSON.parse(JSON.stringify(article)) as JournalArticle),
      id: `article-${Date.now().toString(36)}`,
      number: nextNum,
      title: `${article.title} (Copy)`,
      slug: `${article.slug || slugifyText(article.title)}-copy`,
      featured: false,
      status: 'draft',
    };
    onArticlesChange([copy, ...articles]);
    showToast('Article duplicated as a Draft.');
  };

  const addMetaKeywordsFromText = (raw: string) => {
    const incoming = raw
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    setMetaKeywordsList((prev) => {
      const seen = new Set(prev.map((x) => x.toLowerCase()));
      const merged = [...prev];
      incoming.forEach((kw) => {
        if (!seen.has(kw.toLowerCase())) {
          seen.add(kw.toLowerCase());
          merged.push(kw);
        }
      });
      return merged;
    });
    setKeywordChipInput('');
  };

  const handleKeywordKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addMetaKeywordsFromText(keywordChipInput);
    }
  };

  const handleMoveSection = (idx: number, direction: -1 | 1) => {
    setEditingDraft((p) => {
      if (!p) return null;
      const target = idx + direction;
      if (target < 0 || target >= p.sections.length) return p;
      const copy = [...p.sections];
      const temp = copy[idx];
      copy[idx] = copy[target];
      copy[target] = temp;
      return { ...p, sections: copy };
    });
  };

  const handleAutoReadTime = () => {
    if (!editingDraft) return;
    const words = countWords(editingDraft, takeawaysInput);
    const mins = Math.max(1, Math.round(words / 200));
    const range = mins <= 1 ? '1–2 min read' : `${mins}–${mins + 1} min read`;
    setEditingDraft((p) => (p ? { ...p, readTime: range } : null));
    showToast(`Read time updated from ${words} words.`);
  };

  const handleCoverUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingDraft) return;
    if (!file.type.startsWith('image/')) {
      setEditorError('Please select a valid JPG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setEditorError('Please keep uploaded images under 1.5 MB (or paste an image URL).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingDraft((prev) =>
          prev ? { ...prev, customImageUrl: reader.result as string } : null
        );
        setEditorError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveArticle = (e: FormEvent) => {
    e.preventDefault();
    if (!editingDraft) return;
    if (editingDraft.title.trim().length < 5) {
      setEditorError('Please enter a descriptive article title (min 5 characters).');
      return;
    }
    if (editingDraft.excerpt.trim().length < 15) {
      setEditorError('Please enter a concise article excerpt (min 15 characters).');
      return;
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const parsedTakeaways = takeawaysInput
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);
    const cleanSections: JournalArticleSection[] = editingDraft.sections
      .map((s) => {
        const cleanParagraphs = (s.paragraphs || []).map((p) => p.trim()).filter(Boolean);
        const cleanBullets = (s.bullets || []).map((b) => b.trim()).filter(Boolean);
        const cleanCallout = s.callout?.trim() || undefined;
        let cleanTable = s.table
          ? {
              caption: s.table.caption?.trim() || undefined,
              headers: s.table.headers.map((h) => h.trim()),
              rows: s.table.rows
                .map((row) => row.map((cell) => cell.trim()))
                .filter((row) => row.some(Boolean)),
            }
          : undefined;
        if (cleanTable && !cleanTable.headers.some(Boolean) && cleanTable.rows.length === 0) {
          cleanTable = undefined;
        }
        return {
          heading: s.heading.trim(),
          body: s.body.trim(),
          ...(cleanParagraphs.length ? { paragraphs: cleanParagraphs } : {}),
          ...(cleanBullets.length ? { bullets: cleanBullets } : {}),
          ...(cleanTable ? { table: cleanTable } : {}),
          ...(cleanCallout ? { callout: cleanCallout } : {}),
        };
      })
      .filter(
        (s) =>
          s.heading ||
          s.body ||
          (s.paragraphs && s.paragraphs.length > 0) ||
          (s.bullets && s.bullets.length > 0) ||
          Boolean(s.table) ||
          Boolean(s.callout)
      );

    const pendingKeywords = keywordChipInput.trim()
      ? [
          ...metaKeywordsList,
          ...keywordChipInput
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean),
        ]
      : metaKeywordsList;

    const dedupedKeywords = Array.from(new Set(pendingKeywords.map((k) => k.trim()).filter(Boolean)));
    const cleanSlug = slugifyText(editingDraft.slug || editingDraft.title);

    const finalized: JournalArticle = {
      ...editingDraft,
      title: editingDraft.title.trim(),
      slug: cleanSlug,
      excerpt: editingDraft.excerpt.trim(),
      author: editingDraft.author?.trim() || 'ARCHORA Editorial Desk',
      authorRole: editingDraft.authorRole?.trim() || 'Healthcare Architecture Advisory',
      tags: parsedTags.length ? parsedTags : [editingDraft.category],
      imageAlt: editingDraft.imageAlt?.trim() || editingDraft.title.trim(),
      metaTitle: editingDraft.metaTitle?.trim() || editingDraft.title.trim(),
      metaDescription: editingDraft.metaDescription?.trim() || editingDraft.excerpt.trim(),
      focusKeyword: editingDraft.focusKeyword?.trim() || '',
      metaKeywords: dedupedKeywords.length ? dedupedKeywords : parsedTags,
      canonicalUrl: editingDraft.canonicalUrl?.trim() || '',
      keyTakeaways: parsedTakeaways.length
        ? parsedTakeaways
        : ['Plan compliance, MEP, and clinical zoning from Day 1.'],
      sections: cleanSections.length
        ? cleanSections
        : [{ heading: 'Overview', body: editingDraft.excerpt.trim() }],
      customImageUrl: editingDraft.customImageUrl?.trim() || undefined,
    };

    const exists = articles.some((a) => a.id === finalized.id);
    let nextList = exists
      ? articles.map((a) => (a.id === finalized.id ? finalized : a))
      : [finalized, ...articles];

    if (finalized.featured) {
      nextList = nextList.map((a) =>
        a.id === finalized.id ? a : { ...a, featured: false }
      );
    }

    onArticlesChange(nextList);
    setEditingDraft(null);
    setKeywordChipInput('');
    showToast(exists ? 'Article & SEO metadata updated.' : 'New journal article saved.');
  };

  const handleDeleteArticle = (id: string) => {
    const nextList = articles.filter((a) => a.id !== id);
    onArticlesChange(nextList);
    setDeleteConfirmId(null);
    showToast('Article deleted.');
  };

  const handleToggleFeatured = (id: string) => {
    const nextList = articles.map((a) => ({ ...a, featured: a.id === id }));
    onArticlesChange(nextList);
    showToast('Featured journal article updated.');
  };

  const handleToggleStatus = (id: string) => {
    const nextList: JournalArticle[] = articles.map((a) =>
      a.id === id ? { ...a, status: a.status === 'draft' ? 'published' : 'draft' } : a
    );
    onArticlesChange(nextList);
    showToast('Article visibility updated.');
  };

  const handleUpdateInquiryStatus = (id: string, status: InquiryStatus) => {
    const next = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    setInquiries(next);
    saveInquiries(next);
    showToast(`Inquiry marked as ${status}.`);
  };

  const handleDeleteInquiry = (id: string) => {
    const next = inquiries.filter((inq) => inq.id !== id);
    setInquiries(next);
    saveInquiries(next);
    showToast('Inquiry removed.');
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        articles,
        inquiries,
        heroSlides,
        siteSettings,
        projects,
        services,
        leaders,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `archora-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Full website backup JSON downloaded.');
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incomingArticles: unknown = Array.isArray(parsed) ? parsed : parsed?.articles;
        if (!Array.isArray(incomingArticles) || incomingArticles.length === 0) {
          setImportError('Invalid JSON file. Expected an array of articles or an ARCHORA backup JSON.');
          return;
        }
        const valid = incomingArticles.filter(
          (item): item is JournalArticle =>
            Boolean(item && typeof item === 'object' && 'id' in item && 'title' in item && 'excerpt' in item)
        );
        if (valid.length === 0) {
          setImportError('No valid article records found inside this file.');
          return;
        }
        onArticlesChange(valid);
        if (Array.isArray(parsed?.inquiries)) {
          setInquiries(parsed.inquiries);
          saveInquiries(parsed.inquiries);
        }
        if (Array.isArray(parsed?.heroSlides) && parsed.heroSlides.length > 0) {
          onHeroSlidesChange(parsed.heroSlides);
        }
        if (parsed?.siteSettings && typeof parsed.siteSettings === 'object') {
          onSiteSettingsChange({ ...siteSettings, ...parsed.siteSettings });
        }
        if (Array.isArray(parsed?.projects) && parsed.projects.length > 0) {
          onProjectsChange(parsed.projects);
        }
        if (Array.isArray(parsed?.services) && parsed.services.length > 0) {
          onServicesChange(parsed.services);
        }
        if (Array.isArray(parsed?.leaders) && parsed.leaders.length > 0) {
          onLeadersChange(parsed.leaders);
        }
        showToast(`Imported backup with ${valid.length} article(s).`);
      } catch {
        setImportError('Could not parse JSON. Ensure the file is valid JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExportInquiriesCsv = () => {
    const headers = ['ID', 'Date', 'Name', 'Phone', 'Email', 'City', 'Facility', 'Scale', 'Stage', 'Status'];
    const rows = inquiries.map((i) =>
      [i.id, i.createdAt, i.fullName, i.phone, i.email, i.city, i.facilityType, i.bedScale, i.projectStage, i.status]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `archora-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Inquiries CSV downloaded.');
  };

  const handleChangePasscode = async (e: FormEvent) => {
    e.preventDefault();
    setSecurityMsg('');
    if (newPasscode.length < 6) {
      setSecurityMsg('Passcode must be at least 6 characters.');
      return;
    }
    if (newPasscode !== confirmNewPasscode) {
      setSecurityMsg('New passcodes do not match.');
      return;
    }
    const creds = getAdminCredentials();
    await setupAdminCredentials(creds?.email || authEmail, newPasscode);
    setNewPasscode('');
    setConfirmNewPasscode('');
    showToast('Admin passcode updated securely.');
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchesQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.slug || '').toLowerCase().includes(q) ||
        (a.author || '').toLowerCase().includes(q) ||
        (a.focusKeyword || '').toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        (a.metaKeywords || []).some((k) => k.toLowerCase().includes(q));
      return matchesStatus && matchesQ;
    });
  }, [articles, searchQuery, statusFilter]);

  const draftWordCount = editingDraft ? countWords(editingDraft, takeawaysInput) : 0;
  const draftSeoAudit = editingDraft
    ? computeSeoAudit(
        editingDraft,
        metaKeywordsList,
        [
          editingDraft.excerpt,
          takeawaysInput,
          ...editingDraft.sections.map((s) => getSectionPlainText(s)),
        ].join(' ')
      )
    : null;

  const publishedCount = articles.filter((a) => a.status !== 'draft').length;
  const draftCount = articles.filter((a) => a.status === 'draft').length;
  const seoReadyCount = articles.filter((a) => getQuickSeoScore(a) >= 5).length;
  const newInquiryCount = inquiries.filter((i) => i.status === 'New').length;

  // ---------- AUTH SCREEN ----------
  if (!authenticated) {
    return (
      <section className="min-h-[100svh] pt-[84px] sm:pt-[104px] pb-14 px-4 flex items-center justify-center band-mist blueprint-grid relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hidden" />
        <div
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[340px] blur-[160px] opacity-0"
          style={{ display: 'none' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-[460px] arch-card rounded-3xl p-7 sm:p-9 border border-[#C6D8EC]"
        >
          <div className="flex items-center justify-between gap-3">
            <ArchoraLogo tone="dark" compact />
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-mono text-[#0369A1]">
              <Lock className="w-3.5 h-3.5" />
              Admin Studio
            </span>
          </div>

          <h1 className="mt-6 text-[1.5rem] sm:text-[1.6rem] font-bold tracking-[-0.02em] text-[#081C38]">
            {hasCreds ? 'Sign In to ARCHORA CMS' : 'Initialize Studio Admin Access'}
          </h1>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
            {hasCreds
              ? 'Manage Journal publications, SEO keywords, cover images, and consultation inquiries.'
              : 'Create your private admin username and password to protect this studio panel. Stored salted & SHA-256 hashed in this browser.'}
          </p>

          <form
            onSubmit={hasCreds ? handleLogin : handleSetupAdmin}
            className="mt-6 space-y-4"
            noValidate
          >
            <div>
              <label htmlFor="admin-username" className="block text-[12.5px] font-semibold text-[#334155] mb-1.5">
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="Enter username"
                required
                className="w-full rounded-sm bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#081C38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-[12.5px] font-semibold text-[#334155] mb-1.5">
                {hasCreds ? 'Password' : 'Create Password (min 6 chars)'}
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                value={authPasscode}
                onChange={(e) => setAuthPasscode(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-sm bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#081C38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]"
              />
            </div>

            {!hasCreds && (
              <div>
                <label htmlFor="admin-pass-confirm" className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                  Confirm Passcode
                </label>
                <input
                  id="admin-pass-confirm"
                  type="password"
                  value={authConfirm}
                  onChange={(e) => setAuthConfirm(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                />
              </div>
            )}

            {authError && (
              <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-[12.5px] text-rose-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="btn-primary w-full rounded-full py-3.5 text-[14px] font-semibold cursor-pointer disabled:opacity-60"
            >
              {authBusy
                ? 'Verifying...'
                : hasCreds
                  ? 'Unlock Admin Studio'
                  : 'Create Admin & Unlock'}
            </button>
          </form>

          <p className="mt-5 text-[12px] text-[#64748B] text-center">
            Local browser storage mode · Connect a cloud database anytime for multi-device sync.
          </p>
        </motion.div>
      </section>
    );
  }

  // ---------- AUTHENTICATED DASHBOARD ----------
  return (
    <section className="min-h-[100svh] pt-[78px] sm:pt-[96px] lg:pt-[108px] pb-14 sm:pb-20 band-mist blueprint-grid relative">
      <div className="pointer-events-none absolute inset-0 hidden" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DCE4EF]">
          <div>
            <div className="inline-flex items-center gap-2 text-[11.5px] font-mono text-[#0369A1] uppercase tracking-[0.14em]">
              <ShieldCheck className="w-4 h-4" />
              <span>ARCHORA CMS · SEO &amp; Editorial Studio</span>
            </div>
            <h1 className="mt-1.5 text-[1.75rem] sm:text-[2.2rem] font-bold tracking-[-0.025em] text-[#0B2545]">
              Admin Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={startNewArticle}
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Article</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="arch-card arch-card-hover inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-[#1E293B] cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#0369A1]" />
              <span>View Live Journal</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-4 py-2.5 text-[13px] font-medium text-[#334155] hover:border-rose-400/50 hover:text-rose-700 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Toast notification */}
        {toast && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#0F4C9C]/40 bg-[#EDF3FA] px-4 py-2.5 text-[13px] font-medium text-[#0B2545]">
            <Check className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* Nav Tabs */}
        <div className="mt-5 sm:mt-6 flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0">
          {(
            [
              ['overview', 'Overview', LayoutDashboard],
              ['hero', `Hero & Site (${heroSlides.length})`, ImageIcon],
              ['journal', `Journal (${articles.length})`, FileText],
              ['projects', `Projects (${projects.length})`, Building2],
              ['services', `Services (${services.length})`, Layers],
              ['leaders', `Team (${leaders.length})`, Users],
              ['inquiries', `Inquiries (${inquiries.length})`, Inbox],
              ['security', 'Security & Backup', KeyRound],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                if (id !== 'journal') setEditingDraft(null);
              }}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-[#0B2545] border-[#0B2545] text-white'
                  : 'bg-white border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C]/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* -------- OVERVIEW TAB -------- */}
        {activeTab === 'overview' && (
          <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
              {[
                { label: 'Hero Slides', value: `${heroSlides.filter((s) => s.enabled).length}/${heroSlides.length}`, sub: `Rotates every ${siteSettings.slideIntervalSec}s` },
                { label: 'Published Articles', value: publishedCount, sub: `${seoReadyCount}/${articles.length} SEO ready` },
                { label: 'Projects & Team', value: `${projects.length} / ${leaders.length}`, sub: `${services.length} services configured` },
                { label: 'Total Inquiries', value: inquiries.length, sub: `${newInquiryCount} awaiting review` },
              ].map((stat) => (
                <div key={stat.label} className="arch-card rounded-2xl p-4 sm:p-6 h-full flex flex-col justify-between">
                  <div className="text-[1.7rem] sm:text-[2.1rem] font-bold text-[#0B2545] tabular-nums leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-3">
                    <div className="text-[14.5px] font-semibold text-[#0B2545]">{stat.label}</div>
                    <div className="mt-1 text-[12.5px] text-[#64748B]">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 arch-card rounded-2xl p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <h2 className="text-[17px] font-semibold text-[#0B2545]">Recent Journal Articles</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('journal')}
                    className="text-[13px] font-medium text-[#0F4C9C] cursor-pointer"
                  >
                    Manage All →
                  </button>
                </div>
                <div className="mt-4 divide-y divide-[#DCE4EF] flex-1">
                  {articles.slice(0, 5).map((art) => {
                    const score = getQuickSeoScore(art);
                    return (
                      <div key={art.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[14px] font-medium text-[#0B2545] truncate">{art.title}</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] text-[#64748B]">
                            <span>{art.category}</span>
                            <span>·</span>
                            <span>{art.author || 'ARCHORA Desk'}</span>
                            <span>·</span>
                            <span className={score >= 5 ? 'text-emerald-700' : 'text-amber-700'}>
                              SEO {score}/6
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => startEditArticle(art)}
                          className="text-[12.5px] text-[#0369A1] hover:underline shrink-0 cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 arch-card rounded-2xl p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <h2 className="text-[17px] font-semibold text-[#0B2545]">Latest Inquiries</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className="text-[13px] font-medium text-[#0F4C9C] cursor-pointer"
                  >
                    Open Inbox →
                  </button>
                </div>
                {inquiries.length === 0 ? (
                  <p className="mt-4 text-[13.5px] text-[#64748B] leading-relaxed">
                    No consultation inquiries submitted in this browser yet. Submit the form on the
                    Contact page to test the live inbox.
                  </p>
                ) : (
                  <div className="mt-4 divide-y divide-[#DCE4EF]">
                    {inquiries.slice(0, 4).map((inq) => (
                      <div key={inq.id} className="py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[14px] font-medium text-[#0B2545]">{inq.fullName}</span>
                          <span className="text-[11.5px] font-mono text-[#0F4C9C]">{inq.status}</span>
                        </div>
                        <div className="text-[12px] text-[#64748B]">
                          {inq.facilityType} · {inq.city}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* -------- JOURNAL TAB (COMPLETE CMS + SEO EDITOR) -------- */}
        {activeTab === 'journal' && (
          <div className="mt-8">
            {editingDraft ? (
              <form
                onSubmit={handleSaveArticle}
                className="space-y-6"
              >
                {/* Editor Header Bar */}
                <div className="arch-card rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#C6D8EC]">
                  <div>
                    <h2 className="text-[1.25rem] sm:text-[1.4rem] font-bold text-[#0B2545]">
                      {articles.some((a) => a.id === editingDraft.id)
                        ? 'Edit Journal Article & SEO'
                        : 'Create New Journal Article'}
                    </h2>
                    <p className="text-[12.5px] text-[#64748B] mt-0.5 tabular-nums">
                      {draftWordCount} words · Issue #{editingDraft.number} ·{' '}
                      <span className={draftSeoAudit && draftSeoAudit.score >= 5 ? 'text-emerald-700' : 'text-[#0F4C9C]'}>
                        SEO Audit {draftSeoAudit?.score ?? 0}/{draftSeoAudit?.total ?? 7}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onPreviewArticle({ ...editingDraft, metaKeywords: metaKeywordsList })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-4 py-2 text-[13px] text-[#1E293B] hover:border-[#0F4C9C] cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#0369A1]" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingDraft(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE4EF] px-4 py-2 text-[13px] text-[#64748B] hover:text-[#0B2545] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                    <button
                      type="submit"
                      className="btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-semibold cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save Article</span>
                    </button>
                  </div>
                </div>

                {editorError && (
                  <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-[13px] text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{editorError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* LEFT COLUMN: Content + SEO & Keywords Suite */}
                  <div className="lg:col-span-8 space-y-6">
                    {/* Core Content Card */}
                    <div className="arch-card rounded-3xl p-6 sm:p-7 space-y-5">
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                        Editorial Content
                      </h3>

                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Article Title *
                        </label>
                        <input
                          type="text"
                          value={editingDraft.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditingDraft((p) => {
                              if (!p) return null;
                              const shouldAutoSlug = !p.slug || p.slug === slugifyText(p.title);
                              return {
                                ...p,
                                title: val,
                                slug: shouldAutoSlug ? slugifyText(val) : p.slug,
                              };
                            });
                          }}
                          placeholder="e.g. Planning a 100-Bed NABH Hospital on an Urban Plot"
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[15px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      {/* URL Slug */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label className="text-[12.5px] font-medium text-[#334155] inline-flex items-center gap-1.5">
                            <Link2 className="w-3.5 h-3.5 text-[#0369A1]" />
                            URL Slug
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingDraft((p) =>
                                p ? { ...p, slug: slugifyText(p.title) } : null
                              )
                            }
                            className="text-[11.5px] font-medium text-[#0F4C9C] hover:underline cursor-pointer"
                          >
                            Auto-generate from Title
                          </button>
                        </div>
                        <div className="flex items-center rounded-xl bg-white border border-[#CBD5E1] overflow-hidden focus-within:border-[#E5C17B]">
                          <span className="hidden sm:inline-block px-3.5 py-2.5 text-[12px] font-mono text-[#64748B] border-r border-[#DCE4EF] whitespace-nowrap">
                            archora.in/journal/
                          </span>
                          <input
                            type="text"
                            value={editingDraft.slug || ''}
                            onChange={(e) =>
                              setEditingDraft((p) =>
                                p ? { ...p, slug: slugifyText(e.target.value) } : null
                              )
                            }
                            placeholder="planning-100-bed-nabh-hospital"
                            className="flex-1 bg-transparent px-3.5 py-2.5 text-[13px] font-mono text-[#0369A1] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Category / Date / Read Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex flex-col">
                          <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                            Category
                          </label>
                          <select
                            value={editingDraft.category}
                            onChange={(e) =>
                              setEditingDraft((p) => (p ? { ...p, category: e.target.value } : null))
                            }
                            className="w-full h-[46px] rounded-xl bg-white border border-[#CBD5E1] px-3.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                          >
                            {ARTICLE_CATEGORIES.map((c) => (
                              <option key={c} value={c} className="bg-white">{c}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col">
                          <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                            Publish Date
                          </label>
                          <input
                            type="text"
                            value={editingDraft.date}
                            onChange={(e) =>
                              setEditingDraft((p) => (p ? { ...p, date: e.target.value } : null))
                            }
                            className="w-full h-[46px] rounded-xl bg-white border border-[#CBD5E1] px-3.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                          />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[12.5px] font-medium text-[#334155]">
                              Read Time
                            </label>
                            <button
                              type="button"
                              onClick={handleAutoReadTime}
                              className="text-[11px] text-[#0369A1] hover:underline cursor-pointer"
                            >
                              Auto-calc
                            </button>
                          </div>
                          <input
                            type="text"
                            value={editingDraft.readTime}
                            onChange={(e) =>
                              setEditingDraft((p) => (p ? { ...p, readTime: e.target.value } : null))
                            }
                            className="w-full h-[46px] rounded-xl bg-white border border-[#CBD5E1] px-3.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                          />
                        </div>
                      </div>

                      {/* Excerpt */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Excerpt / Summary *
                        </label>
                        <textarea
                          rows={3}
                          value={editingDraft.excerpt}
                          onChange={(e) =>
                            setEditingDraft((p) => (p ? { ...p, excerpt: e.target.value } : null))
                          }
                          placeholder="Short compelling summary shown on Journal cards and fallback SEO previews..."
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-none"
                        />
                      </div>

                      {/* Display Tags */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Display Tags (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={tagsInput}
                          onChange={(e) => setTagsInput(e.target.value)}
                          placeholder="NABH, Master Planning, Modular OT"
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-2.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      {/* Key Takeaways */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Key Takeaways (one bullet per line)
                        </label>
                        <textarea
                          rows={3}
                          value={takeawaysInput}
                          onChange={(e) => setTakeawaysInput(e.target.value)}
                          placeholder="Separate clean and dirty vertical cores before RCC work."
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-none"
                        />
                      </div>

                      {/* Dynamic Rich Content Sections (Paragraphs, Bullets, Tables, Callouts) */}
                      <div className="space-y-4 pt-3 border-t border-[#DCE4EF]">
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div>
                            <span className="text-[13.5px] font-semibold text-[#0B2545]">
                              Article Body Sections ({editingDraft.sections.length})
                            </span>
                            <p className="text-[11.5px] text-[#64748B] mt-0.5">
                              Add multiple paragraphs, bullet points, comparison tables, and callout boxes inside any section.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingDraft((p) =>
                                p
                                  ? { ...p, sections: [...p.sections, { heading: '', body: '' }] }
                                  : null
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D8EC] bg-[#EDF3FA] px-3 py-1.5 text-[12px] font-semibold text-[#0369A1] hover:border-[#0F4C9C] hover:text-[#0B2545] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Section</span>
                          </button>
                        </div>

                        {editingDraft.sections.map((section, idx) => {
                          const extraParagraphs = section.paragraphs || [];
                          const hasBullets = section.bullets !== undefined;
                          const hasTable = Boolean(section.table);
                          const hasCallout = section.callout !== undefined;

                          const updateSection = (
                            updater: (prev: JournalArticleSection) => JournalArticleSection
                          ) => {
                            setEditingDraft((p) => {
                              if (!p) return null;
                              const copy = [...p.sections];
                              copy[idx] = updater(copy[idx]);
                              return { ...p, sections: copy };
                            });
                          };

                          return (
                            <div
                              key={idx}
                              className="rounded-2xl border border-[#DCE4EF] bg-white/85 p-4 sm:p-5 space-y-3.5"
                            >
                              {/* Section Heading Row */}
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] font-mono font-semibold text-[#0F4C9C] w-6 shrink-0">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <input
                                  type="text"
                                  value={section.heading}
                                  onChange={(e) =>
                                    updateSection((s) => ({ ...s, heading: e.target.value }))
                                  }
                                  placeholder={`Section ${idx + 1} Heading`}
                                  className="flex-1 min-w-0 rounded-lg bg-white border border-[#CBD5E1] px-3 py-2 text-[13.5px] font-medium text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleMoveSection(idx, -1)}
                                  disabled={idx === 0}
                                  title="Move section up"
                                  className="p-1.5 rounded-lg border border-[#DCE4EF] text-[#64748B] hover:text-[#0B2545] disabled:opacity-30 cursor-pointer shrink-0"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleMoveSection(idx, 1)}
                                  disabled={idx === editingDraft.sections.length - 1}
                                  title="Move section down"
                                  className="p-1.5 rounded-lg border border-[#DCE4EF] text-[#64748B] hover:text-[#0B2545] disabled:opacity-30 cursor-pointer shrink-0"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                {editingDraft.sections.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingDraft((p) =>
                                        p
                                          ? {
                                              ...p,
                                              sections: p.sections.filter((_, i) => i !== idx),
                                            }
                                          : null
                                      )
                                    }
                                    className="text-[#64748B] hover:text-rose-700 p-1.5 cursor-pointer shrink-0"
                                    aria-label="Remove section"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>

                              {/* Paragraph 1 (primary body) */}
                              <div className="space-y-1.5">
                                <label className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#64748B] flex items-center gap-1.5">
                                  <AlignLeft className="w-3 h-3 text-[#0369A1]" />
                                  <span>Paragraph 1</span>
                                </label>
                                <textarea
                                  rows={3}
                                  value={section.body}
                                  onChange={(e) =>
                                    updateSection((s) => ({ ...s, body: e.target.value }))
                                  }
                                  placeholder="Write paragraph text... (leave a blank line to auto-split into separate paragraphs)"
                                  className="w-full rounded-lg bg-white border border-[#CBD5E1] px-3 py-2.5 text-[13.5px] leading-[1.6] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-y"
                                />
                              </div>

                              {/* Additional Paragraphs */}
                              {extraParagraphs.map((para, pIdx) => (
                                <div key={pIdx} className="space-y-1.5">
                                  <div className="flex items-center justify-between">
                                    <label className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#64748B] flex items-center gap-1.5">
                                      <AlignLeft className="w-3 h-3 text-[#0F4C9C]" />
                                      <span>Paragraph {pIdx + 2}</span>
                                    </label>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSection((s) => ({
                                          ...s,
                                          paragraphs: (s.paragraphs || []).filter((_, i) => i !== pIdx),
                                        }))
                                      }
                                      className="text-[11px] text-[#64748B] hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                      <span>Remove</span>
                                    </button>
                                  </div>
                                  <textarea
                                    rows={3}
                                    value={para}
                                    onChange={(e) =>
                                      updateSection((s) => {
                                        const nextParas = [...(s.paragraphs || [])];
                                        nextParas[pIdx] = e.target.value;
                                        return { ...s, paragraphs: nextParas };
                                      })
                                    }
                                    placeholder={`Write paragraph ${pIdx + 2}...`}
                                    className="w-full rounded-lg bg-white border border-[#CBD5E1] px-3 py-2.5 text-[13.5px] leading-[1.6] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-y"
                                  />
                                </div>
                              ))}

                              {/* Optional Bullet Points Block */}
                              {hasBullets && (
                                <div className="rounded-xl border border-[#C6D8EC] bg-[#F4F7FB] p-3.5 space-y-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0F4C9C] inline-flex items-center gap-1.5">
                                      <ListIcon className="w-3.5 h-3.5" />
                                      <span>Bullet Points (one per line)</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSection((s) => ({ ...s, bullets: undefined }))
                                      }
                                      className="text-[11px] text-[#64748B] hover:text-rose-700 cursor-pointer"
                                    >
                                      Remove List
                                    </button>
                                  </div>
                                  <textarea
                                    rows={3}
                                    value={(section.bullets || []).join('\n')}
                                    onChange={(e) =>
                                      updateSection((s) => ({
                                        ...s,
                                        bullets: e.target.value.split('\n'),
                                      }))
                                    }
                                    placeholder={'Zero-cross contamination clean & dirty corridors\nDedicated trauma lift from ER to OT complex\nHEPA laminar airflow with +5 Pa differential'}
                                    className="w-full rounded-lg bg-white border border-[#CBD5E1] px-3 py-2 text-[13px] leading-[1.6] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-y"
                                  />
                                </div>
                              )}

                              {/* Optional Interactive Table Builder */}
                              {hasTable && section.table && (
                                <div className="rounded-xl border border-[#C6D8EC] bg-[#F4F7FB] p-3.5 space-y-3">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0369A1] inline-flex items-center gap-1.5">
                                      <Table2 className="w-3.5 h-3.5" />
                                      <span>
                                        Data Table ({section.table.rows.length} rows ×{' '}
                                        {section.table.headers.length} cols)
                                      </span>
                                    </span>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateSection((s) => {
                                            if (!s.table) return s;
                                            return {
                                              ...s,
                                              table: {
                                                ...s.table,
                                                headers: [
                                                  ...s.table.headers,
                                                  `Column ${s.table.headers.length + 1}`,
                                                ],
                                                rows: s.table.rows.map((r) => [...r, '']),
                                              },
                                            };
                                          })
                                        }
                                        className="rounded-md border border-[#C6D8EC] bg-[#EDF3FA] px-2 py-1 text-[11px] font-medium text-[#0F4C9C] hover:bg-[#DCE8F5] cursor-pointer"
                                      >
                                        + Column
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateSection((s) => {
                                            if (!s.table) return s;
                                            return {
                                              ...s,
                                              table: {
                                                ...s.table,
                                                rows: [
                                                  ...s.table.rows,
                                                  s.table.headers.map(() => ''),
                                                ],
                                              },
                                            };
                                          })
                                        }
                                        className="rounded-md border border-[#C6D8EC] bg-[#EDF3FA] px-2 py-1 text-[11px] font-medium text-[#0B2545] hover:bg-[#DCE8F5] cursor-pointer"
                                      >
                                        + Row
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateSection((s) => ({ ...s, table: undefined }))
                                        }
                                        className="text-[11px] text-[#64748B] hover:text-rose-700 px-1.5 cursor-pointer"
                                      >
                                        Remove Table
                                      </button>
                                    </div>
                                  </div>

                                  <input
                                    type="text"
                                    value={section.table.caption || ''}
                                    onChange={(e) =>
                                      updateSection((s) =>
                                        s.table
                                          ? { ...s, table: { ...s.table, caption: e.target.value } }
                                          : s
                                      )
                                    }
                                    placeholder="Table caption / title (optional, e.g. Hospital Construction Cost Benchmarks)"
                                    className="w-full rounded-lg bg-white border border-[#DCE4EF] px-3 py-1.5 text-[12.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                                  />

                                  <div className="overflow-x-auto rounded-lg border border-[#DCE4EF]">
                                    <table className="w-full border-collapse min-w-[460px]">
                                      <thead>
                                        <tr className="bg-[#EDF3FA]">
                                          {section.table.headers.map((header, cIdx) => (
                                            <th
                                              key={cIdx}
                                              className="p-1.5 border-r border-[#DCE4EF] last:border-r-0"
                                            >
                                              <div className="flex items-center gap-1">
                                                <input
                                                  type="text"
                                                  value={header}
                                                  onChange={(e) =>
                                                    updateSection((s) => {
                                                      if (!s.table) return s;
                                                      const nextHeaders = [...s.table.headers];
                                                      nextHeaders[cIdx] = e.target.value;
                                                      return {
                                                        ...s,
                                                        table: { ...s.table, headers: nextHeaders },
                                                      };
                                                    })
                                                  }
                                                  placeholder={`Header ${cIdx + 1}`}
                                                  className="w-full min-w-[90px] rounded bg-white px-2 py-1 text-[12px] font-semibold text-[#0B2545] focus:outline-none focus:ring-1 focus:ring-[#0F4C9C]"
                                                />
                                                {section.table && section.table.headers.length > 2 && (
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      updateSection((s) => {
                                                        if (!s.table || s.table.headers.length <= 2)
                                                          return s;
                                                        return {
                                                          ...s,
                                                          table: {
                                                            ...s.table,
                                                            headers: s.table.headers.filter(
                                                              (_, i) => i !== cIdx
                                                            ),
                                                            rows: s.table.rows.map((r) =>
                                                              r.filter((_, i) => i !== cIdx)
                                                            ),
                                                          },
                                                        };
                                                      })
                                                    }
                                                    title="Remove column"
                                                    className="p-1 text-[#64748B] hover:text-rose-700 shrink-0 cursor-pointer"
                                                  >
                                                    <X className="w-3 h-3" />
                                                  </button>
                                                )}
                                              </div>
                                            </th>
                                          ))}
                                          <th className="w-9 p-1" />
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {section.table.rows.map((row, rIdx) => (
                                          <tr
                                            key={rIdx}
                                            className="border-t border-[#DCE4EF] bg-[#F8FAFC]"
                                          >
                                            {section.table?.headers.map((_, cIdx) => (
                                              <td
                                                key={cIdx}
                                                className="p-1.5 border-r border-[#DCE4EF] last:border-r-0"
                                              >
                                                <input
                                                  type="text"
                                                  value={row[cIdx] || ''}
                                                  onChange={(e) =>
                                                    updateSection((s) => {
                                                      if (!s.table) return s;
                                                      const nextRows = s.table.rows.map((r, ri) =>
                                                        ri === rIdx
                                                          ? s.table!.headers.map((__, ci) =>
                                                              ci === cIdx
                                                                ? e.target.value
                                                                : r[ci] || ''
                                                            )
                                                          : r
                                                      );
                                                      return {
                                                        ...s,
                                                        table: { ...s.table, rows: nextRows },
                                                      };
                                                    })
                                                  }
                                                  placeholder="..."
                                                  className="w-full min-w-[90px] rounded bg-white px-2 py-1 text-[12px] text-[#0B2545] focus:outline-none focus:ring-1 focus:ring-[#0F4C9C]"
                                                />
                                              </td>
                                            ))}
                                            <td className="p-1 text-center">
                                              {section.table && section.table.rows.length > 1 && (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    updateSection((s) =>
                                                      s.table
                                                        ? {
                                                            ...s,
                                                            table: {
                                                              ...s.table,
                                                              rows: s.table.rows.filter(
                                                                (_, i) => i !== rIdx
                                                              ),
                                                            },
                                                          }
                                                        : s
                                                    )
                                                  }
                                                  title="Remove row"
                                                  className="p-1 text-[#64748B] hover:text-rose-700 cursor-pointer"
                                                >
                                                  <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                              )}
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              )}

                              {/* Optional Callout / Highlight Box */}
                              {hasCallout && (
                                <div className="rounded-xl border border-[#C6D8EC] bg-[#EDF3FA] p-3.5 space-y-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0F4C9C] inline-flex items-center gap-1.5">
                                      <Quote className="w-3.5 h-3.5" />
                                      <span>Highlight Callout / Pro Tip</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSection((s) => ({ ...s, callout: undefined }))
                                      }
                                      className="text-[11px] text-[#64748B] hover:text-rose-700 cursor-pointer"
                                    >
                                      Remove Callout
                                    </button>
                                  </div>
                                  <textarea
                                    rows={2}
                                    value={section.callout || ''}
                                    onChange={(e) =>
                                      updateSection((s) => ({ ...s, callout: e.target.value }))
                                    }
                                    placeholder="Key takeaway, regulatory warning, or architectural tip..."
                                    className="w-full rounded-lg bg-white border border-[#C6D8EC] px-3 py-2 text-[13px] leading-[1.6] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-y"
                                  />
                                </div>
                              )}

                              {/* Section Content Block Toolbar */}
                              <div className="pt-2 border-t border-[#DCE4EF] flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSection((s) => ({
                                      ...s,
                                      paragraphs: [...(s.paragraphs || []), ''],
                                    }))
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#1E293B] hover:border-[#0F4C9C] hover:text-[#0369A1] cursor-pointer"
                                >
                                  <AlignLeft className="w-3.5 h-3.5 text-[#0369A1]" />
                                  <span>+ Add Paragraph</span>
                                </button>

                                {!hasBullets && (
                                  <button
                                    type="button"
                                    onClick={() => updateSection((s) => ({ ...s, bullets: [''] }))}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#1E293B] hover:border-[#0F4C9C] hover:text-[#0F4C9C] cursor-pointer"
                                  >
                                    <ListIcon className="w-3.5 h-3.5 text-[#0F4C9C]" />
                                    <span>+ Add Bullets</span>
                                  </button>
                                )}

                                {!hasTable && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection((s) => ({
                                        ...s,
                                        table: {
                                          caption: '',
                                          headers: ['Parameter', 'Specification', 'Standard'],
                                          rows: [
                                            ['', '', ''],
                                            ['', '', ''],
                                          ],
                                        },
                                      }))
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#1E293B] hover:border-[#0F4C9C] hover:text-[#0369A1] cursor-pointer"
                                  >
                                    <Table2 className="w-3.5 h-3.5 text-[#0369A1]" />
                                    <span>+ Add Table</span>
                                  </button>
                                )}

                                {!hasCallout && (
                                  <button
                                    type="button"
                                    onClick={() => updateSection((s) => ({ ...s, callout: '' }))}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#1E293B] hover:border-[#0F4C9C] hover:text-[#0F4C9C] cursor-pointer"
                                  >
                                    <Quote className="w-3.5 h-3.5 text-[#0F4C9C]" />
                                    <span>+ Add Callout</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* SEO & KEYWORDS SUITE */}
                    <div className="arch-card rounded-3xl p-6 sm:p-7 space-y-5 border border-[#C6D8EC]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#0F4C9C] inline-flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            <span>SEO, Keywords &amp; Search Preview</span>
                          </h3>
                          <p className="text-[12.5px] text-[#64748B] mt-1">
                            Optimize how this article ranks on Google and appears when shared globally.
                          </p>
                        </div>
                        {draftSeoAudit && (
                          <span className="font-mono text-[12.5px] font-semibold px-3 py-1 rounded-full border border-[#E5C17B]/35 bg-[#E5C17B]/10 text-[#0B2545]">
                            Score: {draftSeoAudit.score}/{draftSeoAudit.total}
                          </span>
                        )}
                      </div>

                      {/* Focus Keyword */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5 inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#0F4C9C]" />
                          Focus Keyword (Primary Search Term)
                        </label>
                        <input
                          type="text"
                          value={editingDraft.focusKeyword || ''}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p ? { ...p, focusKeyword: e.target.value } : null
                            )
                          }
                          placeholder="e.g. modular OT design NABH"
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-2.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      {/* Meta Keywords Chips */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Meta Keywords (Press Enter or comma to add)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={keywordChipInput}
                            onChange={(e) => setKeywordChipInput(e.target.value)}
                            onKeyDown={handleKeywordKeyDown}
                            placeholder="hospital architecture India, laminar airflow, NABH standards..."
                            className="flex-1 rounded-xl bg-white border border-[#CBD5E1] px-4 py-2.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                          />
                          <button
                            type="button"
                            onClick={() => addMetaKeywordsFromText(keywordChipInput)}
                            className="rounded-xl border border-[#C6D8EC] bg-[#EDF3FA] px-4 py-2.5 text-[13px] font-medium text-[#0369A1] hover:bg-[#DCE8F5] cursor-pointer shrink-0"
                          >
                            Add
                          </button>
                        </div>
                        {metaKeywordsList.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {metaKeywordsList.map((kw) => (
                              <span
                                key={kw}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-2.5 py-1 text-[12px] text-[#1E293B]"
                              >
                                <span>{kw}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMetaKeywordsList((prev) => prev.filter((item) => item !== kw))
                                  }
                                  className="text-[#64748B] hover:text-rose-700 cursor-pointer"
                                  aria-label={`Remove keyword ${kw}`}
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* SEO Meta Title */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label className="text-[12.5px] font-medium text-[#334155]">
                            SEO Meta Title (Optimal: 30–60 chars)
                          </label>
                          <span
                            className={`text-[11.5px] font-mono tabular-nums ${
                              (editingDraft.metaTitle || editingDraft.title).length >= 30 &&
                              (editingDraft.metaTitle || editingDraft.title).length <= 60
                                ? 'text-emerald-700'
                                : 'text-amber-700'
                            }`}
                          >
                            {(editingDraft.metaTitle || editingDraft.title).length} / 60
                          </span>
                        </div>
                        <input
                          type="text"
                          value={editingDraft.metaTitle || ''}
                          onChange={(e) =>
                            setEditingDraft((p) => (p ? { ...p, metaTitle: e.target.value } : null))
                          }
                          placeholder={editingDraft.title || 'Hospital Architecture Guide | ARCHORA'}
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-2.5 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      {/* SEO Meta Description */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label className="text-[12.5px] font-medium text-[#334155]">
                            SEO Meta Description (Optimal: 120–160 chars)
                          </label>
                          <span
                            className={`text-[11.5px] font-mono tabular-nums ${
                              (editingDraft.metaDescription || editingDraft.excerpt).length >= 120 &&
                              (editingDraft.metaDescription || editingDraft.excerpt).length <= 160
                                ? 'text-emerald-700'
                                : 'text-amber-700'
                            }`}
                          >
                            {(editingDraft.metaDescription || editingDraft.excerpt).length} / 160
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={editingDraft.metaDescription || ''}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p ? { ...p, metaDescription: e.target.value } : null
                            )
                          }
                          placeholder={
                            editingDraft.excerpt ||
                            'Write a compelling 120–160 character summary for Google Search results...'
                          }
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C] resize-none"
                        />
                      </div>

                      {/* Canonical URL */}
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#334155] mb-1.5">
                          Canonical URL (optional override)
                        </label>
                        <input
                          type="url"
                          value={editingDraft.canonicalUrl || ''}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p ? { ...p, canonicalUrl: e.target.value } : null
                            )
                          }
                          placeholder={`https://www.archora.in/journal/${editingDraft.slug || 'article-slug'}`}
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-2.5 text-[13px] font-mono text-[#1E293B] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      {/* Live Google Search Snippet Preview */}
                      <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                        <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#475569] mb-3">
                          Live Google Search Preview
                        </div>
                        <div className="space-y-1.5 bg-white border border-[#E2E8F0] rounded-lg p-4">
                          <div className="flex items-center gap-2.5 text-[12px] text-[#334155]">
                            <span className="w-6 h-6 rounded-full bg-[#081C38] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                              A
                            </span>
                            <div className="leading-tight min-w-0">
                              <div className="font-semibold text-[#0F172A]">ARCHORA</div>
                              <div className="text-[11.5px] text-[#475569] truncate">
                                https://www.archora.in › journal ›{' '}
                                {editingDraft.slug || slugifyText(editingDraft.title) || 'article'}
                              </div>
                            </div>
                          </div>
                          <div className="pt-1 text-[17.5px] font-medium text-[#1A0DAB] leading-snug line-clamp-1">
                            {editingDraft.metaTitle?.trim() ||
                              editingDraft.title?.trim() ||
                              'Your SEO Meta Title Appears Here | ARCHORA'}
                          </div>
                          <p className="text-[13px] leading-[1.52] text-[#334155] line-clamp-2">
                            {editingDraft.metaDescription?.trim() ||
                              editingDraft.excerpt?.trim() ||
                              'Your meta description preview helps international healthcare founders click through from search results.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Cover, Author, Publish & SEO Checklist */}
                  <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-[106px]">
                    {/* Cover Image & Alt Text */}
                    <div className="arch-card rounded-3xl p-5 sm:p-6 space-y-4">
                      <span className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
                        Cover Image
                      </span>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#CBD5E1]">
                        <JournalCover
                          coverId={editingDraft.coverId}
                          customImageUrl={editingDraft.customImageUrl}
                          alt={editingDraft.imageAlt || editingDraft.title || 'Article cover preview'}
                          className="w-full h-full"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#334155] mb-1.5">
                          Image Alt Text (SEO &amp; Accessibility)
                        </label>
                        <input
                          type="text"
                          value={editingDraft.imageAlt || ''}
                          onChange={(e) =>
                            setEditingDraft((p) => (p ? { ...p, imageAlt: e.target.value } : null))
                          }
                          placeholder="Describe the image for Google Images..."
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#334155] mb-1.5">
                          Built-in Studio Cover
                        </label>
                        <select
                          value={editingDraft.coverId || 'blueprint'}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p
                                ? {
                                    ...p,
                                    coverId: e.target.value as BuiltInCoverId,
                                    customImageUrl: '',
                                  }
                                : null
                            )
                          }
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        >
                          {BUILT_IN_COVER_KEYS.map((key) => (
                            <option key={key} value={key} className="bg-white">
                              {BUILT_IN_COVERS[key].label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#334155] mb-1.5">
                          Or Custom Image URL
                        </label>
                        <input
                          type="url"
                          value={editingDraft.customImageUrl || ''}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p ? { ...p, customImageUrl: e.target.value } : null
                            )
                          }
                          placeholder="https://example.com/hospital.jpg"
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                        />
                      </div>

                      <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-[12.5px] text-[#334155] hover:border-[#0F4C9C] cursor-pointer">
                        <Upload className="w-4 h-4 text-[#0F4C9C]" />
                        <span>Upload Cover (max 1.5 MB)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCoverUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Author & Publishing Settings */}
                    <div className="arch-card rounded-3xl p-5 sm:p-6 space-y-4">
                      <span className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#0F4C9C] inline-flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Author &amp; Publishing</span>
                      </span>

                      <div>
                        <label className="block text-[12px] text-[#64748B] mb-1">
                          Author Preset
                        </label>
                        <select
                          value={
                            AUTHOR_PRESETS.some((p) => p.name === editingDraft.author)
                              ? editingDraft.author
                              : '__custom__'
                          }
                          onChange={(e) => {
                            const selected = AUTHOR_PRESETS.find((p) => p.name === e.target.value);
                            if (selected) {
                              setEditingDraft((p) =>
                                p ? { ...p, author: selected.name, authorRole: selected.role } : null
                              );
                            }
                          }}
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13px] text-[#0B2545]"
                        >
                          {AUTHOR_PRESETS.map((preset) => (
                            <option key={preset.name} value={preset.name} className="bg-white">
                              {preset.name} ({preset.role})
                            </option>
                          ))}
                          <option value="__custom__" className="bg-white">
                            Custom Author
                          </option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={editingDraft.author || ''}
                          onChange={(e) =>
                            setEditingDraft((p) => (p ? { ...p, author: e.target.value } : null))
                          }
                          placeholder="Author Name"
                          className="rounded-lg bg-white border border-[#CBD5E1] px-3 py-2 text-[12.5px] text-[#0B2545]"
                        />
                        <input
                          type="text"
                          value={editingDraft.authorRole || ''}
                          onChange={(e) =>
                            setEditingDraft((p) => (p ? { ...p, authorRole: e.target.value } : null))
                          }
                          placeholder="Author Role"
                          className="rounded-lg bg-white border border-[#CBD5E1] px-3 py-2 text-[12.5px] text-[#0B2545]"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] text-[#64748B] mb-1">Visibility</label>
                        <select
                          value={editingDraft.status}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p
                                ? { ...p, status: e.target.value as 'published' | 'draft' }
                                : null
                            )
                          }
                          className="w-full rounded-xl bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13px] text-[#0B2545]"
                        >
                          <option value="published">Published (Live on Website)</option>
                          <option value="draft">Draft (Hidden)</option>
                        </select>
                      </div>

                      <label className="flex items-center gap-2.5 text-[13px] text-[#1E293B] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(editingDraft.featured)}
                          onChange={(e) =>
                            setEditingDraft((p) =>
                              p ? { ...p, featured: e.target.checked } : null
                            )
                          }
                          className="accent-[#E5C17B] w-4 h-4"
                        />
                        <span>Pin as Featured Story on Journal</span>
                      </label>
                    </div>

                    {/* Live SEO Checklist */}
                    {draftSeoAudit && (
                      <div className="arch-card rounded-3xl p-5 sm:p-6 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#1E293B]">
                            SEO Checklist
                          </span>
                          <span className="font-mono text-[12px] text-[#0F4C9C]">
                            {draftSeoAudit.score} / {draftSeoAudit.total}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.round((draftSeoAudit.score / draftSeoAudit.total) * 100)}%`,
                              background:
                                draftSeoAudit.score >= 6
                                  ? '#34D399'
                                  : draftSeoAudit.score >= 4
                                    ? '#E5C17B'
                                    : '#F59E0B',
                            }}
                          />
                        </div>
                        <ul className="space-y-2.5 pt-1">
                          {draftSeoAudit.checks.map((chk) => (
                            <li key={chk.label} className="flex items-start gap-2 text-[12px]">
                              <span
                                className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded-full shrink-0 ${
                                  chk.ok
                                    ? 'bg-emerald-500/20 text-emerald-700 border border-emerald-400/40'
                                    : 'bg-[#F4F7FB] text-[#64748B] border border-[#CBD5E1]'
                                }`}
                              >
                                {chk.ok && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                              </span>
                              <div>
                                <div className={chk.ok ? 'text-[#1E293B] font-medium' : 'text-[#64748B]'}>
                                  {chk.label}
                                </div>
                                <div className="text-[11px] text-[#64748B]">{chk.hint}</div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn-primary w-full rounded-full py-3.5 text-[14px] font-semibold cursor-pointer"
                    >
                      Save &amp; Update Journal
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'published', 'draft'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={`px-3.5 py-2 rounded-xl text-[12.5px] font-medium capitalize border cursor-pointer ${
                          statusFilter === s
                            ? 'bg-[#EDF3FA] border-[#0F4C9C] text-[#0B2545]'
                            : 'bg-transparent border-[#DCE4EF] text-[#64748B]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search title, keyword, slug, author..."
                      className="w-full rounded-xl bg-white border border-[#CBD5E1] pl-10 pr-4 py-2 text-[13.5px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                    />
                  </div>
                </div>

                <div className="arch-card rounded-2xl overflow-hidden divide-y divide-[#DCE4EF]">
                  {filteredArticles.length === 0 ? (
                    <div className="p-8 text-center text-[14px] text-[#64748B]">
                      No articles match your filter. Try clearing search or create a new article.
                    </div>
                  ) : (
                    filteredArticles.map((art) => {
                      const seoScore = getQuickSeoScore(art);
                      return (
                        <div
                          key={art.id}
                          className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F8FAFC]"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="w-28 aspect-[16/10] rounded-lg overflow-hidden border border-[#DCE4EF] shrink-0 hidden sm:block">
                              <JournalCover
                                coverId={art.coverId}
                                customImageUrl={art.customImageUrl}
                                alt={art.imageAlt || art.title}
                                className="w-full h-full"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px]">
                                <span className="font-mono text-[#0F4C9C]">#{art.number}</span>
                                <span className="text-[#0369A1]">{art.category}</span>
                                <span className="text-[#94A3B8]">·</span>
                                <span className="text-[#64748B]">{art.author || 'ARCHORA Desk'}</span>
                                <span className="text-[#94A3B8]">·</span>
                                <span
                                  className={`font-mono ${
                                    seoScore >= 5 ? 'text-emerald-700' : 'text-amber-700'
                                  }`}
                                >
                                  SEO {seoScore}/6
                                </span>
                                {art.featured && (
                                  <span className="text-[#0B2545] font-semibold">· Featured</span>
                                )}
                                {art.status === 'draft' && (
                                  <span className="text-amber-700 font-semibold">· Draft</span>
                                )}
                              </div>
                              <h3 className="mt-1 text-[15px] font-semibold text-[#0B2545] truncate">
                                {art.title}
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#64748B]">
                                {art.focusKeyword && (
                                  <span>
                                    Focus:{' '}
                                    <span className="text-[#1E293B]">{art.focusKeyword}</span>
                                  </span>
                                )}
                                {art.slug && (
                                  <span className="font-mono text-[#64748B] truncate max-w-[260px]">
                                    /{art.slug}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleFeatured(art.id)}
                              title="Set as featured story"
                              className={`p-2 rounded-lg border cursor-pointer ${
                                art.featured
                                  ? 'border-[#0F4C9C] bg-[#EDF3FA] text-[#0F4C9C]'
                                  : 'border-[#DCE4EF] text-[#64748B] hover:text-[#0F4C9C]'
                              }`}
                            >
                              <Star className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(art.id)}
                              className="px-3 py-1.5 rounded-lg border border-[#DCE4EF] text-[12px] text-[#334155] hover:border-[#0F4C9C] cursor-pointer"
                            >
                              {art.status === 'draft' ? 'Publish' : 'Unpublish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDuplicateArticle(art)}
                              className="p-2 rounded-lg border border-[#DCE4EF] text-[#334155] hover:border-[#0F4C9C]/40 hover:text-[#0F4C9C] cursor-pointer"
                              title="Duplicate as draft"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onPreviewArticle(art)}
                              className="p-2 rounded-lg border border-[#DCE4EF] text-[#334155] hover:text-[#0B2545] cursor-pointer"
                              title="Preview"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => startEditArticle(art)}
                              className="p-2 rounded-lg border border-[#DCE4EF] text-[#0369A1] hover:border-[#0F4C9C] cursor-pointer"
                              title="Edit article & SEO"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            {deleteConfirmId === art.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteArticle(art.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-300 text-[12px] text-rose-700 cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirmId(null)}
                                  className="px-2 py-1.5 text-[12px] text-[#64748B] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(art.id)}
                                className="p-2 rounded-lg border border-[#DCE4EF] text-[#64748B] hover:text-rose-700 hover:border-rose-300 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* -------- HERO & SITE SETTINGS TAB -------- */}
        {activeTab === 'hero' && (
          <HeroSettingsManager
            slides={heroSlides}
            onSlidesChange={onHeroSlidesChange}
            settings={siteSettings}
            onSettingsChange={onSiteSettingsChange}
            showToast={showToast}
          />
        )}

        {/* -------- PROJECTS TAB -------- */}
        {activeTab === 'projects' && (
          <ProjectsManager
            projects={projects}
            onProjectsChange={onProjectsChange}
            showToast={showToast}
          />
        )}

        {/* -------- SERVICES TAB -------- */}
        {activeTab === 'services' && (
          <ServicesManager
            services={services}
            onServicesChange={onServicesChange}
            showToast={showToast}
          />
        )}

        {/* -------- LEADERSHIP TEAM TAB -------- */}
        {activeTab === 'leaders' && (
          <LeadersManager
            leaders={leaders}
            onLeadersChange={onLeadersChange}
            showToast={showToast}
          />
        )}

        {/* -------- INQUIRIES TAB -------- */}
        {activeTab === 'inquiries' && (
          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-[#64748B]">
                Every submission from the Contact page is captured here in real time.
              </p>
              {inquiries.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportInquiriesCsv}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-4 py-2 text-[13px] text-[#0B2545] hover:border-[#0F4C9C] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#0F4C9C]" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {inquiries.length === 0 ? (
              <div className="arch-card rounded-2xl p-10 text-center text-[#64748B]">
                No inquiries received yet. Try submitting the consultation form on the Contact page.
              </div>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="arch-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono text-[#0F4C9C]">{inq.id}</span>
                          <span className="text-[#64748B]">·</span>
                          <span className="text-[#64748B]">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="mt-1 text-[17px] font-semibold text-[#0B2545]">{inq.fullName}</h3>
                        <p className="text-[13.5px] text-[#334155] mt-1">
                          {inq.facilityType} · {inq.bedScale} · {inq.projectStage} · {inq.city}
                        </p>
                        <p className="text-[13px] text-[#0369A1] mt-1 tabular-nums">
                          {inq.phone} · {inq.email}
                        </p>
                        {inq.brief && (
                          <p className="mt-3 text-[13.5px] leading-[1.6] text-[#334155]/90 max-w-2xl">
                            {inq.brief}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                          }
                          aria-label={`Status for ${inq.fullName}`}
                          className="rounded-xl bg-white border border-[#CBD5E1] px-3 py-2 text-[13px] text-[#0B2545]"
                        >
                          {INQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s} className="bg-white">{s}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-2 rounded-xl border border-[#DCE4EF] text-[#64748B] hover:text-rose-700 cursor-pointer"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* -------- SECURITY & BACKUP TAB -------- */}
        {activeTab === 'security' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <form onSubmit={handleChangePasscode} className="arch-card rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h2 className="text-[17px] font-semibold text-[#0B2545]">Update Admin Passcode</h2>
                <p className="text-[13px] text-[#64748B]">
                  Passcodes are stored as salted SHA-256 hashes. Updating revokes no existing journal
                  content.
                </p>
                <input
                  type="password"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="New passcode (min 6 chars)"
                  className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                />
                <input
                  type="password"
                  value={confirmNewPasscode}
                  onChange={(e) => setConfirmNewPasscode(e.target.value)}
                  placeholder="Confirm new passcode"
                  className="w-full rounded-xl bg-white border border-[#CBD5E1] px-4 py-3 text-[14px] text-[#0B2545] focus:outline-none focus:border-[#0F4C9C]"
                />
                {securityMsg && <p className="text-[12.5px] text-rose-700">{securityMsg}</p>}
              </div>
              <div>
                <button
                  type="submit"
                  className="btn-primary rounded-full px-6 py-2.5 text-[13.5px] font-semibold cursor-pointer"
                >
                  Save New Passcode
                </button>
              </div>
            </form>

            <div className="arch-card rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h2 className="text-[17px] font-semibold text-[#0B2545]">Backups, Bulk Import &amp; VS Code Kit</h2>
                <p className="text-[13px] text-[#64748B] leading-[1.6]">
                  Export your entire website CMS database (Journal articles, Hero Slides, Site
                  Settings, Projects, Services, Team &amp; Inquiries) as JSON, bulk-import a backup,
                  restore default articles, or download the complete VS Code redesign kit.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-5 py-2.5 text-[13px] text-[#0B2545] hover:border-[#0F4C9C] cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#0F4C9C]" />
                    <span>Export Full JSON</span>
                  </button>

                  <label className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-5 py-2.5 text-[13px] text-[#0B2545] hover:border-[#0F4C9C] cursor-pointer">
                    <Upload className="w-4 h-4 text-[#0369A1]" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json,.json"
                      onChange={handleImportJson}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      const restored = resetDefaultArticles();
                      onArticlesChange(restored);
                      showToast('Restored all 10 default archora.in articles.');
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F4F7FB] px-5 py-2.5 text-[13px] text-[#1E293B] hover:border-[#0F4C9C]/40 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#0F4C9C]" />
                    <span>Restore Defaults</span>
                  </button>

                  <a
                    href="/downloads/archora-vscode-kit.zip"
                    download="archora-vscode-kit.zip"
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Full VS Code Kit (.zip)</span>
                  </a>

                  <a
                    href="/downloads/archora-admin-panel.zip"
                    download="archora-admin-panel.zip"
                    className="btn-navy inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Admin Panel Only (.zip)</span>
                  </a>
                </div>
                {importError && (
                  <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-[12.5px] text-rose-700">
                    {importError}
                  </p>
                )}
              </div>
              <p className="pt-4 border-t border-[#DCE4EF] text-[12px] text-[#64748B]">
                Note: This Admin Studio currently persists changes in local browser storage (no
                backend yet). Connect a cloud database whenever you are ready for multi-device sync.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
