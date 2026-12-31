#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const errors = [];
const checks = [];

function pass(message) {
  checks.push(`PASS: ${message}`);
}

function fail(message) {
  errors.push(`FAIL: ${message}`);
}

function readText(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  return fs.readFileSync(fullPath, "utf8");
}

function walkFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".open-next", "out"].includes(entry.name)) {
        continue;
      }
      results.push(...walkFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Package name === wrangler.jsonc name + keep_vars + nodejs_compat
const pkgRaw = readText("package.json");
const wranglerRaw = readText("wrangler.jsonc");
if (!pkgRaw || !wranglerRaw) {
  fail("Missing package.json or wrangler.jsonc");
} else {
  const pkg = JSON.parse(pkgRaw);
  const nameMatch = wranglerRaw.match(/"name"\s*:\s*"([^"]+)"/);
  const wranglerName = nameMatch ? nameMatch[1] : null;
  if (pkg.name && wranglerName && pkg.name === wranglerName) {
    pass(`package.json name matches wrangler.jsonc name (${pkg.name})`);
  } else {
    fail(
      `Name mismatch: package.json="${pkg.name}" vs wrangler.jsonc="${wranglerName}"`
    );
  }
  if (
    wranglerRaw.includes('"keep_vars": true') &&
    wranglerRaw.includes('"nodejs_compat"')
  ) {
    pass("wrangler.jsonc includes keep_vars: true and nodejs_compat");
  } else {
    fail("wrangler.jsonc missing keep_vars: true or nodejs_compat");
  }
}

// 2. GEO & SEO core files
const llmsTxt = readText("public/llms.txt");
if (llmsTxt && llmsTxt.trim().length > 200) {
  pass(`public/llms.txt present (${llmsTxt.trim().length} chars)`);
} else {
  fail("public/llms.txt missing or too short");
}

const sitemapTs = readText("src/app/sitemap.ts");
if (sitemapTs && sitemapTs.includes("/treatments") && sitemapTs.includes("/camps") && sitemapTs.includes("/book")) {
  pass("src/app/sitemap.ts present with core routes");
} else {
  fail("src/app/sitemap.ts missing or incomplete");
}

const robotsTs = readText("src/app/robots.ts");
if (robotsTs && robotsTs.includes("/api/") && robotsTs.includes("sitemap")) {
  pass("src/app/robots.ts present, disallows /api/, references sitemap");
} else {
  fail("src/app/robots.ts missing or incomplete");
}

const structuredDataTsx = readText("src/components/StructuredData.tsx");
if (
  structuredDataTsx &&
  structuredDataTsx.includes("application/ld+json") &&
  structuredDataTsx.includes("Dentist") &&
  structuredDataTsx.includes("Person") &&
  structuredDataTsx.includes("FAQPage")
) {
  pass("src/components/StructuredData.tsx present with Dentist, Person, and FAQPage JSON-LD");
} else {
  fail("src/components/StructuredData.tsx missing required JSON-LD types (Dentist, Person, FAQPage)");
}

// 3. Scan src/ files for process.env! assertions and missing alt tags
const srcFiles = walkFiles(path.join(rootDir, "src"), [".ts", ".tsx"]);
const envBangHits = [];
const missingAltHits = [];

for (const filePath of srcFiles) {
  const rel = path.relative(rootDir, filePath);
  const content = fs.readFileSync(filePath, "utf8");

  const envBangRegex = /process\.env\.[A-Z0-9_]+!/g;
  const envMatches = content.match(envBangRegex);
  if (envMatches) {
    envBangHits.push(`${rel}: ${envMatches.join(", ")}`);
  }

  if (filePath.endsWith(".tsx")) {
    const imgTagRegex = /<(Image|img)\b[\s\S]*?(?:\/>|>)/g;
    let match;
    while ((match = imgTagRegex.exec(content)) !== null) {
      const tag = match[0];
      if (!/\balt\s*=/.test(tag)) {
        missingAltHits.push(`${rel}: ${tag.slice(0, 80).replace(/\s+/g, " ")}...`);
      }
    }
  }
}

if (envBangHits.length === 0) {
  pass(`Zero non-null (!) assertions on process.env across ${srcFiles.length} src files`);
} else {
  fail(`Found process.env! assertions: ${envBangHits.join(" | ")}`);
}

if (missingAltHits.length === 0) {
  pass("Every <Image> and <img> element across src/ includes an explicit alt attribute");
} else {
  fail(`Images missing alt attribute: ${missingAltHits.join(" | ")}`);
}

// 4. Single <h1> check per App Router page route
const pageFiles = walkFiles(path.join(rootDir, "src/app"), ["page.tsx"]);
for (const pagePath of pageFiles) {
  const rel = path.relative(rootDir, pagePath);
  const content = fs.readFileSync(pagePath, "utf8");
  const h1Matches = content.match(/<h1\b/g) || [];

  if (rel === path.join("src", "app", "page.tsx")) {
    // Homepage delegates its single <h1> to HeroSection via HomeClient
    const heroPath = path.join(rootDir, "src/components/HeroSection.tsx");
    const heroContent = fs.existsSync(heroPath)
      ? fs.readFileSync(heroPath, "utf8")
      : "";
    const heroH1Count = (heroContent.match(/<h1\b/g) || []).length;
    const totalHomeH1 = h1Matches.length + heroH1Count;
    if (totalHomeH1 === 1) {
      pass("Route / has exactly 1 <h1> (in HeroSection.tsx)");
    } else {
      fail(`Route / expected 1 <h1>, found ${totalHomeH1} (page.tsx: ${h1Matches.length}, HeroSection.tsx: ${heroH1Count})`);
    }
  } else {
    if (h1Matches.length === 1) {
      pass(`${rel} has exactly 1 <h1>`);
    } else {
      fail(`${rel} expected 1 <h1>, found ${h1Matches.length}`);
    }
  }
}

console.log("=== SEO / GEO / Architecture Audit ===");
for (const line of checks) {
  console.log(`  [OK] ${line}`);
}
if (errors.length > 0) {
  console.error("\nAudit Failures:");
  for (const err of errors) {
    console.error(`  [ERR] ${err}`);
  }
  process.exit(1);
}

console.log(`\nAll ${checks.length} SEO/GEO checks passed.`);
