import { useState, useEffect, useCallback, useMemo } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton';
import { MasterplanModal } from './components/MasterplanModal';
import { CaseStudyModal, ArticleModal } from './components/DetailModals';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { WhyUsPage } from './pages/WhyUsPage';
import { JournalPage } from './pages/JournalPage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { ContactPage } from './pages/ContactPage';
import { MarketsPage } from './pages/MarketsPage';
import { AdminPage } from './pages/AdminPage';
import { usePageSeo, type PageRoute } from './hooks/usePageSeo';
import {
  DEFAULT_CMS_LEADERS,
  DEFAULT_CMS_SERVICES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_SITE_SETTINGS,
  loadArticles,
  saveArticles,
  loadHeroSlides,
  saveHeroSlides,
  loadSiteSettings,
  saveSiteSettings,
  loadProjects,
  saveProjects,
  loadCmsServices,
  saveCmsServices,
  loadLeaders,
  saveLeaders,
  type CmsServiceItem,
  type HeroSlide,
  type SiteSettings,
} from './lib/archoraStore';
import type {
  FacilityVertical,
  ProjectCaseStudy,
  JournalArticle,
  LeaderItem,
} from './data/archoraData';
import {
  JOURNAL_ARTICLES,
  LEADERSHIP_TEAM,
  PROJECT_CASE_STUDIES,
} from './data/archoraData';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/markets/africa',
  '/markets/india',
  '/facilities',
  '/projects',
  '/why-us',
  '/journal',
  '/contact',
  '/admin',
];

