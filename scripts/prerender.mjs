import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Helmet } from "react-helmet";
import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = join(projectRoot, "public");
const distDirectory = join(projectRoot, "dist");
const staticPaths = new Set(["/healthcare-infrastructure-company-india"]);

function restoreStyleText(markup) {
  const entities = {
    amp: "&",
    quot: '"',
    "#39": "'",
    "#x27": "'",
    lt: "<",
    gt: ">",
  };
  return markup.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, start, css, end) =>
    `${start}${css.replace(/&(amp|quot|#39|#x27|lt|gt);/g, (entity, name) => entities[name])}${end}`,
  );
}

function decodeHtmlEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

const sitemap = await readFile(join(publicDirectory, "sitemap.xml"), "utf8");
const paths = [...new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, loc]) =>
  new URL(loc.trim()).pathname,
))];
if (paths.length === 0) {
  throw new Error("No URLs were found in public/sitemap.xml.");
}

const shell = await readFile(join(distDirectory, "index.html"), "utf8");
const vite = await createServer({
  root: projectRoot,
  configFile: join(projectRoot, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
const originalConsoleError = console.error;
console.error = (...args) => {
  const [message] = args;
  // React Router emits this expected SSR-only warning for its layout effect.
  if (
    typeof message === "string" &&
    message.startsWith("Warning: useLayoutEffect does nothing on the server")
  ) {
    return;
  }
  originalConsoleError(...args);
};

try {
  const { appRoutes } = await vite.ssrLoadModule("/src/app/routeConfig.tsx");
  const { createMemoryRouter, RouterProvider } = await vite.ssrLoadModule(
    "/src/app/prerenderRouter.ts",
  );
  let generated = 0;

  for (const pathname of paths) {
    if (staticPaths.has(pathname)) continue;

    const router = createMemoryRouter(appRoutes, { initialEntries: [pathname] });
    await router.initialize();
    const markup = restoreStyleText(renderToString(createElement(RouterProvider, { router })));
    router.dispose();

    if (!/<h1(?:\s|>)/i.test(markup)) {
      throw new Error(`No H1 was rendered for sitemap path: ${pathname}`);
    }

    const helmet = Helmet.renderStatic();
    const title = helmet.title.toString();
    const description = helmet.meta.toString();
    const canonical = helmet.link.toString();
    let document = shell;

    if (title) document = document.replace(/<title\b[\s\S]*?<\/title>/gi, "");
    if (description) {
      document = document.replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?>/gi, "");
      document = document.replace(/<meta\b(?=[^>]*\bproperty="og:title")[^>]*\/?>/gi, "");
      document = document.replace(/<meta\b(?=[^>]*\bproperty="og:description")[^>]*\/?>/gi, "");
      document = document.replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*\/?>/gi, "");
    }
    if (canonical) {
      document = document.replace(/<link\b(?=[^>]*\brel="canonical")[^>]*\/?>/gi, "");
    }

    const head = [title, description, canonical, helmet.script.toString()]
      .filter(Boolean)
      .join("\n");
    if (head) document = document.replace("</head>", `${head}\n</head>`);

    const safePath = pathname.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    document = document.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered-path="${safePath}">${markup}</div>`,
    );

    const outputPath = pathname === "/"
      ? join(distDirectory, "index.html")
      : join(distDirectory, ...pathname.split("/").filter(Boolean), "index.html");
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, document);
    generated += 1;
  }

  const titles = new Map();
  const descriptions = new Map();
  for (const pathname of paths) {
    const outputPath = pathname === "/"
      ? join(distDirectory, "index.html")
      : join(distDirectory, ...pathname.split("/").filter(Boolean), "index.html");
    const document = await readFile(outputPath, "utf8");
    const titleMatches = [...document.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    const descriptionMatches = [...document.matchAll(
      /<meta\b(?=[^>]*\bname="description")[^>]*>/gi,
    )];
    const h1Count = [...document.matchAll(/<h1(?:\s|>)/gi)].length;

    if (h1Count !== 1 || titleMatches.length !== 1 || descriptionMatches.length !== 1) {
      throw new Error(
        `${pathname} must contain exactly one H1, title, and meta description.`,
      );
    }

    const title = decodeHtmlEntities(titleMatches[0][1].replace(/<[^>]*>/g, "")).trim();
    const descriptionAttribute = descriptionMatches[0][0].match(/\bcontent="([^"]*)"/i);
    if (!descriptionAttribute) {
      throw new Error(`${pathname} has a meta description without content.`);
    }
    const description = decodeHtmlEntities(descriptionAttribute[1]).trim();
    if (description.length < 150) {
      throw new Error(`${pathname} meta description is only ${description.length} characters.`);
    }

    for (const [value, label, seen] of [
      [title, "title", titles],
      [description, "meta description", descriptions],
    ]) {
      const normalized = value.toLocaleLowerCase();
      const previousPath = seen.get(normalized);
      if (previousPath) {
        throw new Error(`${pathname} shares a duplicate ${label} with ${previousPath}.`);
      }
      seen.set(normalized, pathname);
    }
  }

  console.log(`Prerendered ${generated} sitemap routes.`);
  console.log(`Validated unique titles and 150+ character descriptions on ${paths.length} sitemap routes.`);
} finally {
  console.error = originalConsoleError;
  await vite.close();
}
