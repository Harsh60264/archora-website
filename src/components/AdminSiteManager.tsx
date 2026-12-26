import { useState, type ChangeEvent } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Upload,
  Eye,
  EyeOff,
  Check,
  X,
  Star,
} from 'lucide-react';
import type {
  LeaderItem,
  ProjectCaseStudy,
} from '../data/archoraData';
import type { RealPortraitId, RealProjectImageId } from './MediaCrops';
import {
  compressImageFileToDataUrl,
  resetCmsServices,
  resetHeroSlides,
  resetLeaders,
  resetProjects,
  resetSiteSettings,
  type CmsServiceItem,
  type HeroSlide,
  type SiteSettings,
} from '../lib/archoraStore';

const PROJECT_IMAGE_OPTIONS: { id: RealProjectImageId; label: string }[] = [
  { id: 'suresh-matre', label: 'Suresh Matre Hospital (Built-in)' },
  { id: 'binar-hospital', label: 'Binar Hospital (Built-in)' },
  { id: 'jogeshwari-redev', label: 'Jogeshwari Redevelopment (Built-in)' },
  { id: 'chembur-conversion', label: 'Chembur Conversion (Built-in)' },
];

const PORTRAIT_OPTIONS: { id: RealPortraitId; label: string }[] = [
  { id: 'prasad', label: 'Prasad Patil (Built-in)' },
  { id: 'vivek', label: 'Ar. Vivek Patil (Built-in)' },
  { id: 'aditya', label: 'Ar. Aditya Kashikar (Built-in)' },
  { id: 'kalpesh', label: 'Dr. Kalpesh Tarmale (Built-in)' },
];

const SCALE_TAG_OPTIONS = ['250–500+ Beds', '100–250 Beds', '10–50 Beds', 'Renovation'];

const INPUT_CLS =
  'w-full rounded-sm bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-[13.5px] text-[#081C38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F4C9C]';
const LABEL_CLS = 'block text-[12px] font-semibold text-[#334155] mb-1';

