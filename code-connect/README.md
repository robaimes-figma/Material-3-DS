# Figma Code Connect

Parserless [Code Connect](https://www.figma.com/developers/code-connect) templates (`.figma.ts`) map published components in the [Material 3 Design Kit](https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit) to this repo’s **React** and **SwiftUI** implementations.

## Two Figma libraries

| Mode | File | Publish command |
|------|------|-----------------|
| **CLI** (dynamic snippets) | [Material 3 Design Kit](https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit) | `npm run code-connect:publish` |
| **UI** (path-only) | [Material 3 Design Kit Code Connect UI](https://www.figma.com/design/TUdw6UJbZ9AEwvLxBDOSdI/Material-3-Design-Kit-Code-Connect-UI) | `npm run code-connect:publish:ui` — see [README-UI.md](./README-UI.md) |

## Layout

| Path | Dev Mode label |
|------|----------------|
| `code-connect/react/*.figma.ts` | **React** (`@material-3-ds/react`) |
| `code-connect/swift/*.figma.ts` | **SwiftUI** (`Material3DS`) |

Figma splits some primitives into multiple component sets (e.g. `Button`, `Button - tonal`). Each set has its own template that maps to a single code API via props such as `variant`.

Node IDs and names are listed in `component-map.json`.

## Prerequisites

- Figma **Organization or Enterprise** plan (Code Connect in Dev Mode)
- Components **published** to the team library
- Figma personal access token with Code Connect scope (for CLI publish)

## Publish mappings to Figma

**Recommended:** publish parserless `.figma.ts` files with the Code Connect CLI (creates full template / `figmadoc` records):

```bash
export FIGMA_ACCESS_TOKEN=your_token   # needs Code Connect scope

npm run code-connect:publish:react
npm run code-connect:publish:swift
```

Publish scripts pass `--force` so CLI templates replace older **UI-created** (path-only) mappings.

If your first publish logged warnings like *"4 node(s) already have UI-created Code Connect mappings"*, run again (scripts already include `--force`):

```bash
npm run code-connect:publish
```

That overwrites the skipped React Button variants (tonal, text, outlined, elevated) and SwiftUI components that still had UI-only links.

**Alternative:** Figma MCP `send_code_connect_mappings` with both `template` (executable JS) and `templateDataJson` (`{"isParserless":true,...}`). See `npm run code-connect:export` for payloads.

```bash
npm run code-connect:generate   # writes code-connect/react + swift/*.figma.ts
npm run code-connect:export     # writes code-connect/mappings-export.json (gitignored)
```

In Dev Mode, open a published component instance and use the code snippet language dropdown to switch between **React** and **SwiftUI**.

### Dev Mode shows file paths but not dynamic snippets

That usually means the mapping is **path-only** (component browser / Code Connect UI link), not a **parserless template** (`figmadoc`).

| Symptom in inspect | Mapping type | Fix |
|--------------------|--------------|-----|
| Link to `packages/react/.../Button.tsx` only | Path-only (`hasTemplate: false`) | Disconnect and republish with template |
| Import + JSX/Swift snippet that updates with variants | Template (`hasTemplate: true`) | Working |

**Why republish can fail:** If a component already has a path-only mapping, MCP returns *"Component is already mapped to code"* and will not attach a template until you **disconnect** the existing mapping in Figma (select the component set → Code Connect → disconnect React/SwiftUI), then publish again.

**Verify after publish:** In Cursor, `get_code_connect_map` for the component set node (e.g. `57994:2227`) should report `hasTemplate: true` for instances when templates are stored correctly.

## Editing templates

1. Open a component in Figma → **Copy link to selection** (must include `node-id`).
2. Call Figma MCP `get_context_for_code_connect` for property names.
3. Update the matching `.figma.ts` file; keep property names exactly as returned by Figma.
4. Re-publish.

See `docs/COMPONENT-INVENTORY.md` for the Figma set → code component matrix.
