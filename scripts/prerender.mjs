import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDirectory = join(projectRoot, 'public');
const distDirectory = join(projectRoot, 'dist');
const siteOrigin = 'https://www.archora.in';

function setMeta(document, attribute, name, content) {
  const matcher = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=["']${name}["'])[^>]*\\/?>`,
    'gi',
  );
  return document.replace(matcher, '').replace(
    '</head>',
    `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" />\n</head>`,
  );
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

function routeFromPath(pathname) {
  if (pathname.startsWith('/journal/')) return '/journal';
  return pathname;
}

function articleFromPath(pathname, articles) {
  if (!pathname.startsWith('/journal/')) return undefined;
  const slug = decodeURIComponent(pathname.slice('/journal/'.length));
  return articles.find((article) => article.slug === slug || article.id === slug);
}

function outputPath(pathname) {
  return pathname === '/'
    ? join(distDirectory, 'index.html')
    : join(distDirectory, ...pathname.split('/').filter(Boolean), 'index.html');
}

function routeSeo(pathname, pageSeo, article) {
  if (!article) return pageSeo;
  const slug = article.slug || article.id;
  return {
    ...pageSeo,
    title: article.metaTitle?.trim() || `${article.title} | ARCHORA Journal`,
    description: article.metaDescription?.trim() || article.excerpt,
    keywords: (article.metaKeywords?.length ? article.metaKeywords : article.tags).join(', '),
    canonicalPath: `/journal/${slug}`,
    label: article.title,
  };
}

function removeUnmatchedHomeFaqSchema(document) {
  return document.replace(
    /<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi,
    (script, json) => {
      const schema = JSON.parse(json);
      if (!Array.isArray(schema['@graph'])) return script;
      schema['@graph'] = schema['@graph'].filter((item) => item['@type'] !== 'FAQPage');
      return `<script type="application/ld+json">${escapeJsonLd(schema)}</script>`;
    },
  );
}

const sitemap = await readFile(join(publicDirectory, 'sitemap.xml'), 'utf8');
const llmsGuide = await readFile(join(publicDirectory, 'llms.txt'), 'utf8');
if (!/^#\s+\S/m.test(llmsGuide) || !/\[[^\]]+\]\(https?:\/\/[^)]+\)/.test(llmsGuide)) {
  throw new Error('public/llms.txt must contain a title and at least one Markdown link.');
}
const ardManifest = JSON.parse(
  await readFile(join(publicDirectory, '.well-known', 'ard.json'), 'utf8'),
);
if (
  ardManifest.specVersion !== '1.0' ||
  !Array.isArray(ardManifest.entries) ||
  ardManifest.entries.length === 0 ||
  ardManifest.entries.some((entry) =>
    !/^urn:air:/.test(entry.identifier) ||
    !entry.displayName ||
    !/^[\w.+-]+\/[\w.+-]+(?:\s*;.*)?$/.test(entry.type) ||
    (typeof entry.url === 'string') === (typeof entry.data === 'string') ||
    !Array.isArray(entry.representativeQueries) ||
    entry.representativeQueries.length < 2 ||
    entry.representativeQueries.length > 5
  )
) {
  throw new Error('public/.well-known/ard.json does not meet the ARD manifest requirements.');
}
const paths = [
  ...new Set(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, loc]) => new URL(loc.trim()).pathname),
  ),
];
if (paths.length === 0) {
  throw new Error('No URLs were found in public/sitemap.xml.');
}
const renderPaths = [...paths, '/admin'];

