import { useEffect } from 'react';
import {
  CORE_SERVICES,
  LEADERSHIP_TEAM,
  PROJECT_CASE_STUDIES,
  WHY_US_FAQS,
} from '../data/archoraData';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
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
    title: 'ARCHORA — Healthcare Architecture & Turnkey Hospital Design',
    description:
      'Specialized healthcare architecture & turnkey hospital infrastructure in India. Day-1 NABH, NABL, NMC & AERB compliant design from feasibility to handover.',
    keywords:
      'healthcare architecture, turnkey hospital design, hospital architect India, hospital architect Thane Mumbai, NABH compliant hospital, modular OT design, ARCHORA',
    canonicalPath: '/',
    label: 'Home',
  },
  '/about': {
    title: 'About ARCHORA — Healthcare Architects & UK NHS Experts',
    description:
      'Meet ARCHORA’s leadership: Prasad Patil, Ar. Vivek Patil (COA), Ar. Aditya Kashikar (18+ yrs UK NHS), and Dr. Kalpesh Tarmale driving turnkey hospital delivery.',
    keywords:
      'about ARCHORA, Prasad Patil ARCHORA, Ar Vivek Patil, Ar Aditya Kashikar NHS, Dr Kalpesh Tarmale, hospital architecture firm Thane India',
    canonicalPath: '/#/about',
    label: 'About Us',
  },
  '/services': {
    title: '10 Hospital Design, MEP & Turnkey Services | ARCHORA',
    description:
      'Explore 10 healthcare disciplines: feasibility DPRs, clinical architecture, NABH compliance, licensing, structural, MEP, modular OTs, turnkey build & handover.',
    keywords:
      'hospital feasibility DPR, NABH design, hospital licensing India, hospital structural design, MGPS engineering, modular OT construction, turnkey hospital commissioning',
    canonicalPath: '/#/services',
    label: 'Services',
  },
  '/facilities': {
    title: '35 Healthcare Facility Types & 7 Verticals | ARCHORA',
    description:
      'Browse 35 healthcare facility types (F-01 to F-35) across Hospitals, Diagnostics, Labs, Fertility, Medical Education, Primary Care, and Specialised centres.',
    keywords:
      'multispeciality hospital design, oncology LINAC bunker, cardiac cath lab design, IVF ART Act clinic, NABL ISO 15189 lab design, NMC medical college',
    canonicalPath: '/#/facilities',
    label: 'Facilities',
  },
  '/projects': {
    title: 'Hospital Projects: Suresh Matre 300-Bed & More | ARCHORA',
    description:
      'Explore ARCHORA’s real projects including the 300-bed Suresh Matre Multispecialty Hospital in Mankoli, Mumbai, plus ongoing builds in Binar, Jogeshwari & Chembur.',
    keywords:
      'Suresh Matre Multispecialty Hospital, Mankoli Mumbai hospital project, Binar MP hospital, Jogeshwari hospital redevelopment, Chembur clinic renovation, ARCHORA projects',
    canonicalPath: '/#/projects',
    label: 'Projects',
  },
  '/why-us': {
    title: 'Why ARCHORA & Hospital Cost, NABH & OT FAQs | ARCHORA',
    description:
      'Compare specialist healthcare architects vs. generalists and explore 22 expert FAQs on hospital costs, sq ft per bed, modular OTs, and NABH 6th Edition norms.',
    keywords:
      'healthcare specialist architect vs general architect, hospital construction cost India 2025, modular OT cost India, NABH 6th edition cost, sq ft per bed hospital',
    canonicalPath: '/#/why-us',
    label: 'Why Us',
  },
  '/journal': {
    title: 'ARCHORA Journal — Hospital Design, NABH & OT Guides',
    description:
      'Practical guides on hospital master planning, laminar airflow modular OTs, NBC 2016 fire safety, hospital licensing in India, and biophilic healing design.',
    keywords:
      'hospital master planning guide, modular OT NABH guide, hospital fire safety NBC 2016, biophilic hospital design, hospital zoning India',
    canonicalPath: '/#/journal',
    label: 'Journal',
  },
  '/contact': {
    title: 'Book Free Hospital Architecture Consultation | ARCHORA',
    description:
      'Connect with ARCHORA’s Thane East studio (+91 72184 44700) for hospital feasibility, NABH master planning, or turnkey delivery across India, MENA & worldwide.',
    keywords:
      'contact ARCHORA, book hospital architect consultation, Thane East healthcare architect, hospital project inquiry India',
    canonicalPath: '/#/contact',
    label: 'Contact',
  },
  '/admin': {
    title: 'Admin Studio | ARCHORA CMS',
    description: 'Manage ARCHORA Journal publications, drafts, and consultation inquiries.',
    keywords: 'ARCHORA admin',
    canonicalPath: '/#/admin',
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

function buildRouteJsonLd(route: PageRoute, seo: SeoConfig): Record<string, unknown> {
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
      name: 'ARCHORA 10 Healthcare Architecture & Turnkey Disciplines',
      url: `https://www.archora.in${seo.canonicalPath}`,
      itemListElement: CORE_SERVICES.map((svc, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
          provider: { '@id': 'https://www.archora.in/#organization' },
          serviceType: svc.deliverables,
          areaServed: ['India', 'MENA', 'Worldwide'],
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

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function usePageSeo(route: PageRoute) {
  useEffect(() => {
    const seo = PAGE_SEO[route] ?? PAGE_SEO['/'];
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
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://www.archora.in';
    upsertMeta('property', 'og:url', `${origin}${seo.canonicalPath}`);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `https://www.archora.in${seo.canonicalPath}`);

    // Dynamic per-route JSON-LD for AEO/SEO/GEO rich results
    const scriptId = 'archora-route-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (seo.noIndex) {
      jsonLdScript?.remove();
    } else {
      const payload = buildRouteJsonLd(route, seo);
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(payload);
    }
  }, [route]);
}
