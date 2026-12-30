/*
 * The knowledge graph of the atlas (docs/ARCHITECTURE.md, sections 6 and 7).
 * Reads the front matter of every page in site.yml, checks the typed relationships, and writes graph.json:
 * every page as a node, every typed relationship and every link as an edge. One file for an AI or a visualisation.
 *
 * It reads YAML with the sjabloon's own reader, so the graph and the site read pages the same way.
 *
 * Usage: node scripts/graph.mjs [path to the sjabloon]    default ../sjabloon; exits 1 on any error
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ATLAS = join(dirname(fileURLToPath(import.meta.url)), '..');
const SJABLOON = resolve(ATLAS, process.argv[2] || '../sjabloon');
const YAML_READER = join(SJABLOON, 'js/bron/yaml.js');
if (!existsSync(YAML_READER)) {
  console.error(`The sjabloon is not at ${SJABLOON}. Pass its path: node scripts/graph.mjs <path to the sjabloon>`);
  process.exit(1);
}
const context = vm.createContext({});
vm.runInContext(readFileSync(YAML_READER, 'utf8'), context, { filename: YAML_READER });
const leesYaml = vm.runInContext('leesYaml', context);

/* The vocabulary: one scale for every connection (section 7) and the page types (section 6). */
const RUNGS = ['resemblance', 'structural-analogy', 'functional-correspondence', 'mathematical-correspondence', 'shared-mechanism'];
const STATUSES = ['proposed', 'supported', 'tested', 'contested'];
const STRENGTHS = ['primary', 'strong', 'weak'];
const LEVELS = ['0', '1a', '1b', '2', '3', '5', '8', '13'];               // depth: the eight stages (section 3)
const COILS = [0, 1, 2, 3, 5];                                               // the five groups of worlds (section 4)
const STAGES = ['intent', 'direction', 'field', 'tensions', 'dances', 'functions', 'governance', 'flourishing'];   // section 13
const READING_STATES = ['source', 'confirmed', 'imputed', 'blank', 'inconsistent'];
const TYPES = ['orientation', 'layer', 'world', 'field', 'topic', 'concept', 'phenomenon', 'investigation', 'pattern', 'principle', 'law', 'matrix'];

const errors = [];
const fail = (where, text) => errors.push(`${where}: ${text}`);
const oneOf = (where, name, value, allowed) => {
  if (!allowed.includes(value)) fail(where, `${name} "${value}" is not one of ${allowed.join(', ')}.`);
};

const site = leesYaml(readFileSync(join(ATLAS, 'site.yml'), 'utf8'), 'site.yml');
const ids = new Set(site.paginas);

