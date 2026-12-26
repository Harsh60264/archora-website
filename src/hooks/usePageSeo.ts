import { useEffect } from 'react';
import {
  AFRICA_MARKET_FAQS,
  GLOBAL_SERVICES_TIER_A,
  INDIA_MARKET_FAQS,
  INDIA_TURNKEY_TIER_B,
  LEADERSHIP_TEAM,
  PROJECT_CASE_STUDIES,
  WHY_US_FAQS,
} from '../data/archoraData';
import type { JournalArticle } from '../data/archoraData';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/markets/africa'
  | '/markets/india'
  | '/facilities'
  | '/projects'
  | '/why-us'
  | '/journal'
  | '/contact'
  | '/admin';

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  label: string;
  noIndex?: boolean;
}

export const PAGE_SEO: Record<PageRoute, SeoConfig> = {
  '/': {
    title: 'ARCHORA | Healthcare Architecture & Hospital Planning | India & Africa',
    description:
      'Healthcare architecture and hospital planning for India, Africa and global markets, guided by UK NHS expertise and aligned with JCI, HTM/HBN, COHSASA and NABH.',
    keywords:
      'healthcare architecture firm, hospital architects India Africa, international hospital planning, JCI hospital design, UK NHS HTM HBN, NABH compliant hospital, ARCHORA',
    canonicalPath: '/',
    label: 'Home',
  },
  '/about': {
    title: 'About ARCHORA | Global Healthcare Architects & UK NHS Experts',
    description:
      'Meet ARCHORA’s multidisciplinary principals: Ar. Aditya Kashikar (18+ yrs UK NHS), Ar. Vivek Patil (COA), Prasad Patil, and Dr. Kalpesh Tarmale.',
    keywords:
      'about ARCHORA, Ar Aditya Kashikar UK NHS, Ar Vivek Patil hospital architect, Prasad Patil ARCHORA, Dr Kalpesh Tarmale, healthcare architecture leadership',
    canonicalPath: '/about',
    label: 'About Us',
  },
  '/services': {
    title: 'Global Hospital Architecture & India Turnkey Services | ARCHORA',
    description:
      'Two delivery models: 6 global architecture & advisory services (India, Africa & worldwide) plus 4 turnkey execution & regulatory services in India.',
    keywords:
      'hospital master planning worldwide, bankable hospital DPR, healthcare MEP design, vendor neutral medical equipment planning, BIM AoR hospital, turnkey hospital India',
    canonicalPath: '/services',
    label: 'Services',
  },
  '/markets/africa': {
    title: 'Hospital Architects for Africa, JCI, HTM & COHSASA Design | ARCHORA',
    description:
      'Hospital architects for Africa: feasibility, master planning, climate resilience and JCI, HTM and COHSASA alignment with local Architects of Record.',
    keywords:
      'hospital architect Africa, healthcare architecture Kenya Nigeria Ghana Tanzania, COHSASA SafeCare hospital design, IFC World Bank EHS hospital DPR, architect of record hospital Africa',
    canonicalPath: '/markets/africa',
    label: 'Africa Market',
  },
  '/markets/india': {
    title: 'Healthcare Architecture & Turnkey Hospitals in India | ARCHORA',
    description:
      'Day-1 NABH, NABL, NMC, AERB & Fire NOC compliant hospital design plus optional single-window turnkey execution through Archora partners across India.',
    keywords:
      'hospital architect India, turnkey hospital execution India, NABH 6th edition hospital design, NMC medical college architect, modular OT India, hospital licensing Thane Mumbai',
    canonicalPath: '/markets/india',
    label: 'India Market',
  },
  '/facilities': {
    title: '35 Clinical Facility Typologies Across 7 Verticals | ARCHORA',
    description:
      'Explore 35 healthcare facility types across hospitals, diagnostics, laboratories, fertility, medical education, primary care and specialised services.',
    keywords:
      'multispeciality hospital typology, oncology LINAC bunker design, cardiac cath lab planning, IVF lab cleanroom, NABL ISO 15189 lab, NMC medical college',
    canonicalPath: '/facilities',
    label: 'Facilities',
  },
  '/projects': {
    title: 'Selected Healthcare Projects, 300-Bed Hospital & More | ARCHORA',
    description:
      'View ARCHORA’s real commissions including the 300-bed Suresh Matre Multispecialty Hospital (Mankoli, Mumbai), plus projects in Binar, Jogeshwari & Chembur.',
    keywords:
      'Suresh Matre Multispecialty Hospital, Mankoli Mumbai hospital project, Binar MP hospital, Jogeshwari hospital redevelopment, Chembur clinic renovation, ARCHORA portfolio',
    canonicalPath: '/projects',
    label: 'Projects',
  },
  '/why-us': {
    title: 'Why ARCHORA & Hospital Cost, JCI, HTM & NABH FAQs | ARCHORA',
    description:
      'Compare specialist healthcare architects vs. generalists and review 22 practical FAQs covering hospital costs, space per bed, modular OTs, and Day-1 compliance.',
    keywords:
      'specialist hospital architect vs general architect, hospital construction cost India, JCI vs NABH vs UK HBN, modular OT cost, sq ft per bed hospital',
    canonicalPath: '/why-us',
    label: 'Why Us',
  },
  '/journal': {
    title: 'ARCHORA Journal, Hospital Planning, Compliance & OT Guides',
    description:
      'Technical guides on hospital master planning, laminar airflow modular OTs, fire safety, regulatory approvals, and healing healthcare environments.',
    keywords:
      'hospital master planning guide, modular OT NABH JCI guide, hospital fire safety NBC 2016, biophilic healing hospital design, hospital zoning guide',
    canonicalPath: '/journal',
    label: 'Journal',
  },
  '/contact': {
    title: 'Book a Project Scoping Call | ARCHORA Healthcare Architecture',
    description:
      'Schedule a 30-minute scoping review with a senior healthcare architect for global design & advisory (India, Africa, Gulf) or turnkey delivery in India.',
    keywords:
      'contact ARCHORA, book hospital scoping call, international hospital architect inquiry, Africa hospital design consultation, Thane Mumbai healthcare studio',
    canonicalPath: '/contact',
    label: 'Contact',
  },
  '/admin': {
    title: 'Admin Studio | ARCHORA CMS',
    description: 'Manage ARCHORA Journal publications, drafts, and consultation inquiries.',
    keywords: 'ARCHORA admin',
    canonicalPath: '/admin',
    label: 'Admin',
    noIndex: true,
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function buildRouteJsonLd(
  route: PageRoute,
  seo: SeoConfig,
  article?: JournalArticle
): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [];

  if (route !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.archora.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: seo.label,
          item: `https://www.archora.in${seo.canonicalPath}`,
        },
      ],
    });
  }

  if (route === '/about') {
    graph.push({
      '@type': 'AboutPage',
      name: seo.title,
      url: `https://www.archora.in${seo.canonicalPath}`,
      about: { '@id': 'https://www.archora.in/#organization' },
      mainEntity: LEADERSHIP_TEAM.map((leader) => ({
        '@type': 'Person',
        name: leader.name,
        jobTitle: leader.role,
        description: leader.bio,
        knowsAbout: leader.expertise,
        worksFor: { '@id': 'https://www.archora.in/#organization' },
      })),
    });
  }

  if (route === '/services') {
    graph.push({
      '@type': 'OfferCatalog',
      name: 'ARCHORA Global Architecture & India Turnkey Services',
      url: `https://www.archora.in${seo.canonicalPath}`,
      itemListElement: [
        ...GLOBAL_SERVICES_TIER_A.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            name: service.title,
            description: service.summary,
            provider: { '@id': 'https://www.archora.in/#organization' },
            serviceType: service.deliverables,
            areaServed: ['India', 'Africa', 'Middle East', 'Worldwide'],
          },
        })),
        ...INDIA_TURNKEY_TIER_B.map((service, index) => ({
          '@type': 'ListItem',
          position: GLOBAL_SERVICES_TIER_A.length + index + 1,
          item: {
            '@type': 'Service',
            name: service.title,
            description: service.summary,
            provider: { '@id': 'https://www.archora.in/#organization' },
            serviceType: service.deliverables,
            areaServed: 'India',
          },
        })),
      ],
    });
  }

  if (route === '/markets/africa' || route === '/markets/india') {
    const marketFaqs =
      route === '/markets/africa' ? AFRICA_MARKET_FAQS : INDIA_MARKET_FAQS;
    graph.push({
      '@type': 'FAQPage',
      mainEntity: marketFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
    });
  }

  if (route === '/projects') {
    graph.push({
      '@type': 'ItemList',
      name: 'ARCHORA Healthcare Architecture Projects',
      itemListElement: PROJECT_CASE_STUDIES.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          locationCreated: {
            '@type': 'Place',
            name: project.location,
          },
          creator: { '@id': 'https://www.archora.in/#organization' },
        },
      })),
    });
  }

  if (route === '/why-us') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: WHY_US_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (article) {
    const publishedAt = Date.parse(article.date);
    const canonicalUrl =
      article.canonicalUrl?.trim() ||
      `https://www.archora.in/journal/${article.slug || article.id}`;
    const articleImage = article.customImageUrl?.trim();
    graph.push({
      '@type': 'BlogPosting',
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      headline: article.metaTitle?.trim() || article.title,
      description: article.metaDescription?.trim() || article.excerpt,
      ...(Number.isNaN(publishedAt) ? {} : { datePublished: new Date(publishedAt).toISOString() }),
      articleSection: article.category,
      keywords: (article.metaKeywords?.length ? article.metaKeywords : article.tags).join(', '),
      image:
        articleImage?.startsWith('https://') || articleImage?.startsWith('http://')
          ? articleImage
          : 'https://www.archora.in/assets/aistudio/image_18e60564.png',
      author: article.author
        ? { '@type': 'Person', name: article.author }
        : { '@type': 'Organization', name: 'ARCHORA Editorial Desk' },
      publisher: { '@id': 'https://www.archora.in/#organization' },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function usePageSeo(route: PageRoute, article?: JournalArticle) {
  useEffect(() => {
    const pageSeo = PAGE_SEO[route] ?? PAGE_SEO['/'];
    const articleSlug = article?.slug || article?.id;
    const seo = article
      ? {
          ...pageSeo,
          title: article.metaTitle?.trim() || `${article.title} | ARCHORA Journal`,
          description: article.metaDescription?.trim() || article.excerpt,
          keywords: (article.metaKeywords?.length ? article.metaKeywords : article.tags).join(', '),
          canonicalPath: articleSlug ? `/journal/${articleSlug}` : '/journal',
          label: article.title,
        }
      : pageSeo;
    const canonicalUrl =
      article?.canonicalUrl?.trim() || `https://www.archora.in${seo.canonicalPath}`;
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta(
      'name',
      'robots',
      seo.noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:type', article ? 'article' : 'website');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:card', 'summary_large_image');

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://www.archora.in';
    upsertMeta('property', 'og:url', canonicalUrl || `${origin}${seo.canonicalPath}`);
    const customImage = article?.customImageUrl?.trim();
    const imageUrl =
      customImage?.startsWith('https://') || customImage?.startsWith('http://')
        ? customImage
        : `${origin}/assets/aistudio/image_18e60564.png`;
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertMeta('name', 'googlebot', seo.noIndex ? 'noindex, nofollow' : 'index, follow');

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const scriptId = 'archora-route-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (seo.noIndex) {
      jsonLdScript?.remove();
    } else {
      const payload = buildRouteJsonLd(route, seo, article);
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(payload);
    }
  }, [route, article]);
}
