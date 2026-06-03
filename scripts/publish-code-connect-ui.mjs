#!/usr/bin/env node
/**
 * Path-only Code Connect mappings (UI style — no template) for the demo library file.
 *
 * Usage:
 *   node scripts/publish-code-connect-ui.mjs --export
 *   FIGMA_ACCESS_TOKEN=... node scripts/publish-code-connect-ui.mjs --apply
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const UI_FILE_KEY = 'TUdw6UJbZ9AEwvLxBDOSdI';
const UI_FILE_NAME = 'Material-3-Design-Kit-Code-Connect-UI';
const UI_FILE_URL = `https://www.figma.com/design/${UI_FILE_KEY}/${UI_FILE_NAME}`;
const CLI_VERSION = JSON.parse(
  readFileSync(join(ROOT, 'node_modules/@figma/code-connect/package.json'), 'utf8'),
).version;

const map = JSON.parse(readFileSync(join(ROOT, 'code-connect/component-map.json'), 'utf8'));

/** @type {Record<string, string>} */
const reactSourceOverrides = {
  ListItem: 'packages/react/src/components/List/List.tsx',
};

function reactSource(componentName) {
  if (reactSourceOverrides[componentName]) return reactSourceOverrides[componentName];
  const p = join(ROOT, 'packages/react/src/components', componentName, `${componentName}.tsx`);
  if (!existsSync(p)) throw new Error(`Missing React component file for ${componentName}: ${p}`);
  return `packages/react/src/components/${componentName}/${componentName}.tsx`;
}

/** @type {Record<string, string>} */
const swiftSourceOverrides = {
  M3ListItem: 'packages/swift/Sources/Material3DS/Components/M3List.swift',
};

function swiftSource(swiftName) {
  if (swiftSourceOverrides[swiftName]) return swiftSourceOverrides[swiftName];
  const rel = `packages/swift/Sources/Material3DS/Components/${swiftName}.swift`;
  return existsSync(join(ROOT, rel)) ? rel : null;
}

function figmaNodeUrl(nodeId) {
  return `${UI_FILE_URL}?node-id=${nodeId.replace(':', '-')}`;
}

function languageForLabel(label) {
  if (label === 'SwiftUI') return 'swift';
  if (label === 'React') return 'jsx';
  return 'typescript';
}

function buildMappings() {
  const mappings = [];
  for (const row of map.components) {
    mappings.push({
      nodeId: row.nodeId,
      componentName: row.react,
      source: reactSource(row.react),
      label: 'React',
      figma: row.figma,
    });
    const swiftPath = swiftSource(row.swift);
    if (swiftPath) {
      mappings.push({
        nodeId: row.nodeId,
        componentName: row.swift,
        source: swiftPath,
        label: 'SwiftUI',
        figma: row.figma,
      });
    }
  }
  return mappings;
}

function toApiDoc({ nodeId, componentName, source, label }) {
  return {
    figmaNode: figmaNodeUrl(nodeId),
    component: componentName,
    source,
    label,
    language: languageForLabel(label),
    template: '',
    templateData: {},
    metadata: { cliVersion: CLI_VERSION },
  };
}

function exportPayloads(mappings) {
  const outDir = join(ROOT, 'code-connect');
  mkdirSync(outDir, { recursive: true });

  writeFileSync(
    join(outDir, 'component-map.ui.json'),
    JSON.stringify(
      {
        fileKey: UI_FILE_KEY,
        fileUrl: UI_FILE_URL,
        description:
          'Path-only Code Connect UI mappings (compare with CLI library ZafHkexL0Zdnw1CqMnEt6v)',
        mappingCount: mappings.length,
        components: map.components.map((c) => ({ ...c, fileKey: UI_FILE_KEY })),
      },
      null,
      2,
    ),
  );

  writeFileSync(
    join(outDir, 'ui-mappings-export.json'),
    JSON.stringify({ fileKey: UI_FILE_KEY, nodeId: '57994:2227', mappings }, null, 2),
  );

  const BATCH = 12;
  const batchCount = Math.ceil(mappings.length / BATCH);
  for (let i = 0; i < mappings.length; i += BATCH) {
    const slice = mappings.slice(i, i + BATCH);
    writeFileSync(
      join(outDir, `ui-publish-payload-${Math.floor(i / BATCH) + 1}.json`),
      JSON.stringify(
        {
          fileKey: UI_FILE_KEY,
          nodeId: '57994:2227',
          clientFrameworks: 'react,swiftui',
          clientLanguages: 'typescript,swift',
          mappings: slice.map(({ figma, ...m }) => m),
        },
        null,
        2,
      ),
    );
  }
  return batchCount;
}

async function applyViaApi(mappings) {
  const token = process.env.FIGMA_ACCESS_TOKEN;
  if (!token) {
    console.error('Set FIGMA_ACCESS_TOKEN (Code Connect scope) to apply UI mappings.');
    process.exit(1);
  }

  const docs = mappings.map(toApiDoc);
  const apiUrl = `https://api.figma.com/v1/code_connect?force=true`;
  const headers = {
    'Content-Type': 'application/json',
    'X-Figma-Token': token,
    'User-Agent': `material-3-ds-ui-publish/${CLI_VERSION}`,
  };

  const BATCH = 20;
  let published = 0;
  let failed = 0;

  for (let i = 0; i < docs.length; i += BATCH) {
    const batch = docs.slice(i, i + BATCH);
    const res = await fetch(apiUrl, { method: 'POST', headers, body: JSON.stringify(batch) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error(`Batch ${i / BATCH + 1} failed (${res.status}):`, data.err ?? data.message ?? data);
      failed += batch.length;
      continue;
    }
    const ok = data.meta?.published_nodes?.length ?? 0;
    const bad = data.meta?.failed_nodes?.length ?? 0;
    published += ok;
    failed += bad;
    if (bad) {
      for (const node of data.meta.failed_nodes) {
        console.error('  failed:', node.figmaNode, '—', node.reason);
      }
    }
  }

  console.log(`UI mappings: ${published} published, ${failed} failed (${docs.length} total).`);
  if (failed > 0) {
    console.error(
      '\nIf errors say "Published component not found", publish component sets in Figma first:\n' +
        '  Assets → Publish → Material 3 Design Kit Code Connect UI\n',
    );
    process.exit(1);
  }
}

const mappings = buildMappings();

if (process.argv.includes('--apply')) {
  await applyViaApi(mappings);
} else {
  const batchCount = exportPayloads(mappings);
  console.log(`UI file: ${UI_FILE_KEY}`);
  console.log(`Mappings: ${mappings.length} (${batchCount} MCP batches)`);
  console.log('Wrote code-connect/component-map.ui.json and ui-publish-payload-*.json');
  console.log('\nApply after publishing components in Figma:');
  console.log('  FIGMA_ACCESS_TOKEN=... npm run code-connect:publish:ui');
}