/* A .matrix block: its table (first row and first column are headers) and its ### Row · Column sections. */
function readMatrix(body) {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex(l => /^<!--.*\s\.matrix\b/.test(l));
  if (start < 0) return null;
  let end = lines.findIndex((l, i) => i > start + 1 && (/^<!--.*\s\.\w+/.test(l) || /^#{1,2} /.test(l)) && lines.slice(start + 1, i).some(k => /^## /.test(k)));
  if (end < 0) end = lines.length;
  const block = lines.slice(start, end);
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  const table = block.filter(l => l.trim().startsWith('|')).filter(l => !/^\|[\s:|-]+\|$/.test(l.trim()));
  if (!table.length) return { rows: [], columns: [], sections: [] };
  const columns = cells(table[0]).slice(1), rows = table.slice(1).map(l => cells(l)[0]);
  const sections = block.map(l => /^### (.+?) · (.+?)\s*$/.exec(l)).filter(Boolean).map(m => [m[1].trim(), m[2].trim()]);
  return { rows, columns, sections };
}

/* Each page: its front matter (the data) and its body (the presentation). */
const pages = site.paginas.map(id => {
  const file = join(ATLAS, 'paginas', `${id}.md`);
  if (!existsSync(file)) { fail(`paginas/${id}.md`, 'is listed in site.yml but does not exist.'); return { id, front: {}, body: '' }; }
  const text = readFileSync(file, 'utf8');
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  return { id, front: m ? leesYaml(m[1], `paginas/${id}.md`) : {}, body: m ? text.slice(m[0].length) : text };
});

const nodes = [], edges = [], readings = [];
for (const { id, front, body } of pages) {
  const where = `paginas/${id}.md`;
  const { titel, type, world, level, coil, step, spine, status, by, fields, blueprint } = front;
  if (type) oneOf(where, 'type', type, TYPES);
  if (world && !ids.has(world)) fail(where, `world "${world}" is not a page.`);
  if (world && spine && spine[0] !== world) fail(where, `spine starts with "${spine[0]}", not with its world "${world}".`);
  /* The second step of a spine is a field, and the world must list it: hierarchy and world page agree. */
  const fieldsOf = w => pages.find(p => p.id === w)?.front.fields || [];
  if (world && spine?.[1] && !fieldsOf(world).includes(spine[1])) fail(where, `spine field "${spine[1]}" is not among the fields of "${world}".`);
  if (status) oneOf(where, 'status', status, STATUSES);
  if (level != null) oneOf(where, 'level', String(level), LEVELS);
  if (type === 'world') oneOf(where, 'coil', coil, COILS);
  /* A matrix page: a stage, its dimensions in the vocabulary, and every ### Row · Column naming a pair of the table. */
  if (type === 'matrix') {
    oneOf(where, 'stage', String(front.stage), LEVELS);
    const matrix = readMatrix(body);
    if (!matrix) fail(where, 'is a matrix page without a .matrix block.');
    else {
      for (const [row, column] of matrix.sections) {
        if (!matrix.rows.includes(row) || !matrix.columns.includes(column)) fail(where, `section "${row} · ${column}" does not match a row and a column of the table.`);
      }
      const headers = [...matrix.rows, ...matrix.columns];
      if (!Array.isArray(front.dimensions) || !front.dimensions.length) fail(where, 'is a matrix page without a dimensions list.');
      (front.dimensions || []).forEach((d, i) => {
        const at = `${where}, dimension ${i + 1}`;
        if (typeof d !== 'object' || d === null) return fail(at, 'must be a block map with label, source and status.');
        if (!headers.includes(d.label)) fail(at, `"${d.label}" is not a row or column of the table.`);
        oneOf(at, 'status', d.status, STATUSES);
        if (d.status === 'proposed' && !d.by) fail(at, 'is proposed but says nothing about who proposed it (by).');
      });
    }
  }
  nodes.push(Object.fromEntries(Object.entries({ id, titel, type, world, level, coil, step, spine, fields, status, by, blueprint, stage: front.stage, dimensions: front.dimensions }).filter(([, v]) => v != null)));

  /* A typed relationship must use the vocabulary, point to a page, and be visible on the page too. */
  const typed = (list, kind, target) => (list || []).forEach((r, i) => {
    const at = `${where}, ${kind} ${i + 1}`, to = r[target];
    if (!ids.has(to)) return fail(at, `"${to}" is not a page.`);
    oneOf(at, 'rung', r.rung, RUNGS);
    oneOf(at, 'status', r.status, STATUSES);
    if (r.strength != null) oneOf(at, 'strength', r.strength, STRENGTHS);
    if (!r.by) fail(at, 'says nothing about who proposed it (by).');
    if (!body.includes(`](${to}.md)`)) fail(at, `"${to}" is in the front matter but not linked on the page.`);
    edges.push({ from: id, to, kind, ...Object.fromEntries(Object.entries(r).filter(([k]) => k !== target)) });
  });
  /* A blueprint reading (section 13): known stages, known states, an author for every imputation, and visible on the page. */
  if (front.blueprint) {
    for (const [stage, r] of Object.entries(front.blueprint)) {
      const at = `${where}, blueprint ${stage}`;
      if (!STAGES.includes(stage)) { fail(at, `"${stage}" is not one of ${STAGES.join(', ')}.`); continue; }
      if (typeof r !== 'object' || r === null) { fail(at, 'must be a block map with state and value (one-line maps are not read).'); continue; }
      oneOf(at, 'state', r.state, READING_STATES);
      if (r.state === 'imputed' && !r.by) fail(at, 'is imputed but says nothing about who proposed it (by).');
      if (r.state !== 'blank' && !r.value) fail(at, 'has no value.');
      readings.push({ page: id, stage, state: r.state });
    }
    if (!body.includes(`#${id}-blueprint`)) fail(where, `has a blueprint reading in its front matter but no #${id}-blueprint block on the page.`);
  }
  typed(front.patterns, 'exhibits', 'pattern');
  typed(front.manifestations, 'manifests', 'page');

  /* Every other link between pages: untyped, but still part of the map. */
  const typedTargets = new Set(edges.filter(e => e.from === id).map(e => e.to));
  const linked = new Set([...body.matchAll(/\]\(([\w-]+)\.md(?:#[\w-]+)?\)/g)].map(m => m[1]));
  for (const to of linked) {
    if (!ids.has(to)) fail(where, `links to "${to}.md", which is not a page.`);
    else if (to !== id && !typedTargets.has(to)) edges.push({ from: id, to, kind: 'links-to' });
  }
}

if (errors.length) {
  console.error(`The graph has ${errors.length} error${errors.length === 1 ? '' : 's'}:`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
const graph = { name: site.naam, specification: 'docs/ARCHITECTURE.md', vocabulary: { rungs: RUNGS, statuses: STATUSES, strengths: STRENGTHS, types: TYPES, levels: LEVELS, coils: COILS, stages: STAGES, readingStates: READING_STATES }, nodes, edges };
writeFileSync(join(ATLAS, 'graph.json'), JSON.stringify(graph, null, 1) + '\n');
const typedCount = edges.filter(e => e.kind !== 'links-to').length;
console.log(`The graph holds: ${nodes.length} pages, ${typedCount} typed relationships, ${edges.length - typedCount} links. Written to graph.json.`);
if (readings.length) {
  const count = state => readings.filter(r => r.state === state).length;
  const pagesRead = new Set(readings.map(r => r.page)).size;
  console.log(`Blueprint readings: ${pagesRead} page${pagesRead === 1 ? '' : 's'}; ${count('source') + count('confirmed')} filled, ${count('imputed')} imputed awaiting review, ${count('blank')} blank, ${count('inconsistent')} inconsistent.`);
}