const shell = await readFile(join(distDirectory, 'index.html'), 'utf8');
const vite = await createServer({
  root: projectRoot,
  configFile: join(projectRoot, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const [{ default: App }, { PAGE_SEO, buildRouteJsonLd }, { JOURNAL_ARTICLES }] =
    await Promise.all([
      vite.ssrLoadModule('/src/App.tsx'),
      vite.ssrLoadModule('/src/hooks/usePageSeo.ts'),
      vite.ssrLoadModule('/src/data/archoraData.ts'),
    ]);
  const routeTitles = new Map();
  const routeDescriptions = new Map();
  const expectedMetadata = new Map();
  let generated = 0;

  for (const pathname of renderPaths) {
    const route = routeFromPath(pathname);
    const article = articleFromPath(pathname, JOURNAL_ARTICLES);
    if (pathname.startsWith('/journal/') && !article) {
      throw new Error(`Sitemap article does not exist in JOURNAL_ARTICLES: ${pathname}`);
    }

    const baseSeo = PAGE_SEO[route];
    if (!baseSeo) throw new Error(`No SEO configuration for route: ${pathname}`);
    const seo = routeSeo(pathname, baseSeo, article);
    const markup = renderToString(createElement(App, { initialPath: pathname }));
    const h1Count = [...markup.matchAll(/<h1(?:\s|>)/gi)].length;
    if (!baseSeo.noIndex && h1Count !== 1) {
      throw new Error(`${pathname} must render exactly one H1, received ${h1Count}.`);
    }

    const canonical = article?.canonicalUrl?.trim() || `${siteOrigin}${seo.canonicalPath}`;
    const metadata = {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      robots: baseSeo.noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      canonical,
      openGraphType: article ? 'article' : 'website',
      image: article?.customImageUrl?.startsWith('http')
        ? article.customImageUrl
        : `${siteOrigin}/assets/aistudio/image_18e60564.png`,
    };
    expectedMetadata.set(pathname, metadata);
    if (!baseSeo.noIndex && (metadata.title.length < 30 || metadata.title.length > 70)) {
      throw new Error(`${pathname} title length is ${metadata.title.length}; expected 30-70.`);
    }
    if (
      !baseSeo.noIndex &&
      (metadata.description.length < 120 || metadata.description.length > 160)
    ) {
      throw new Error(
        `${pathname} description length is ${metadata.description.length}; expected 120-160.`,
      );
    }

    const titleKey = metadata.title.toLocaleLowerCase();
    const descriptionKey = metadata.description.toLocaleLowerCase();
    if (!baseSeo.noIndex) {
      if (routeTitles.has(titleKey)) {
        throw new Error(`${pathname} duplicates the title used by ${routeTitles.get(titleKey)}.`);
      }
      if (routeDescriptions.has(descriptionKey)) {
        throw new Error(
          `${pathname} duplicates the description used by ${routeDescriptions.get(descriptionKey)}.`,
        );
      }
      routeTitles.set(titleKey, pathname);
      routeDescriptions.set(descriptionKey, pathname);
    }

    let document = removeUnmatchedHomeFaqSchema(shell);
    document = document.replace(/<title\b[\s\S]*?<\/title>/i, '');
    document = document.replace(
      '</head>',
      `<title>${escapeAttribute(metadata.title)}</title>\n</head>`,
    );
    document = document.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered-path="${escapeAttribute(pathname)}">${markup}</div>`,
    );
    document = setMeta(document, 'name', 'description', metadata.description);
    document = setMeta(document, 'name', 'keywords', metadata.keywords);
    document = setMeta(document, 'name', 'robots', metadata.robots);
    document = setMeta(document, 'name', 'googlebot', metadata.robots);
    document = setMeta(document, 'property', 'og:type', metadata.openGraphType);
    document = setMeta(document, 'property', 'og:title', metadata.title);
    document = setMeta(document, 'property', 'og:description', metadata.description);
    document = setMeta(document, 'property', 'og:url', metadata.canonical);
    document = setMeta(document, 'property', 'og:image', metadata.image);
    document = setMeta(document, 'name', 'twitter:card', 'summary_large_image');
    document = setMeta(document, 'name', 'twitter:title', metadata.title);
    document = setMeta(document, 'name', 'twitter:description', metadata.description);
    document = setMeta(document, 'name', 'twitter:image', metadata.image);
    document = document.replace(
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\/?>/gi,
      '',
    );
    document = document.replace(
      '</head>',
      `<link rel="canonical" href="${escapeAttribute(metadata.canonical)}" />\n</head>`,
    );
    if (pathname === '/') {
      document = document.replace(
        '</head>',
        '<link rel="preload" as="image" href="/assets/aistudio/image_3eb88b8a-hero.avif" type="image/avif" fetchpriority="high" />\n</head>',
      );
    }

    const routeSchema = buildRouteJsonLd(route, seo, article);
    if (routeSchema['@graph'].length > 0) {
      document = document.replace(
        '</head>',
        `<script id="archora-route-jsonld" type="application/ld+json">${escapeJsonLd(routeSchema)}</script>\n</head>`,
      );
    }

    const destination = outputPath(pathname);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, document);
    generated += 1;
  }

  console.log(`Prerendered ${generated} routes with route-specific metadata.`);
  console.log('Validated unique titles/descriptions, one H1 per page, and 120-160 character descriptions.');

  for (const pathname of renderPaths) {
    const document = await readFile(outputPath(pathname), 'utf8');
    const titleTags = [...document.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    const descriptions = [...document.matchAll(
      /<meta\b(?=[^>]*\bname="description")[^>]*>/gi,
    )];
    const canonicals = [...document.matchAll(
      /<link\b(?=[^>]*\brel="canonical")[^>]*>/gi,
    )];
    const metadata = expectedMetadata.get(pathname);
    const descriptionContent = descriptions[0]?.[0].match(/\bcontent="([^"]*)"/i)?.[1];
    const canonicalHref = canonicals[0]?.[0].match(/\bhref="([^"]*)"/i)?.[1];
    const robotsContent = document.match(
      /<meta\b(?=[^>]*\bname="robots")[^>]*\bcontent="([^"]*)"/i,
    )?.[1];
    const h1Count = [...document.matchAll(/<h1(?:\s|>)/gi)].length;
    const requiresH1 = paths.includes(pathname);
    if (
      titleTags.length !== 1 ||
      descriptions.length !== 1 ||
      canonicals.length !== 1 ||
      (requiresH1 && h1Count !== 1)
    ) {
      throw new Error(`${pathname} prerendered output has duplicate or missing SEO tags.`);
    }
    if (
      titleTags[0][1] !== escapeAttribute(metadata.title) ||
      descriptionContent !== escapeAttribute(metadata.description) ||
      canonicalHref !== escapeAttribute(metadata.canonical) ||
      robotsContent !== metadata.robots
    ) {
      throw new Error(`${pathname} prerendered output does not match its route SEO metadata.`);
    }
    const hasHeroPreload = document.includes(
      'rel="preload" as="image" href="/assets/aistudio/image_3eb88b8a-hero.avif" type="image/avif" fetchpriority="high"',
    );
    if (hasHeroPreload !== (pathname === '/')) {
      throw new Error(`${pathname} has an unexpected homepage hero image preload.`);
    }
    const schemaScripts = [...document.matchAll(
      /<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi,
    )];
    for (const [, schema] of schemaScripts) JSON.parse(schema);
    if (
      pathname.startsWith('/journal/') &&
      !schemaScripts.some(([, schema]) => schema.includes('"BlogPosting"'))
    ) {
      throw new Error(`${pathname} is missing BlogPosting structured data.`);
    }
  }
} finally {
  await vite.close();
}
