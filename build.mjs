import {copyFile, mkdir, readFile, readdir, rm, writeFile} from "node:fs/promises";

const files = ["index.html", "estimate.html", "blog.html", "style.css", "config.js", "estimate.js", "pricing.js", "contact.js", "reboot-dubai-profile.png"];
const articles = (await readdir(new URL("./blog/", import.meta.url))).filter(file => file.endsWith(".html"));
files.push(...articles.map(file => "blog/" + file));
const directory = new URL("./dist/", import.meta.url);
const base = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
if (base && !/^https?:$/.test(base.protocol)) throw new Error("SITE_URL must be a public HTTP(S) URL.");
await mkdir(new URL("blog/", directory), {recursive: true});

function escapeMarkup(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&apos;"})[char]);
}

const pages = [];
for (const file of files) {
  const source = new URL(file, import.meta.url);
  const destination = new URL(file, directory);
  if (!base || !file.endsWith(".html")) {
    await copyFile(source, destination);
    continue;
  }
  const page = escapeMarkup(new URL(file === "index.html" ? "/" : "/" + file.replace(/\.html$/, ""), base).href);
  const logo = escapeMarkup(new URL("/reboot-dubai-profile.png", base).href);
  pages.push(page);
  const html = await readFile(source, "utf8");
  await writeFile(destination, html.replace("</head>", `<link rel="canonical" href="${page}">
<meta property="og:url" content="${page}">
<meta property="og:image" content="${logo}">
</head>`));
}
await rm(new URL("_routes.json", directory), {force: true});
const sitemap = new URL("sitemap.xml", directory);
if (base) {
  await writeFile(sitemap, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map(page => "<url><loc>" + page + "</loc></url>").join("") + "</urlset>\n");
} else {
  await rm(sitemap, {force: true});
}
await writeFile(new URL("robots.txt", directory), "User-agent: *\n" +
  (base ? "Sitemap: " + new URL("/sitemap.xml", base).href + "\n" : ""));