function readRoute(initialPath?: string): PageRoute {
  const raw = typeof window === 'undefined'
    ? initialPath || '/'
    : window.location.hash.replace(/^#/, '') || window.location.pathname;
  if (raw.startsWith('/journal/')) return '/journal';
  return VALID_ROUTES.includes(raw as PageRoute) ? (raw as PageRoute) : '/';
}

function readJournalSlugFromPath(initialPath?: string): string | null {
  const raw = typeof window === 'undefined'
    ? initialPath || '/'
    : window.location.hash.replace(/^#/, '') || window.location.pathname;
  if (!raw.startsWith('/journal/')) return null;
  return decodeURIComponent(raw.slice('/journal/'.length).trim()) || null;
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => readRoute(initialPath));
  const [articles, setArticles] = useState<JournalArticle[]>(JOURNAL_ARTICLES);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(PROJECT_CASE_STUDIES);
  const [services, setServices] = useState<CmsServiceItem[]>(DEFAULT_CMS_SERVICES);
  const [leaders, setLeaders] = useState<LeaderItem[]>(DEFAULT_CMS_LEADERS);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    () => readJournalSlugFromPath(initialPath)
  );
  const [inquiryVersion, setInquiryVersion] = useState(0);
  const [facilityFilter, setFacilityFilter] = useState<FacilityVertical>('All Verticals');
  const [selectedConsultationType, setSelectedConsultationType] = useState('Hospital');
  const [masterplanOpen, setMasterplanOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  // Used exclusively for live preview of unsaved drafts inside Admin Studio
  const [adminPreviewArticle, setAdminPreviewArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    const onRouteChange = () => {
      setCurrentRoute(readRoute());
      setActiveArticleSlug(readJournalSlugFromPath());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const currentJournalArticle = useMemo(() => {
    if (!activeArticleSlug) return null;
    return (
      articles.find(
        (a) => a.slug === activeArticleSlug || a.id === activeArticleSlug
      ) ?? null
    );
  }, [articles, activeArticleSlug]);

  usePageSeo(currentRoute, currentJournalArticle ?? undefined);

  useEffect(() => {
    setArticles(loadArticles());
    setHeroSlides(loadHeroSlides());
    setSiteSettings(loadSiteSettings());
    setProjects(loadProjects());
    setServices(loadCmsServices());
    setLeaders(loadLeaders());
  }, []);

  const handleArticlesChange = useCallback((next: JournalArticle[]) => {
    setArticles(next);
    saveArticles(next);
  }, []);

  const handleHeroSlidesChange = useCallback((next: HeroSlide[]) => {
    setHeroSlides(next);
    saveHeroSlides(next);
  }, []);

  const handleSiteSettingsChange = useCallback((next: SiteSettings) => {
    setSiteSettings(next);
    saveSiteSettings(next);
  }, []);

  const handleProjectsChange = useCallback((next: ProjectCaseStudy[]) => {
    setProjects(next);
    saveProjects(next);
  }, []);

  const handleServicesChange = useCallback((next: CmsServiceItem[]) => {
    setServices(next);
    saveCmsServices(next);
  }, []);

  const handleLeadersChange = useCallback((next: LeaderItem[]) => {
    setLeaders(next);
    saveLeaders(next);
  }, []);

  const navigate = useCallback((route: PageRoute, nextFacilityFilter?: FacilityVertical) => {
    if (nextFacilityFilter) {
      setFacilityFilter(nextFacilityFilter);
    }
    setActiveArticleSlug(null);
    const nextPath = route === '/' ? '/' : route;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openJournalArticle = useCallback((article: JournalArticle) => {
    const slug = article.slug?.trim() || article.id;
    const nextPath = `/journal/${encodeURIComponent(slug)}`;
    setCurrentRoute('/journal');
    setActiveArticleSlug(slug);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsultWithFacility = useCallback(
    (facilityType: string) => {
      setSelectedConsultationType(facilityType);
      navigate('/contact');
    },
    [navigate]
  );

  const pageTransitionKey =
    currentRoute === '/journal' && currentJournalArticle
      ? `/journal/${currentJournalArticle.id}`
      : currentRoute;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A] overflow-x-clip">
        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={pageTransitionKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentRoute === '/' && (
                <HomePage
                  articles={articles}
                  heroSlides={heroSlides}
                  siteSettings={siteSettings}
                  projects={projects}
                  services={services}
                  leaders={leaders}
                  onNavigate={navigate}
                  onExploreMasterplans={() => setMasterplanOpen(true)}
                  onSelectProject={setActiveProject}
                  onReadArticle={openJournalArticle}
                />
              )}

              {currentRoute === '/about' && (
                <AboutPage leaders={leaders} onNavigate={navigate} />
              )}

              {currentRoute === '/services' && (
                <ServicesPage services={services} onNavigate={navigate} />
              )}

              {currentRoute === '/markets/africa' && (
                <MarketsPage market="africa" services={services} onNavigate={navigate} />
              )}

              {currentRoute === '/markets/india' && (
                <MarketsPage market="india" services={services} onNavigate={navigate} />
              )}

              {currentRoute === '/facilities' && (
                <FacilitiesPage
                  activeVertical={facilityFilter}
                  onVerticalChange={setFacilityFilter}
                  onNavigate={navigate}
                  onInquireFacility={handleConsultWithFacility}
                />
              )}

              {currentRoute === '/projects' && (
                <ProjectsPage
                  projects={projects}
                  onNavigate={navigate}
                  onSelectProject={setActiveProject}
                  onExploreMasterplans={() => setMasterplanOpen(true)}
                />
              )}

              {currentRoute === '/why-us' && <WhyUsPage onNavigate={navigate} />}

              {currentRoute === '/journal' && !currentJournalArticle && (
                <JournalPage
                  articles={articles}
                  onNavigate={navigate}
                  onReadArticle={openJournalArticle}
                />
              )}

              {currentRoute === '/journal' && currentJournalArticle && (
                <JournalArticlePage
                  article={currentJournalArticle}
                  allArticles={articles}
                  onBackToJournal={() => navigate('/journal')}
                  onSelectArticle={openJournalArticle}
                  onNavigate={navigate}
                />
              )}

              {currentRoute === '/contact' && (
                <ContactPage
                  selectedFacilityType={selectedConsultationType}
                  settings={siteSettings}
                  onNavigate={navigate}
                  onInquirySaved={() => setInquiryVersion((v) => v + 1)}
                />
              )}

              {currentRoute === '/admin' && (
                <AdminPage
                  articles={articles}
                  onArticlesChange={handleArticlesChange}
                  heroSlides={heroSlides}
                  onHeroSlidesChange={handleHeroSlidesChange}
                  siteSettings={siteSettings}
                  onSiteSettingsChange={handleSiteSettingsChange}
                  projects={projects}
                  onProjectsChange={handleProjectsChange}
                  services={services}
                  onServicesChange={handleServicesChange}
                  leaders={leaders}
                  onLeadersChange={handleLeadersChange}
                  onNavigate={navigate}
                  onPreviewArticle={setAdminPreviewArticle}
                  inquiryVersion={inquiryVersion}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer settings={siteSettings} onNavigate={navigate} />
        <WhatsAppFloatButton />

        <MasterplanModal
          open={masterplanOpen}
          onClose={() => setMasterplanOpen(false)}
          onRequestMasterplan={handleConsultWithFacility}
        />

        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onConsult={handleConsultWithFacility}
        />

        <ArticleModal
          article={adminPreviewArticle}
          onClose={() => setAdminPreviewArticle(null)}
          onConsult={() => navigate('/contact')}
        />
      </div>
    </MotionConfig>
  );
}
