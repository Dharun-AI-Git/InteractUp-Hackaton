/**
 * Builds a single self-contained HTML preview of the site:
 *   tailwind (globals.css) + inlined fonts + esbuild IIFE bundle of the real
 *   React components (with tiny shims for next/link, next/dynamic, next/navigation).
 * Output: ../interactup-preview.html (or the path passed as argv[2])
 */
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const outHtml = process.argv[2] ?? path.resolve(root, "..", "interactup-preview.html");

/* 1 — tailwind: compile the design system against the real components */
const previewCss = path.join(here, "preview.css");
execFileSync(
  "npx",
  ["tailwindcss", "-i", "src/app/globals.css", "-o", previewCss, "--content", "./src/**/*.{ts,tsx}", "--minify"],
  { cwd: root, stdio: "inherit" },
);

/* 2 — esbuild: bundle the app as one IIFE */
const nextShim = {
  name: "next-shims",
  setup(b) {
    b.onResolve({ filter: /^next\/link$/ }, () => ({ path: path.join(here, "shims/link.tsx") }));
    b.onResolve({ filter: /^next\/dynamic$/ }, () => ({ path: path.join(here, "shims/dynamic.tsx") }));
    b.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: path.join(here, "shims/navigation.ts") }));
  },
};

const bundlePath = path.join(here, "bundle.js");
await build({
  entryPoints: [path.join(here, "entry.tsx")],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  outfile: bundlePath,
  tsconfig: path.join(root, "tsconfig.json"),
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".woff2": "dataurl" },
  plugins: [nextShim],
  legalComments: "none",
  logLevel: "warning",
});

const css = fs.readFileSync(previewCss, "utf8");
const fonts = fs.existsSync(path.join(here, "fonts-inline.css"))
  ? fs.readFileSync(path.join(here, "fonts-inline.css"), "utf8")
  : "";
let js = fs.readFileSync(bundlePath, "utf8");

// inline the brand logo so the single file needs no network or sibling assets
const logoPath = path.join(root, "public/logo.png");
if (fs.existsSync(logoPath)) {
  const dataUri = `data:image/png;base64,${fs.readFileSync(logoPath).toString("base64")}`;
  js = js.split('"/logo.png"').join(JSON.stringify(dataUri));
}

const html = `<!doctype html>
<html lang="en" class="dark" suppresshydrationwarning="true">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>InteractUp — Reimagined (preview)</title>
<meta name="description" content="A 100% free, national-level youth community for public speaking, leadership, live projects and real-world exposure." />
<meta name="theme-color" content="#05060f" />
<style>${fonts}</style>
<style>:root{--font-display:'Playfair Display',Georgia,serif;--font-body:'Inter',system-ui,sans-serif}</style>
<style>${css}</style>
</head>
<body class="font-body antialiased">
<div id="root"></div>
<noscript>
  <div style="padding:2rem;font-family:system-ui;color:#eef1ff;background:#05060f;min-height:100vh">
    <h1>InteractUp — reimagined</h1>
    <p>This preview needs JavaScript (React + WebGL). Enable it, or run the full Next.js project.</p>
  </div>
</noscript>
<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(outHtml, html);
const kb = (n) => `${Math.round(n / 1024)} kB`;
console.log(`\npreview → ${outHtml}`);
console.log(`  html ${kb(html.length)}  (js ${kb(js.length)}, css ${kb(css.length)}, fonts ${kb(fonts.length)})`);