function moveItem<T>(list: T[], index: number, delta: -1 | 1): T[] {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return list;
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

// =========================================================================
// 1. HERO SLIDES & SITE COPY MANAGER
// =========================================================================
interface HeroSettingsManagerProps {
  slides: HeroSlide[];
  settings: SiteSettings;
  onSlidesChange: (next: HeroSlide[]) => void;
  onSettingsChange: (next: SiteSettings) => void;
  showToast: (msg: string) => void;
}

export function HeroSettingsManager({
  slides,
  settings,
  onSlidesChange,
  onSettingsChange,
  showToast,
}: HeroSettingsManagerProps) {
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);
  const [uploading, setUploading] = useState(false);

  const handleUploadSlideImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingSlide) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1440, 0.8);
      setEditingSlide({
        ...editingSlide,
        imageUrl: dataUrl,
        imageAvifUrl: undefined,
        cropMode: 'full',
      });
      showToast('Slide image uploaded & compressed.');
    } catch {
      showToast('Could not process that image file.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddSlide = () => {
    setEditingSlide({
      id: `slide-${Date.now().toString(36)}`,
      label: '',
      caption: '',
      imageUrl: '',
      cropMode: 'full',
      enabled: true,
    });
  };

  const handleSaveSlide = () => {
    if (!editingSlide) return;
    if (!editingSlide.label.trim() || !editingSlide.imageUrl.trim()) {
      showToast('Slide title and image URL/upload are required.');
      return;
    }
    const exists = slides.some((s) => s.id === editingSlide.id);
    const next = exists
      ? slides.map((s) => (s.id === editingSlide.id ? editingSlide : s))
      : [...slides, editingSlide];
    onSlidesChange(next);
    setEditingSlide(null);
    showToast(exists ? 'Hero slide updated.' : 'New hero slide added.');
  };

  const handleDeleteSlide = (id: string) => {
    if (slides.length <= 1) {
      showToast('At least one hero slide is required.');
      return;
    }
    onSlidesChange(slides.filter((s) => s.id !== id));
    showToast('Hero slide deleted.');
  };

  const handleSaveSettings = () => {
    onSettingsChange(draftSettings);
    showToast('Hero & contact copy saved live.');
  };

  return (
    <div className="mt-6 space-y-6">
      {/* Hero Slides Manager */}
      <div className="arch-card rounded-sm p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6E0EC]">
          <div>
            <h2 className="text-[18px] font-bold text-[#081C38]">Hero Slideshow Images</h2>
            <p className="mt-1 text-[13px] text-[#475569]">
              Images auto-rotate smoothly on the homepage hero. Upload photos or paste image URLs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                const reset = resetHeroSlides();
                onSlidesChange(reset);
                showToast('Restored default hero slides.');
              }}
              className="btn-outline inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleAddSlide}
              className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-[12.5px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Hero Slide</span>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 border border-[#D6E0EC] bg-[#F8FAFC] p-3.5 rounded-sm"
            >
              <div className="w-full sm:w-36 aspect-[16/9] bg-[#081C38] overflow-hidden shrink-0 rounded-sm">
                {slide.cropMode === 'svg-crop' && slide.viewBox ? (
                  <svg
                    viewBox={slide.viewBox}
                    preserveAspectRatio="xMidYMid slice"
                    className="w-full h-full"
                    role="img"
                    aria-label={slide.label}
                  >
                    <image
                      href={slide.imageUrl}
                      x="0"
                      y="0"
                      width={slide.imgW || 1248}
                      height={slide.imgH || 832}
                    />
                  </svg>
                ) : (
                  <img
                    src={slide.imageUrl}
                    alt={slide.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-semibold text-[#0F4C9C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-bold text-[#081C38] text-[14.5px]">{slide.label}</span>
                  <span className="text-[#64748B]">
                    {slide.enabled ? 'Visible' : 'Hidden'}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] line-clamp-2">{slide.caption}</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onSlidesChange(moveItem(slides, idx, -1))}
                  disabled={idx === 0}
                  aria-label="Move slide up"
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] hover:border-[#0F4C9C] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSlidesChange(moveItem(slides, idx, 1))}
                  disabled={idx === slides.length - 1}
                  aria-label="Move slide down"
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] hover:border-[#0F4C9C] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSlidesChange(
                      slides.map((s) => (s.id === slide.id ? { ...s, enabled: !s.enabled } : s))
                    )
                  }
                  aria-label={slide.enabled ? 'Hide slide' : 'Show slide'}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] hover:border-[#0F4C9C] cursor-pointer"
                >
                  {slide.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingSlide({ ...slide })}
                  aria-label="Edit slide"
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#0F4C9C] hover:border-[#0F4C9C] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSlide(slide.id)}
                  aria-label="Delete slide"
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-rose-700 hover:border-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Inline Slide Editor */}
        {editingSlide && (
          <div className="mt-6 border border-[#0F4C9C] bg-[#EDF3FA] p-5 rounded-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-bold text-[#081C38]">
                {slides.some((s) => s.id === editingSlide.id) ? 'Edit Hero Slide' : 'New Hero Slide'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSlide(null)}
                className="p-1 text-[#475569] hover:text-[#081C38] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Slide Label</label>
                <input
                  type="text"
                  value={editingSlide.label}
                  onChange={(e) => setEditingSlide({ ...editingSlide, label: e.target.value })}
                  placeholder="e.g. Modern Oncology Wing"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Short Caption</label>
                <input
                  type="text"
                  value={editingSlide.caption}
                  onChange={(e) => setEditingSlide({ ...editingSlide, caption: e.target.value })}
                  placeholder="One-line architectural caption"
                  className={INPUT_CLS}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-9">
                <label className={LABEL_CLS}>Image URL (or upload a file)</label>
                <input
                  type="text"
                  value={editingSlide.imageUrl}
                  onChange={(e) =>
                    setEditingSlide({
                      ...editingSlide,
                      imageUrl: e.target.value,
                      imageAvifUrl: undefined,
                      cropMode: 'full',
                    })
                  }
                  placeholder="/assets/aistudio/... or https://..."
                  className={INPUT_CLS}
                />
              </div>
              <div className="md:col-span-3">
                <label className="btn-outline w-full inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold cursor-pointer">
                  <Upload className="w-4 h-4 text-[#0F4C9C]" />
                  <span>{uploading ? 'Processing...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadSlideImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingSlide(null)}
                className="btn-outline rounded-sm px-4 py-2 text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSlide}
                className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-5 py-2 text-[13px] font-semibold cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save Slide</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Site Hero Copy & Contact Settings */}
      <div className="arch-card rounded-sm p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D6E0EC]">
          <div>
            <h2 className="text-[18px] font-bold text-[#081C38]">Hero Copy, Slideshow Speed &amp; Contact Info</h2>
            <p className="mt-1 text-[13px] text-[#475569]">
              Changes apply live across the Homepage Hero, Footer, and Contact details.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const reset = resetSiteSettings();
              setDraftSettings(reset);
              onSettingsChange(reset);
              showToast('Default hero copy & contact settings restored.');
            }}
            className="btn-outline inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Copy</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLS}>Hero Eyebrow Line</label>
            <input
              type="text"
              value={draftSettings.heroEyebrow}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroEyebrow: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>
              Auto-Slide Interval: {draftSettings.slideIntervalSec} seconds
            </label>
            <input
              type="range"
              min={3}
              max={15}
              step={1}
              value={draftSettings.slideIntervalSec}
              onChange={(e) =>
                setDraftSettings({ ...draftSettings, slideIntervalSec: Number(e.target.value) })
              }
              className="w-full accent-[#0F4C9C] mt-2"
            />
          </div>
          <div className="md:col-span-2">
            <label className={LABEL_CLS}>Hero Main Headline (H1)</label>
            <input
              type="text"
              value={draftSettings.heroHeadline}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroHeadline: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div className="md:col-span-2">
            <label className={LABEL_CLS}>Hero Description</label>
            <textarea
              rows={3}
              value={draftSettings.heroSubhead}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroSubhead: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Primary Button Label</label>
            <input
              type="text"
              value={draftSettings.heroPrimaryCta}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroPrimaryCta: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Secondary Button Label</label>
            <input
              type="text"
              value={draftSettings.heroSecondaryCta}
              onChange={(e) =>
                setDraftSettings({ ...draftSettings, heroSecondaryCta: e.target.value })
              }
              className={INPUT_CLS}
            />
          </div>
          <div className="md:col-span-2">
            <label className={LABEL_CLS}>Standards / Codes Line (separate with ·)</label>
            <input
              type="text"
              value={draftSettings.heroCodes}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroCodes: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Phone Display</label>
            <input
              type="text"
              value={draftSettings.phoneDisplay}
              onChange={(e) => setDraftSettings({ ...draftSettings, phoneDisplay: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Email Address</label>
            <input
              type="text"
              value={draftSettings.email}
              onChange={(e) => setDraftSettings({ ...draftSettings, email: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Footer Location Summary</label>
            <input
              type="text"
              value={draftSettings.footerSummary}
              onChange={(e) =>
                setDraftSettings({ ...draftSettings, footerSummary: e.target.value })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Studio Hours</label>
            <input
              type="text"
              value={draftSettings.hours}
              onChange={(e) => setDraftSettings({ ...draftSettings, hours: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div className="md:col-span-2">
            <label className={LABEL_CLS}>Registered Full Address</label>
            <input
              type="text"
              value={draftSettings.address}
              onChange={(e) => setDraftSettings({ ...draftSettings, address: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSaveSettings}
            className="btn-primary inline-flex items-center gap-2 rounded-sm px-6 py-2.5 text-[13.5px] font-semibold cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Save Site Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. PROJECTS PORTFOLIO MANAGER (FULL CRUD)
// =========================================================================
interface ProjectsManagerProps {
  projects: ProjectCaseStudy[];
  onProjectsChange: (next: ProjectCaseStudy[]) => void;
  showToast: (msg: string) => void;
}

export function ProjectsManager({
  projects,
  onProjectsChange,
  showToast,
}: ProjectsManagerProps) {
  const [editing, setEditing] = useState<ProjectCaseStudy | null>(null);
  const [scopeText, setScopeText] = useState('');
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    const fresh: ProjectCaseStudy = {
      id: `proj-${Date.now().toString(36)}`,
      blueprintId: 'hospital',
      imageId: 'suresh-matre',
      customImageUrl: '',
      isHero: false,
      highlightTag: '100-Bed · Architecture & Planning',
      statusBadge: 'Ongoing',
      title: '',
      location: '',
      typology: 'Multispecialty Hospital',
      year: String(new Date().getFullYear()),
      scaleTag: '100–250 Beds',
      summary: '',
      scope: ['Master Planning', 'Clinical Zoning', 'MEP Engineering'],
      metrics: [
        { label: 'Capacity', value: '100 Beds' },
        { label: 'Built Area', value: '80,000 Sq Ft' },
        { label: 'Scope', value: 'Design & Advisory' },
        { label: 'Standard', value: 'JCI / NABH' },
      ],
      challenge: '',
      solution: '',
      compliance: 'NABH / JCI Aligned',
    };
    setEditing(fresh);
    setScopeText(fresh.scope.join('\n'));
  };

  const openEdit = (p: ProjectCaseStudy) => {
    const cloned = JSON.parse(JSON.stringify(p)) as ProjectCaseStudy;
    setEditing(cloned);
    setScopeText((cloned.scope || []).join('\n'));
  };

  const handleUploadProjectImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1280, 0.8);
      setEditing({ ...editing, customImageUrl: dataUrl });
      showToast('Project photo uploaded.');
    } catch {
      showToast('Could not read image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.location.trim()) {
      showToast('Project title and location are required.');
      return;
    }
    const cleanProject: ProjectCaseStudy = {
      ...editing,
      scope: scopeText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const exists = projects.some((p) => p.id === cleanProject.id);
    let next = exists
      ? projects.map((p) => (p.id === cleanProject.id ? cleanProject : p))
      : [...projects, cleanProject];
    if (cleanProject.isHero) {
      next = next.map((p) => ({ ...p, isHero: p.id === cleanProject.id }));
    }
    onProjectsChange(next);
    setEditing(null);
    showToast(exists ? 'Project updated.' : 'New project added.');
  };

  return (
    <div className="mt-6 arch-card rounded-sm p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6E0EC]">
        <div>
          <h2 className="text-[18px] font-bold text-[#081C38]">Projects Portfolio ({projects.length})</h2>
          <p className="mt-1 text-[13px] text-[#475569]">
            Add, edit, delete, reorder, or mark any commission as the Flagship Hero Project.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              onProjectsChange(resetProjects());
              showToast('Restored default projects.');
            }}
            className="btn-outline inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {editing ? (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-[#081C38]">
              {projects.some((p) => p.id === editing.id) ? 'Edit Project' : 'New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-1.5 text-[#475569] hover:text-[#081C38] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Project Title</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Location</label>
              <input
                type="text"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Highlight Tag</label>
              <input
                type="text"
                value={editing.highlightTag}
                onChange={(e) => setEditing({ ...editing, highlightTag: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Status Badge</label>
              <input
                type="text"
                value={editing.statusBadge}
                onChange={(e) => setEditing({ ...editing, statusBadge: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Typology</label>
              <input
                type="text"
                value={editing.typology}
                onChange={(e) => setEditing({ ...editing, typology: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Scale Filter Group</label>
              <select
                value={editing.scaleTag}
                onChange={(e) => setEditing({ ...editing, scaleTag: e.target.value })}
                className={INPUT_CLS}
              >
                {SCALE_TAG_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Built-in Photo Fallback</label>
              <select
                value={editing.imageId}
                onChange={(e) =>
                  setEditing({ ...editing, imageId: e.target.value as RealProjectImageId })
                }
                className={INPUT_CLS}
              >
                {PROJECT_IMAGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Compliance Standard</label>
              <input
                type="text"
                value={editing.compliance}
                onChange={(e) => setEditing({ ...editing, compliance: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-9">
              <label className={LABEL_CLS}>Custom Photo URL (optional, overrides built-in)</label>
              <input
                type="text"
                value={editing.customImageUrl || ''}
                onChange={(e) => setEditing({ ...editing, customImageUrl: e.target.value })}
                placeholder="Paste URL or upload file"
                className={INPUT_CLS}
              />
            </div>
            <div className="md:col-span-3">
              <label className="btn-outline w-full inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold cursor-pointer">
                <Upload className="w-4 h-4 text-[#0F4C9C]" />
                <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadProjectImage}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className={LABEL_CLS}>Summary</label>
            <textarea
              rows={2}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className={INPUT_CLS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Clinical Challenge</label>
              <textarea
                rows={3}
                value={editing.challenge}
                onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Architectural Solution</label>
              <textarea
                rows={3}
                value={editing.solution}
                onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Scope Deliverables (one per line)</label>
              <textarea
                rows={4}
                value={scopeText}
                onChange={(e) => setScopeText(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div className="space-y-2">
              <label className={LABEL_CLS}>Key Metrics (up to 4)</label>
              {editing.metrics.map((m, mIdx) => (
                <div key={mIdx} className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={m.label}
                    placeholder="Label"
                    onChange={(e) => {
                      const next = [...editing.metrics];
                      next[mIdx] = { ...next[mIdx], label: e.target.value };
                      setEditing({ ...editing, metrics: next });
                    }}
                    className={INPUT_CLS}
                  />
                  <input
                    type="text"
                    value={m.value}
                    placeholder="Value"
                    onChange={(e) => {
                      const next = [...editing.metrics];
                      next[mIdx] = { ...next[mIdx], value: e.target.value };
                      setEditing({ ...editing, metrics: next });
                    }}
                    className={INPUT_CLS}
                  />
                </div>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#081C38] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(editing.isHero)}
              onChange={(e) => setEditing({ ...editing, isHero: e.target.checked })}
              className="accent-[#0F4C9C] w-4 h-4"
            />
            <span>Feature as Flagship Hero Project</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#D6E0EC]">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn-outline rounded-sm px-4 py-2 text-[13px] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-5 py-2 text-[13px] font-semibold cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Project</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#D6E0EC] bg-[#F8FAFC] p-4 rounded-sm"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-semibold text-[#0F4C9C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-bold text-[#081C38] text-[15px]">{p.title}</span>
                  {p.isHero && (
                    <span className="inline-flex items-center gap-1 text-[#0F4C9C] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-[#0F4C9C]" /> Flagship
                    </span>
                  )}
                </div>
                <div className="mt-1 text-[12.5px] text-[#475569]">
                  {p.location} · {p.highlightTag} · {p.statusBadge}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onProjectsChange(moveItem(projects, idx, -1))}
                  disabled={idx === 0}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onProjectsChange(moveItem(projects, idx, 1))}
                  disabled={idx === projects.length - 1}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#0F4C9C] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onProjectsChange(projects.filter((x) => x.id !== p.id));
                    showToast('Project deleted.');
                  }}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 3. SERVICES MANAGER (TIER A GLOBAL & TIER B INDIA ONLY)
// =========================================================================
interface ServicesManagerProps {
  services: CmsServiceItem[];
  onServicesChange: (next: CmsServiceItem[]) => void;
  showToast: (msg: string) => void;
}

export function ServicesManager({
  services,
  onServicesChange,
  showToast,
}: ServicesManagerProps) {
  const [editing, setEditing] = useState<CmsServiceItem | null>(null);

  const openNew = () => {
    const countA = services.filter((s) => s.tier === 'A').length;
    setEditing({
      id: `svc-${Date.now().toString(36)}`,
      tier: 'A',
      number: `A${countA + 1}`,
      title: '',
      scopeBadge: 'Global',
      summary: '',
      deliverables: '',
      standards: '',
    });
  };

  const handleSave = () => {
    if (!editing || !editing.title.trim()) {
      showToast('Service title is required.');
      return;
    }
    const exists = services.some((s) => s.id === editing.id);
    const next = exists
      ? services.map((s) => (s.id === editing.id ? editing : s))
      : [...services, editing];
    onServicesChange(next);
    setEditing(null);
    showToast(exists ? 'Service updated.' : 'New service added.');
  };

  return (
    <div className="mt-6 arch-card rounded-sm p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6E0EC]">
        <div>
          <h2 className="text-[18px] font-bold text-[#081C38]">Services ({services.length})</h2>
          <p className="mt-1 text-[13px] text-[#475569]">
            Manage Tier A (Global) and Tier B (India Only) services displayed on the Homepage and Markets pages.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              onServicesChange(resetCmsServices());
              showToast('Restored default services.');
            }}
            className="btn-outline inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Service</span>
          </button>
        </div>
      </div>

      {editing ? (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={LABEL_CLS}>Delivery Tier</label>
              <select
                value={editing.tier}
                onChange={(e) => {
                  const tier = e.target.value as 'A' | 'B';
                  setEditing({
                    ...editing,
                    tier,
                    scopeBadge: tier === 'A' ? 'Global' : 'India Only',
                  });
                }}
                className={INPUT_CLS}
              >
                <option value="A">Tier A: Global Architecture &amp; Advisory</option>
                <option value="B">Tier B: India Turnkey Execution</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Code / Number</label>
              <input
                type="text"
                value={editing.number}
                onChange={(e) => setEditing({ ...editing, number: e.target.value })}
                placeholder="e.g. A7 or B5"
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Scope Label</label>
              <input
                type="text"
                value={editing.scopeBadge}
                onChange={(e) => setEditing({ ...editing, scopeBadge: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLS}>Service Title</label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Summary Description</label>
            <textarea
              rows={3}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Deliverables</label>
              <input
                type="text"
                value={editing.deliverables}
                onChange={(e) => setEditing({ ...editing, deliverables: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Standards / Codes</label>
              <input
                type="text"
                value={editing.standards}
                onChange={(e) => setEditing({ ...editing, standards: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn-outline rounded-sm px-4 py-2 text-[13px] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-5 py-2 text-[13px] font-semibold cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Service</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {services.map((svc, idx) => (
            <div
              key={svc.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#D6E0EC] bg-[#F8FAFC] p-4 rounded-sm"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="font-mono font-bold text-[#0F4C9C]">{svc.number}</span>
                  <span className="font-bold text-[#081C38] text-[14.5px]">{svc.title}</span>
                  <span className="text-[#475569]">Tier {svc.tier} · {svc.scopeBadge}</span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] line-clamp-1">{svc.summary}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onServicesChange(moveItem(services, idx, -1))}
                  disabled={idx === 0}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onServicesChange(moveItem(services, idx, 1))}
                  disabled={idx === services.length - 1}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing({ ...svc })}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#0F4C9C] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onServicesChange(services.filter((x) => x.id !== svc.id));
                    showToast('Service deleted.');
                  }}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 4. LEADERSHIP TEAM MANAGER (FULL CRUD)
// =========================================================================
interface LeadersManagerProps {
  leaders: LeaderItem[];
  onLeadersChange: (next: LeaderItem[]) => void;
  showToast: (msg: string) => void;
}

export function LeadersManager({
  leaders,
  onLeadersChange,
  showToast,
}: LeadersManagerProps) {
  const [editing, setEditing] = useState<LeaderItem | null>(null);
  const [credsText, setCredsText] = useState('');
  const [specText, setSpecText] = useState('');
  const [bioParagraphsText, setBioParagraphsText] = useState('');
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    setEditing({
      id: `leader-${Date.now().toString(36)}`,
      name: '',
      initials: 'AR',
      portraitId: 'prasad',
      customImageUrl: '',
      role: '',
      credential: '',
      bio: '',
      specialties: [],
      credentialsList: [],
      expertise: [],
      fullProfile: [],
    });
    setCredsText('');
    setSpecText('');
    setBioParagraphsText('');
  };

  const openEdit = (l: LeaderItem) => {
    const id = l.id || `leader-${l.name.toLowerCase().replace(/\W+/g, '-')}`;
    setEditing({ ...l, id });
    setCredsText((l.credentialsList || []).join('\n'));
    setSpecText((l.specialties || []).join(', '));
    setBioParagraphsText((l.fullProfile || []).join('\n\n'));
  };

  const handleUploadPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 900, 0.82);
      setEditing({ ...editing, customImageUrl: dataUrl });
      showToast('Leader portrait uploaded.');
    } catch {
      showToast('Could not read portrait file.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = () => {
    if (!editing || !editing.name.trim() || !editing.role.trim()) {
      showToast('Name and role are required.');
      return;
    }
    const initials = editing.name
      .split(/\s+/)
      .filter((w) => !w.endsWith('.'))
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const cleaned: LeaderItem = {
      ...editing,
      initials: initials || 'AR',
      specialties: specText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      expertise: specText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      credentialsList: credsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      fullProfile: bioParagraphsText
        .split(/\n{2,}/)
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const exists = leaders.some((x) => (x.id || x.name) === (cleaned.id || cleaned.name));
    const next = exists
      ? leaders.map((x) => ((x.id || x.name) === (cleaned.id || cleaned.name) ? cleaned : x))
      : [...leaders, cleaned];
    onLeadersChange(next);
    setEditing(null);
    showToast(exists ? 'Leader profile updated.' : 'New leader added.');
  };

  return (
    <div className="mt-6 arch-card rounded-sm p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6E0EC]">
        <div>
          <h2 className="text-[18px] font-bold text-[#081C38]">Leadership Team ({leaders.length})</h2>
          <p className="mt-1 text-[13px] text-[#475569]">
            Add, edit, delete, reorder, or upload portraits for senior team profiles.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              onLeadersChange(resetLeaders());
              showToast('Restored default team profiles.');
            }}
            className="btn-outline inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-[12.5px] font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Leader</span>
          </button>
        </div>
      </div>

      {editing ? (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Full Name</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Role / Title</label>
              <input
                type="text"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Key Credential Line</label>
              <input
                type="text"
                value={editing.credential}
                onChange={(e) => setEditing({ ...editing, credential: e.target.value })}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Built-in Portrait Fallback</label>
              <select
                value={editing.portraitId}
                onChange={(e) =>
                  setEditing({ ...editing, portraitId: e.target.value as RealPortraitId })
                }
                className={INPUT_CLS}
              >
                {PORTRAIT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-9">
              <label className={LABEL_CLS}>Custom Portrait URL (optional)</label>
              <input
                type="text"
                value={editing.customImageUrl || ''}
                onChange={(e) => setEditing({ ...editing, customImageUrl: e.target.value })}
                placeholder="Paste image URL or upload file"
                className={INPUT_CLS}
              />
            </div>
            <div className="md:col-span-3">
              <label className="btn-outline w-full inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold cursor-pointer">
                <Upload className="w-4 h-4 text-[#0F4C9C]" />
                <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPhoto}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className={LABEL_CLS}>Short Bio (shown on card)</label>
            <textarea
              rows={2}
              value={editing.bio}
              onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
              className={INPUT_CLS}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLS}>Specialties (comma separated)</label>
              <input
                type="text"
                value={specText}
                onChange={(e) => setSpecText(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Credentials List (one per line)</label>
              <textarea
                rows={3}
                value={credsText}
                onChange={(e) => setCredsText(e.target.value)}
                className={INPUT_CLS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLS}>Full Profile Bio (separate paragraphs with a blank line)</label>
            <textarea
              rows={5}
              value={bioParagraphsText}
              onChange={(e) => setBioParagraphsText(e.target.value)}
              className={INPUT_CLS}
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn-outline rounded-sm px-4 py-2 text-[13px] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary inline-flex items-center gap-1.5 rounded-sm px-5 py-2 text-[13px] font-semibold cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Profile</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {leaders.map((leader, idx) => (
            <div
              key={leader.id || leader.name}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#D6E0EC] bg-[#F8FAFC] p-4 rounded-sm"
            >
              <div className="min-w-0">
                <div className="font-bold text-[#081C38] text-[15px]">{leader.name}</div>
                <div className="text-[12.5px] text-[#475569]">{leader.role} · {leader.credential}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onLeadersChange(moveItem(leaders, idx, -1))}
                  disabled={idx === 0}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onLeadersChange(moveItem(leaders, idx, 1))}
                  disabled={idx === leaders.length - 1}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#334155] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(leader)}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-[#0F4C9C] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLeadersChange(
                      leaders.filter((x) => (x.id || x.name) !== (leader.id || leader.name))
                    );
                    showToast('Leader profile deleted.');
                  }}
                  className="p-2 border border-[#CBD5E1] bg-white rounded-sm text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
