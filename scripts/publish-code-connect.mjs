#!/usr/bin/env node
/**
 * Reads parserless .figma.ts templates and prints mapping payloads for Figma MCP
 * `send_code_connect_mappings`, or publishes via CLI when FIGMA_ACCESS_TOKEN is set.
 *
 * Usage:
 *   node scripts/publish-code-connect.mjs --dry-run
 *   FIGMA_ACCESS_TOKEN=... npx figma connect publish
 *   npm run code-connect:publish:react
 *   npm run code-connect:publish:swift
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const lang = process.argv.find((a) => a.startsWith('--lang='))?.split('=')[1] ?? 'all';

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.figma.ts')) out.push(p);
  }
  return out;
}

function parseMeta(source) {
  const url = source.match(/\/\/ url=(.+)/)?.[1]?.trim();
  const src = source.match(/\/\/ source=(.+)/)?.[1]?.trim();
  const component = source.match(/\/\/ component=(.+)/)?.[1]?.trim();
  const nodeId = url?.match(/node-id=([\d-]+)/)?.[1]?.replace('-', ':');
  return { url, source: src, componentName: component, nodeId };
}

function stripComments(source) {
  return source
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('//'))
    .join('\n')
    .trim();
}

function collect(folder, label) {
  const dir = join(ROOT, 'code-connect', folder);
  return walk(dir).map((file) => {
    const raw = readFileSync(file, 'utf8');
    const meta = parseMeta(raw);
    if (!meta.nodeId) throw new Error(`Missing node id in ${file}`);
    return {
      nodeId: meta.nodeId,
      componentName: meta.componentName ?? 'Component',
      source: meta.source ?? relative(ROOT, file),
      label,
      template: stripComments(raw),
      templateDataJson: JSON.stringify({ isParserless: true, nestable: true }),
      _file: relative(ROOT, file),
    };
  });
}

const mappings = [];
if (lang === 'all' || lang === 'react') mappings.push(...collect('react', 'React'));
if (lang === 'all' || lang === 'swift') mappings.push(...collect('swift', 'SwiftUI'));

if (dryRun) {
  const outPath = join(ROOT, 'code-connect/mappings-export.json');
  if (process.argv.includes('--export')) {
    writeFileSync(outPath, JSON.stringify(mappings.map(({ _file, ...m }) => m)));
    console.log(`Exported ${mappings.length} mappings to ${outPath}`);
    process.exit(0);
  }
  console.log(JSON.stringify({ count: mappings.length, mappings: mappings.map(({ _file, template, ...m }) => ({ ...m, file: _file })) }, null, 2));
  process.exit(0);
}

console.log(`Prepared ${mappings.length} Code Connect mappings.`);
console.log('Publish with: npm run code-connect:publish:react && npm run code-connect:publish:swift');
console.log('Or use the Figma MCP tool send_code_connect_mappings from Cursor.');
