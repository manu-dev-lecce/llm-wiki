import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_TYPES = new Set(['tecnologia', 'concetto', 'guida']);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Normalize a path to POSIX forward slashes for cross-platform consistency.
 * @param {string} targetPath
 * @returns {string}
 */
export function toPosixPath(targetPath) {
  return targetPath.split(path.sep).join('/');
}

/**
 * Recursively collect all Markdown files inside a directory as relative POSIX paths.
 * @param {string} dirPath
 * @param {string} [baseDir]
 * @returns {string[]}
 */
export function collectMarkdownFiles(dirPath, baseDir = dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const results = [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath, baseDir));
      continue;
    }
    if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      results.push(toPosixPath(path.relative(baseDir, fullPath)));
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function parseListItems(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) {
    return null;
  }
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) {
    return [];
  }
  return inner
    .split(',')
    .map((item) => stripQuotes(item.trim()))
    .filter(Boolean);
}

function stripQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

/**
 * Parse YAML frontmatter at the start of a Markdown document.
 * Supports scalar values, inline YAML lists (`[a, b]`), and multiline `- item` lists.
 * @param {string} content
 * @returns {{ hasFrontmatter: boolean, data: Record<string, string | string[]>, body: string, errors: string[] }}
 */
export function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { hasFrontmatter: false, data: {}, body: normalized, errors: ['Frontmatter YAML mancante'] };
  }

  const afterOpen = normalized.slice(4);
  const closeMatch = /^---\s*$/m.exec(afterOpen);
  if (!closeMatch) {
    return { hasFrontmatter: false, data: {}, body: normalized, errors: ['Frontmatter YAML non chiuso'] };
  }

  const rawBlock = afterOpen.slice(0, closeMatch.index);
  const body = afterOpen.slice(closeMatch.index + closeMatch[0].length).replace(/^\n/, '');
  const data = {};
  const errors = [];
  let currentListKey = null;

  for (const line of rawBlock.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    if (trimmed.startsWith('- ') && currentListKey) {
      data[currentListKey].push(stripQuotes(trimmed.slice(2).trim()));
      continue;
    }

    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) {
      errors.push(`Riga frontmatter non valida: "${trimmed}"`);
      currentListKey = null;
      continue;
    }

    const key = line.slice(0, colonIndex).trim();
    const rawValue = line.slice(colonIndex + 1).trim();
    currentListKey = null;

    if (!rawValue) {
      data[key] = [];
      currentListKey = key;
      continue;
    }

    const parsedList = parseListItems(rawValue);
    data[key] = parsedList !== null ? parsedList : stripQuotes(rawValue);
  }

  return { hasFrontmatter: true, data, body, errors };
}

/**
 * Strip fenced code blocks and inline code spans before scanning for wikilinks.
 * @param {string} markdown
 * @returns {string}
 */
function stripCodeFromMarkdown(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
}

/**
 * Extract unique target note names from Obsidian `[[...]]` wikilinks.
 * Supports aliases (`[[Nota|Alias]]`) and section anchors (`[[Nota#Sezione]]`).
 * @param {string} markdown
 * @returns {string[]}
 */
export function extractWikilinks(markdown) {
  const cleaned = stripCodeFromMarkdown(markdown);
  const targets = new Set();
  const pattern = /\[\[([^\]]+)\]\]/g;

  for (const match of cleaned.matchAll(pattern)) {
    const rawTarget = match[1].split('|')[0].split('#')[0].trim();
    if (rawTarget) {
      targets.add(rawTarget);
    }
  }
  return [...targets];
}

function loadWikiNotes(rootDir) {
  const wikiDir = path.join(rootDir, 'wiki');
  const relativeFiles = collectMarkdownFiles(wikiDir);
  return relativeFiles.map((relPath) => {
    const fullPath = path.join(wikiDir, relPath);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = parseFrontmatter(content);
    const baseName = path.posix.basename(relPath, '.md');
    const links = extractWikilinks(parsed.body);
    return {
      relPath: `wiki/${relPath}`,
      baseName,
      content,
      parsed,
      links,
    };
  });
}

