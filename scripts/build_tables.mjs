#!/usr/bin/env node
// Zero-dependency table builder for awesome-short-drama-platforms.
// Reads data/projects.json and injects generated Markdown tables into
// README.md and README.en.md between marker pairs. Safe to run repeatedly.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data/projects.json'), 'utf8'));
const projects = data.projects;

const PINNED = new Set(['DramaMesh']);

function esc(value) {
  return String(value ?? '')
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
}

function stars(n) {
  return Number(n).toLocaleString('en-US');
}

function sortProjects(list) {
  return [...list].sort((a, b) => {
    const pa = PINNED.has(a.name) ? 1 : 0;
    const pb = PINNED.has(b.name) ? 1 : 0;
    if (pa !== pb) return pb - pa;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return a.name.localeCompare(b.name);
  });
}

function projectCell(p, lang) {
  const tag = PINNED.has(p.name)
    ? lang === 'zh'
      ? ' <sub>（作者自荐）</sub>'
      : ' <sub>(author\'s own project)</sub>'
    : '';
  return `[${esc(p.name)}](${p.repo})${tag}`;
}

function value(p, key, lang) {
  const text = lang === 'zh' ? p[key] : p[`${key}_en`] || p[key];
  return esc(text && String(text).trim() ? text : lang === 'zh' ? '未注明' : 'Not documented');
}

function platformTable(list, lang) {
  const zh = lang === 'zh';
  const head = zh
    ? '| 项目 | ⭐ | License | 部署 | 协作 | 模型 | 一句话 |'
    : '| Project | ⭐ | License | Deploy | Collaboration | Models | Summary |';
  const sep = '| --- | ---: | --- | --- | --- | --- | --- |';
  const rows = list.map((p) => {
    const desc = zh ? p.desc_zh : p.desc_en;
    return `| ${projectCell(p, lang)} | ${stars(p.stars)} | ${value(p, 'license', lang)} | ${value(p, 'deploy', lang)} | ${value(p, 'collab', lang)} | ${value(p, 'model', lang)} | ${esc(desc)} |`;
  });
  return [head, sep, ...rows].join('\n');
}

function simpleTable(list, lang) {
  const zh = lang === 'zh';
  const head = zh ? '| 项目 | ⭐ | License | 一句话 |' : '| Project | ⭐ | License | Summary |';
  const sep = '| --- | ---: | --- | --- |';
  const rows = list.map((p) => {
    const desc = zh ? p.desc_zh : p.desc_en;
    return `| ${projectCell(p, lang)} | ${stars(p.stars)} | ${value(p, 'license', lang)} | ${esc(desc)} |`;
  });
  return [head, sep, ...rows].join('\n');
}

function buildCategory(category, lang) {
  const list = sortProjects(projects.filter((p) => p.category === category));
  return category === 'platform' ? platformTable(list, lang) : simpleTable(list, lang);
}

const markers = [
  ['platforms-table', 'platform'],
  ['base-table', 'base'],
  ['voice-table', 'voice'],
  ['skill-table', 'skill'],
  ['list-table', 'list'],
];

function inject(markdown, lang, file) {
  let out = markdown;
  for (const [marker, category] of markers) {
    const begin = `<!-- BEGIN:${marker} -->`;
    const end = `<!-- END:${marker} -->`;
    const beginIdx = out.indexOf(begin);
    const endIdx = out.indexOf(end, beginIdx + begin.length);
    if (beginIdx === -1 || endIdx === -1) {
      throw new Error(`${file}: missing marker pair for ${marker}`);
    }
    const before = out.slice(0, beginIdx + begin.length);
    const after = out.slice(endIdx);
    const table = buildCategory(category, lang);
    out = `${before}\n${table}\n${after}`;
  }
  return out;
}

const targets = [
  { file: 'README.md', lang: 'zh' },
  { file: 'README.en.md', lang: 'en' },
];

for (const { file, lang } of targets) {
  const path = join(root, file);
  const original = readFileSync(path, 'utf8');
  const next = inject(original, lang, file);
  if (next !== original) {
    writeFileSync(path, next);
    console.log(`updated ${file}`);
  } else {
    console.log(`unchanged ${file}`);
  }
}

const counts = projects.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, {});
console.log(`projects: ${projects.length}`, counts);
