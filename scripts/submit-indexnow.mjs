import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
const sitemap = await readFile(join(publicDirectory, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, url]) =>
  url.trim().replaceAll("&amp;", "&"),
);

if (urls.length === 0) {
  throw new Error("No URLs were found in public/sitemap.xml.");
}

const hosts = new Set(urls.map((url) => new URL(url).host));
if (hosts.size !== 1 || !urls.every((url) => new URL(url).protocol === "https:")) {
  throw new Error("IndexNow requires one HTTPS host in public/sitemap.xml.");
}

const keyFiles = (await readdir(publicDirectory)).filter((name) =>
  /^[a-f0-9]{32}\.txt$/i.test(name),
);
if (keyFiles.length !== 1) {
  throw new Error(`Expected exactly one IndexNow key file; found ${keyFiles.length}.`);
}

const keyFile = keyFiles[0];
const key = basename(keyFile, ".txt");
const keyContents = (await readFile(join(publicDirectory, keyFile), "utf8")).trim();
if (keyContents !== key) {
  throw new Error("The IndexNow key file contents do not match its filename.");
}

const host = hosts.values().next().value;
const keyLocation = `https://${host}/${keyFile}`;
if (process.argv.includes("--dry-run")) {
  console.log(`Validated ${urls.length} URLs for ${host}; key file: ${keyFile}.`);
} else {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
  });

  if (response.status !== 200 && response.status !== 202) {
    const body = await response.text();
    throw new Error(`IndexNow rejected the submission (${response.status}): ${body}`);
  }

  console.log(`IndexNow accepted ${urls.length} URLs for ${host} (HTTP ${response.status}).`);
}