function validateNoteMetadata(note, rootDir, errors) {
  const { data, errors: parseErrors } = note.parsed;
  for (const err of parseErrors) {
    errors.push(`${note.relPath}: ${err}`);
  }
  if (parseErrors.length > 0) {
    return;
  }

  if (typeof data.title !== 'string' || !data.title.trim()) {
    errors.push(`${note.relPath}: campo "title" mancante o vuoto`);
  }
  if (typeof data.type !== 'string' || !ALLOWED_TYPES.has(data.type)) {
    errors.push(`${note.relPath}: campo "type" non valido ("${data.type ?? ''}")`);
  }
  if (typeof data.date !== 'string' || !DATE_PATTERN.test(data.date)) {
    errors.push(`${note.relPath}: campo "date" non valido (atteso YYYY-MM-DD)`);
  }
  if (!Array.isArray(data.tags) || data.tags.length === 0) {
    errors.push(`${note.relPath}: campo "tags" deve essere una lista non vuota`);
  }

  if (data.type === 'tecnologia') {
    if (!Array.isArray(data.sources) || data.sources.length === 0) {
      errors.push(`${note.relPath}: le note di tipo "tecnologia" richiedono almeno una voce in "sources"`);
      return;
    }
  }

  if (Array.isArray(data.sources)) {
    for (const sourcePath of data.sources) {
      const resolved = path.join(rootDir, sourcePath);
      if (!fs.existsSync(resolved)) {
        errors.push(`${note.relPath}: fonte dichiarata non trovata -> ${sourcePath}`);
      }
    }
  }
}

/**
 * Validate structural integrity, frontmatter, wikilinks, index alignment, and source coverage.
 * @param {string} rootDir
 * @returns {{ errors: string[], warnings: string[], summary: object }}
 */
export function lintVault(rootDir) {
  const errors = [];
  const warnings = [];
  const notes = loadWikiNotes(rootDir);

  if (notes.length === 0) {
    errors.push('Nessuna nota trovata in wiki/');
  }

  const notesByName = new Map();
  for (const note of notes) {
    if (notesByName.has(note.baseName)) {
      errors.push(`Nome file duplicato in wiki/: "${note.baseName}" (${notesByName.get(note.baseName).relPath} e ${note.relPath})`);
      continue;
    }
    notesByName.set(note.baseName, note);
  }

  const inboundFromWiki = new Map(notes.map((n) => [n.baseName, 0]));
  const referencedSources = new Set();

  for (const note of notes) {
    validateNoteMetadata(note, rootDir, errors);

    if (Array.isArray(note.parsed.data.sources)) {
      for (const src of note.parsed.data.sources) {
        referencedSources.add(toPosixPath(src));
      }
    }

    for (const target of note.links) {
      if (!notesByName.has(target)) {
        errors.push(`${note.relPath}: wikilink rotto [[${target}]]`);
      } else if (target !== note.baseName) {
        inboundFromWiki.set(target, (inboundFromWiki.get(target) ?? 0) + 1);
      }
    }
  }

  const indexPath = path.join(rootDir, 'index.md');
  const indexedNames = new Set();
  if (!fs.existsSync(indexPath)) {
    errors.push('File index.md mancante nella root del vault');
  } else {
    const indexContent = fs.readFileSync(indexPath, 'utf8');
    for (const target of extractWikilinks(indexContent)) {
      if (!notesByName.has(target)) {
        errors.push(`index.md: link a pagina inesistente [[${target}]]`);
      } else {
        indexedNames.add(target);
      }
    }
    for (const note of notes) {
      if (!indexedNames.has(note.baseName)) {
        errors.push(`index.md: pagina wiki non indicizzata -> [[${note.baseName}]]`);
      }
    }
  }

  for (const note of notes) {
    const wikiInbound = inboundFromWiki.get(note.baseName) ?? 0;
    if (wikiInbound === 0) {
      warnings.push(`${note.relPath}: nessun backlink da altre pagine in wiki/`);
    }
    if (wikiInbound === 0 && !indexedNames.has(note.baseName)) {
      errors.push(`${note.relPath}: pagina orfana (nessun link da wiki/ né da index.md)`);
    }
  }

  const rawStackDir = path.join(rootDir, 'raw', 'stack');
  const rawStackFiles = collectMarkdownFiles(rawStackDir).map((rel) => `raw/stack/${rel}`);
  for (const rawRel of rawStackFiles) {
    if (!referencedSources.has(rawRel)) {
      warnings.push(`Fonte curata non referenziata da alcuna nota wiki: ${rawRel}`);
    }
  }

  const schemaPath = path.join(rootDir, 'GEMINI.md');
  if (!fs.existsSync(schemaPath)) {
    warnings.push('File GEMINI.md non trovato nella root del vault');
  }

  const logPath = path.join(rootDir, 'log.md');
  if (!fs.existsSync(logPath)) {
    errors.push('File log.md mancante nella root del vault');
  } else {
    const logHeadings = fs
      .readFileSync(logPath, 'utf8')
      .split(/\r?\n/)
      .filter((line) => line.startsWith('## '));
    const logPattern = /^## \[\d{4}-\d{2}-\d{2}\] [a-z-]+ \| .+$/;
    for (const heading of logHeadings) {
      if (!logPattern.test(heading)) {
        errors.push(`log.md: intestazione non conforme al formato "## [YYYY-MM-DD] <op> | <titolo>" -> "${heading}"`);
      }
    }
    if (logHeadings.length === 0) {
      warnings.push('log.md non contiene ancora voci operative');
    }
  }

  return {
    errors,
    warnings,
    summary: {
      wikiPages: notes.length,
      rawCuratedSources: rawStackFiles.length,
      indexedPages: indexedNames.size,
      errorCount: errors.length,
      warningCount: warnings.length,
    },
  };
}

