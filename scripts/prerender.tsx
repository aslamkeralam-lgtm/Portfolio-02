import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { createServer } from "vite";

const routes = [
  "/",
  "/case-studies",
  "/metercube",
  "/igapp",
  "/raydius",
  "/sobha",
  "/tradingapp",
  "/photo",
  "/resume",
  "/archives",
  "/comingsoon",
  "/boxiva",
];

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, "dist");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

const manifestPath = path.join(distDir, ".vite", "manifest.json");
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};

function replaceSourceAssetUrls(html: string) {
  return html.replace(/\/src\/[^"'<> )]+/gi, (sourceUrl) => {
    const decoded = decodeURIComponent(sourceUrl.replace(/^\//, ""));
    const entry = manifest[decoded];
    if (entry?.file) return `/${entry.file}`;
    if (/Tradinglogo\.png$/i.test(decoded)) return "/Tradinglogo.png";
    return sourceUrl;
  });
}

function makeBrowserGlobals(pathname: string) {
  const location = { pathname, search: "", hash: "" };
  const noop = () => {};

  (globalThis as any).window = {
    location,
    history: {
      pushState: noop,
      replaceState: noop,
    },
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: noop,
    scrollTo: noop,
    matchMedia: () => ({
      matches: false,
      addListener: noop,
      removeListener: noop,
    }),
  };
  (globalThis as any).location = location;
  (globalThis as any).document = {
    title: "",
    getElementById: () => null,
    querySelector: () => null,
    addEventListener: noop,
    removeEventListener: noop,
    body: { style: {} },
  };
}

function makeImagesEfficientInStaticMarkup(html: string) {
  return html.replace(/<img\b([^>]*)>/gi, (tag: string, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bloading=/i.test(nextAttrs)) nextAttrs += ' loading="lazy"';
    if (!/\bdecoding=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
    return `<img${nextAttrs}>`;
  });
}

function makeVisibleInStaticMarkup(html: string) {
  return html.replace(/ style="([^"]*)"/g, (_match, style: string) => {
    if (!/(^|;)\s*opacity\s*:\s*0(?:\.0)?(?:;|$)/i.test(style))
      return ` style="${style}"`;
    const cleaned = style
      .replace(/(^|;)\s*opacity\s*:\s*0(?:\.0)?\s*;?/gi, "$1")
      .replace(/^;|;$/g, "")
      .trim();
    return cleaned ? ` style="${cleaned}"` : "";
  });
}

const server = await createServer({
  root: projectRoot,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await server.ssrLoadModule("/src/app/App.tsx");

  for (const route of routes) {
    makeBrowserGlobals(route);

    const helmetContext: { helmet?: any } = {};
    let appHtml = renderToString(
      React.createElement(
        HelmetProvider,
        { context: helmetContext },
        React.createElement(App),
      ),
    );

    appHtml = replaceSourceAssetUrls(appHtml);

    let html = template
      .replace(/<title>[^<]*<\/title>/i, "")
      .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/gi, "")
      .replace(/<meta\s+property="og:[^"]+"\s+content="[^"]*"\s*\/?>/gi, "")
      .replace(/<meta\s+name="twitter:[^"]+"\s+content="[^"]*"\s*\/?>/gi, "")
      .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi, "")
      .replace(
        /<div id="root"><\/div>/,
        `<div id="root">${makeImagesEfficientInStaticMarkup(makeVisibleInStaticMarkup(appHtml))}</div>`,
      );

    const helmet = helmetContext.helmet;
    if (!helmet)
      throw new Error(`Helmet did not initialize for route ${route}`);

    const head = [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
    ].join("\n");

    html = html.replace("</head>", `${head}\n  </head>`);
    html = replaceSourceAssetUrls(html);

    const outputDir =
      route === "/" ? distDir : path.join(distDir, route.slice(1));
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, "index.html"), html);
  }
} finally {
  await server.close();
}
