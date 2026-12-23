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

    if (title) document = document.replace(/<title\b[\s\S]*?<\/title>/i, "");
    if (description) {
      document = document.replace(/<meta name="description"[^>]*\/?>/i, "");
      document = document.replace(/<meta property="og:title"[^>]*\/?>/i, "");
      document = document.replace(/<meta property="og:description"[^>]*\/?>/i, "");
      document = document.replace(/<meta property="og:url"[^>]*\/?>/i, "");
    }
    if (canonical) document = document.replace(/<link rel="canonical"[^>]*\/?>/i, "");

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

  console.log(`Prerendered ${generated} sitemap routes.`);
} finally {
  console.error = originalConsoleError;
  await vite.close();
}