/**
 * Compute graph statistics, node counts by type, top hubs, and log metrics.
 * @param {string} rootDir
 * @returns {object}
 */
export function computeStats(rootDir) {
  const notes = loadWikiNotes(rootDir);
  const notesByName = new Set(notes.map((n) => n.baseName));
  const countsByType = { tecnologia: 0, concetto: 0, guida: 0, altro: 0 };
  const inbound = new Map(notes.map((n) => [n.baseName, 0]));
  const outbound = new Map(notes.map((n) => [n.baseName, 0]));
  let totalLinks = 0;

  for (const note of notes) {
    const type = ALLOWED_TYPES.has(note.parsed.data.type) ? note.parsed.data.type : 'altro';
    countsByType[type] += 1;

    const validLinks = note.links.filter((t) => notesByName.has(t) && t !== note.baseName);
    outbound.set(note.baseName, validLinks.length);
    totalLinks += validLinks.length;
    for (const target of validLinks) {
      inbound.set(target, (inbound.get(target) ?? 0) + 1);
    }
  }

  const topHubs = notes
    .map((n) => {
      const inDeg = inbound.get(n.baseName) ?? 0;
      const outDeg = outbound.get(n.baseName) ?? 0;
      return {
        name: n.baseName,
        type: n.parsed.data.type ?? 'altro',
        inbound: inDeg,
        outbound: outDeg,
        degree: inDeg + outDeg,
      };
    })
    .sort((a, b) => b.degree - a.degree || b.inbound - a.inbound || a.name.localeCompare(b.name))
    .slice(0, 5);

  const rawStackFiles = collectMarkdownFiles(path.join(rootDir, 'raw', 'stack'));
  const logPath = path.join(rootDir, 'log.md');
  const logEntries = fs.existsSync(logPath)
    ? fs.readFileSync(logPath, 'utf8').split(/\r?\n/).filter((l) => /^## \[/.test(l)).length
    : 0;

  return {
    wikiPages: notes.length,
    countsByType,
    rawCuratedSources: rawStackFiles.length,
    totalWikilinks: totalLinks,
    logEntries,
    topHubs,
  };
}

/**
 * Search across `wiki/` and `raw/` documents by title, tags, and content.
 * @param {string} rootDir
 * @param {string} query
 * @param {{ scope?: 'all' | 'wiki' | 'raw', limit?: number }} [options]
 * @returns {Array<{ path: string, title: string, score: number, snippets: Array<{ line: number, text: string }> }>}
 */
export function searchVault(rootDir, query, options = {}) {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return [];
  }

  const scope = options.scope ?? 'all';
  const limit = options.limit ?? 10;
  const terms = needle.split(/\s+/).filter(Boolean);
  const candidates = [];

  if (scope === 'all' || scope === 'wiki') {
    for (const rel of collectMarkdownFiles(path.join(rootDir, 'wiki'))) {
      candidates.push(`wiki/${rel}`);
    }
  }
  if (scope === 'all' || scope === 'raw') {
    for (const rel of collectMarkdownFiles(path.join(rootDir, 'raw'))) {
      candidates.push(`raw/${rel}`);
    }
  }

  const hits = [];
  for (const relPath of candidates) {
    const content = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
    const parsed = parseFrontmatter(content);
    const title = typeof parsed.data.title === 'string'
      ? parsed.data.title
      : path.posix.basename(relPath, '.md');
    const tagsText = Array.isArray(parsed.data.tags) ? parsed.data.tags.join(' ').toLowerCase() : '';
    const titleLower = title.toLowerCase();
    const lines = content.split(/\r?\n/);
    const contentLower = content.toLowerCase();

    if (!terms.every((t) => contentLower.includes(t) || titleLower.includes(t) || tagsText.includes(t))) {
      continue;
    }

    let score = 0;
    for (const term of terms) {
      if (titleLower.includes(term)) score += 10;
      if (tagsText.includes(term)) score += 6;
      const occurrences = contentLower.split(term).length - 1;
      score += Math.min(occurrences, 10);
    }

    const snippets = [];
    for (let i = 0; i < lines.length && snippets.length < 3; i += 1) {
      const lineLower = lines[i].toLowerCase();
      if (terms.some((t) => lineLower.includes(t))) {
        snippets.push({ line: i + 1, text: lines[i].trim() });
      }
    }

    hits.push({ path: relPath, title, score, snippets });
  }

  return hits
    .sort((a, b) => b.score - a.score || a.path.localeCompare(b.path))
    .slice(0, limit);
}

