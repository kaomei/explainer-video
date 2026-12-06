#!/usr/bin/env node
/**
 * explainer-video · scripts/build-readmes.mjs
 * Generates the high-converting, SEO-optimized 9-language README suite:
 *   README.md, README.en.md, README.zh-CN.md, README.ja.md, README.ko.md,
 *   README.fr.md, README.pt-BR.md, README.tr.md, README.id.md, README.es.md
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";
import { LOCALES, SITE_PACKS, README_PACKS } from "./i18n-packs.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const PAGES_ASSET_BASE = "https://kaomei.github.io/explainer-video";

function buildThemedPicture(darkUrl, lightUrl, alt) {
  return `<picture>\n    <source media="(prefers-color-scheme: dark)" srcset="${darkUrl}" />\n    <source media="(prefers-color-scheme: light)" srcset="${lightUrl}" />\n    <img src="${lightUrl}" width="100%" alt="${alt}" />\n  </picture>`;
}

function buildLangBar(activeLocale) {
  return LOCALES.map((l) => {
    const file = l.code === "en" ? "README.md" : `README.${l.code}.md`;
    return l.code === activeLocale ? `**${l.label}**` : `[${l.label}](${file})`;
  }).join(" · ");
}

function buildStyleGrid(stylesList, locale, galleryUrl) {
  const useZh = locale === "zh-CN";
  let html = `<table width="100%">\n`;
  for (let i = 0; i < stylesList.length; i += 2) {
    html += `  <tr>\n`;
    for (let k = i; k < i + 2; k++) {
      if (k < stylesList.length) {
        const s = stylesList[k];
        const title = useZh ? s.titleZh : s.titleEn;
        const tagline = useZh ? s.taglineZh : s.taglineEn;
        html += `    <td width="50%" valign="top">\n`;
        html += `      <a href="${galleryUrl}"><img src="${PAGES_ASSET_BASE}/cards/${s.id}.webp" width="100%" alt="${title}" /></a><br/>\n`;
        html += `      <a href="styles/${s.id}/STYLE.md"><b>${title}</b></a> <sub><code>${s.id}</code></sub><br/>\n`;
        html += `      <sub>${tagline}</sub>\n`;
        html += `    </td>\n`;
      } else {
        html += `    <td width="50%"></td>\n`;
      }
    }
    html += `  </tr>\n`;
  }
  html += `</table>\n\n`;
  return html;
}

function buildLocaleReadme(locale, styles, stations) {
  const pack = README_PACKS[locale] || README_PACKS.en;
  const sitePack = SITE_PACKS[locale] || SITE_PACKS.en;
  const useZhAssets = locale === "zh-CN";
  const assetLang = useZhAssets ? "zh" : "en";
  const galleryUrl = locale === "en" ? `${PAGES_ASSET_BASE}/` : `${PAGES_ASSET_BASE}/?lang=${locale}`;

  const featured = styles
    .filter((s) => s.featured)
    .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));

  const featuredBlock =
    featured.length > 0
      ? `${pack.featuredHeading}\n\n${pack.featuredQuote}\n\n` + buildStyleGrid(featured, locale, galleryUrl) + `---\n\n`
      : "";

  const stationJumpLinks = stations
    .map((st, idx) => {
      const label = (sitePack.stations && sitePack.stations[st.id]) || (useZhAssets ? st.titleZh : st.titleEn);
      return `**${String(idx + 1).padStart(2, "0")}** [${label}](#${st.id})`;
    })
    .join(" · ");

  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const num = String(i + 1).padStart(2, "0");
    const label = (sitePack.stations && sitePack.stations[st.id]) || (useZhAssets ? st.titleZh : st.titleEn);
    const headingText = useZhAssets ? `${st.titleZh}（${st.titleEn}）` : `${num} · ${label}`;
    stationBlocks += `### <a id="${st.id}"></a>${headingText}\n\n`;
    stationBlocks += `<p align="center">\n`;
    stationBlocks += `  <a href="${galleryUrl}#${st.id}">\n  ${buildThemedPicture(
      `${PAGES_ASSET_BASE}/readme/stations/${st.id}-${assetLang}-dark.webp`,
      `${PAGES_ASSET_BASE}/readme/stations/${st.id}-${assetLang}-light.webp`,
      `${num} · ${label}`
    )}\n  </a>\n`;
    stationBlocks += `</p>\n\n`;
    stationBlocks += buildStyleGrid(st.styles, locale, galleryUrl);
  }

  const faqBlocks = pack.faqs
    .map(([q, a], idx) => `<details${idx < 2 ? " open" : ""}>\n<summary><b>${q}</b></summary>\n\n${a}\n\n</details>`)
    .join("\n\n");

  const milestoneLines = pack.milestones
    .map(([checked, title, desc]) => `- [${checked}] **${title}** — ${desc}`)
    .join("\n");

  return `<div align="center">

${buildLangBar(locale)}

<br/>

<a href="${galleryUrl}">
  ${buildThemedPicture(
    `${PAGES_ASSET_BASE}/readme/cover-${assetLang}-dark.webp`,
    `${PAGES_ASSET_BASE}/readme/cover-${assetLang}-light.webp`,
    "Explainer Video — 100 Pure-Code 3D & Explainer Video Styles for AI Agents"
  )}
</a>

# 🎬 Explainer Video

[![GitHub Stars](https://img.shields.io/github/stars/kaomei/explainer-video?style=flat&color=f59e0b)](https://github.com/kaomei/explainer-video/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a.svg)](LICENSE)
[![Live 60fps Gallery](https://img.shields.io/badge/Live_Gallery-100_Styles_@_60fps-10b981)](${galleryUrl})
[![API Cost: $0](https://img.shields.io/badge/Image%2FVideo_API_Cost-%240-6366f1)](#faq)

${pack.heroHook}

${pack.heroSub}

<p>
  <code>${pack.heroFlow}</code><br/>
  ${pack.heroPunch}
</p>

[**${pack.nav[0]}**](${galleryUrl}) · [${pack.nav[1]}](#quick-start) · [${pack.nav[2]}](#styles) · [${pack.nav[3]}](#faq) · [${pack.nav[4]}](#roadmap) · [${pack.nav[5]}](#community)

${pack.starCta}

</div>

---

${featuredBlock}<a id="quick-start"></a>

${pack.quickHeading}

${pack.quickIntro}

${pack.step1Title}

${pack.step1Desc}

\`\`\`text
${pack.installPrompt}
\`\`\`

${pack.step2Title}

\`\`\`text
${pack.createPrompt}
\`\`\`

${pack.step3Title}

${pack.step3Desc}

\`\`\`bash
# Any GitHub repo -> 1080p Three.js Titanium MacBook launch video
npx github:kaomei/explainer-video vercel/ai

# Skyline or CLI aesthetic + both 16:9 & 9:16 + neural voiceover
npx github:kaomei/explainer-video anthropics/claude-code --style skyline --aspect both --voice

# Or render your current local project directory
npx github:kaomei/explainer-video .
\`\`\`

<details>
<summary><b>${pack.manualDetailsSummary}</b></summary>

\`\`\`bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install

# Google Antigravity (loads Skill + Explainer Studio side-pane + director agent)
agy plugin install .

# Claude Code
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video

# OpenAI Codex / Cursor
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
\`\`\`

</details>

---

<a id="styles"></a>

${pack.catalogHeading}

${pack.catalogIntro}

${stationJumpLinks}

<br/>

${stationBlocks}---

<a id="faq"></a>

${pack.faqHeading}

${faqBlocks}

---

<a id="roadmap"></a>

${pack.roadmapHeading}

${pack.roadmapIntro}

${milestoneLines}

<p align="center">
  <a href="https://star-history.com/#kaomei/explainer-video&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kaomei/explainer-video&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kaomei/explainer-video&type=Date" />
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=kaomei/explainer-video&type=Date" width="100%" />
    </picture>
  </a>
</p>

---

<a id="community"></a>

${pack.communityHeading}

${pack.sisterText}

${pack.communityLinks}

${pack.licenseHeading}

${pack.licenseText}
`;
}

export function buildReadmes() {
  const styles = loadAllStyles();
  const stations = groupByStation(styles);

  const written = [];
  for (const loc of LOCALES) {
    const content = buildLocaleReadme(loc.code, styles, stations);
    const outName = `README.${loc.code}.md`;
    fs.writeFileSync(path.join(REPO_ROOT, outName), content, "utf-8");
    written.push(outName);
    if (loc.code === "en") {
      fs.writeFileSync(path.join(REPO_ROOT, "README.md"), content, "utf-8");
      written.unshift("README.md");
    }
  }
  console.log(`Generated ${written.length} localized READMEs (${written.join(", ")}) for ${styles.length} styles.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildReadmes();
}