const GRAPH_PALETTE = {
  tecnologia: { stroke: '#38bdf8', fill: '#0c2d48', badge: '#38bdf8', label: 'Tecnologie' },
  concetto: { stroke: '#a78bfa', fill: '#261a47', badge: '#a78bfa', label: 'Concetti' },
  guida: { stroke: '#34d399', fill: '#0b3327', badge: '#34d399', label: 'Guide' },
};

function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLabel(text, maxChars = 28) {
  if (text.length <= maxChars) {
    return [text];
  }
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function layoutColumnNodes(notes, type, cx, width, height, topY, bottomY) {
  const filtered = notes
    .filter((n) => n.parsed.data.type === type)
    .sort((a, b) => a.baseName.localeCompare(b.baseName));
  const count = filtered.length;
  const step = count > 1 ? (bottomY - topY) / (count - 1) : 0;

  return filtered.map((note, idx) => ({
    name: note.baseName,
    type,
    cx,
    cy: count === 1 ? (topY + bottomY) / 2 : topY + idx * step,
    width,
    height,
    links: note.links,
  }));
}

function buildEdgePath(source, target) {
  if (source.cx === target.cx) {
    const bend = source.type === 'tecnologia' ? -155 : source.type === 'guida' ? 185 : 175;
    const xEdge = source.cx + (bend < 0 ? -source.width / 2 : source.width / 2);
    const ctrlX = source.cx + bend;
    const ctrlY = (source.cy + target.cy) / 2;
    return `M ${xEdge} ${source.cy.toFixed(1)} Q ${ctrlX} ${ctrlY.toFixed(1)} ${xEdge} ${target.cy.toFixed(1)}`;
  }

  const goingRight = target.cx > source.cx;
  const x1 = source.cx + (goingRight ? source.width / 2 : -source.width / 2);
  const x2 = target.cx + (goingRight ? -target.width / 2 : target.width / 2);
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${source.cy.toFixed(1)} C ${mx} ${source.cy.toFixed(1)}, ${mx} ${target.cy.toFixed(1)}, ${x2} ${target.cy.toFixed(1)}`;
}

/**
 * Generate a self-contained SVG visualization of the wiki knowledge graph.
 * @param {string} rootDir
 * @returns {{ svg: string, nodeCount: number, edgeCount: number }}
 */
export function buildGraphSvg(rootDir) {
  const notes = loadWikiNotes(rootDir);
  const width = 1280;
  const height = 840;

  const techNodes = layoutColumnNodes(notes, 'tecnologia', 210, 230, 42, 130, 760);
  const conceptNodes = layoutColumnNodes(notes, 'concetto', 640, 275, 48, 165, 725);
  const guideNodes = layoutColumnNodes(notes, 'guida', 1070, 290, 52, 185, 705);
  const allNodes = [...techNodes, ...conceptNodes, ...guideNodes];
  const nodeMap = new Map(allNodes.map((node) => [node.name, node]));

  const edges = [];
  for (const source of allNodes) {
    for (const targetName of source.links) {
      const target = nodeMap.get(targetName);
      if (!target || target.name === source.name) {
        continue;
      }
      edges.push({ source, target });
    }
  }

  const edgeSvg = edges
    .map(({ source, target }) => {
      const color = GRAPH_PALETTE[source.type]?.stroke ?? '#94a3b8';
      return `    <path d="${buildEdgePath(source, target)}" fill="none" stroke="${color}" stroke-width="1.35" stroke-opacity="0.34" />`;
    })
    .join('\n');

  const nodeSvg = allNodes
    .map((node) => {
      const palette = GRAPH_PALETTE[node.type];
      const x = (node.cx - node.width / 2).toFixed(1);
      const y = (node.cy - node.height / 2).toFixed(1);
      const lines = wrapLabel(node.name, node.type === 'tecnologia' ? 24 : 30);
      const textSvg = lines.length === 1
        ? `<text x="${node.cx}" y="${(node.cy + 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="600">${escapeXml(lines[0])}</text>`
        : `<text x="${node.cx}" y="${(node.cy - 4).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12" font-weight="600">${escapeXml(lines[0])}</text><text x="${node.cx}" y="${(node.cy + 12).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12" font-weight="600">${escapeXml(lines[1])}</text>`;

      return [
        `    <g>`,
        `      <rect x="${x}" y="${y}" width="${node.width}" height="${node.height}" rx="10" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="1.6" />`,
        `      ${textSvg}`,
        `    </g>`,
      ].join('\n');
    })
    .join('\n');

  const legendItems = [
    { x: 430, type: 'tecnologia', count: techNodes.length },
    { x: 605, type: 'concetto', count: conceptNodes.length },
    { x: 760, type: 'guida', count: guideNodes.length },
  ]
    .map(({ x, type, count }) => {
      const palette = GRAPH_PALETTE[type];
      return [
        `    <circle cx="${x}" cy="76" r="6" fill="${palette.badge}" />`,
        `    <text x="${x + 14}" y="80" fill="#cbd5e1" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="13">${palette.label} (${count})</text>`,
      ].join('\n');
    })
    .join('\n');

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Grafo della knowledge base">`,
    `  <rect width="${width}" height="${height}" rx="18" fill="#0f172a" />`,
    `  <text x="${width / 2}" y="42" text-anchor="middle" fill="#f8fafc" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="20" font-weight="700">Grafo della Knowledge Base — Stack Angular PA, Mappe e 3D</text>`,
    `  <g>`,
    legendItems,
    `    <text x="${width - 36}" y="814" text-anchor="end" fill="#64748b" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12">${allNodes.length} nodi · ${edges.length} collegamenti diretti</text>`,
    `  </g>`,
    `  <g>`,
    edgeSvg,
    `  </g>`,
    `  <g>`,
    nodeSvg,
    `  </g>`,
    `</svg>`,
    '',
  ].join('\n');

  return { svg, nodeCount: allNodes.length, edgeCount: edges.length };
}
