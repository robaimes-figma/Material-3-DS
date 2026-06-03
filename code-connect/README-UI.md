# Code Connect UI library (path-only mappings)

Second Figma file for comparing **Code Connect UI** (file paths in Dev Mode) vs **Code Connect CLI** (dynamic `.figma.ts` templates).

| Library | File key | Figma | Mapping type |
|---------|----------|-------|----------------|
| CLI (templates) | `ZafHkexL0Zdnw1CqMnEt6v` | [Material 3 Design Kit](https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit) | Parserless templates via `npm run code-connect:publish` |
| UI (paths) | `TUdw6UJbZ9AEwvLxBDOSdI` | [Material 3 Design Kit Code Connect UI](https://www.figma.com/design/TUdw6UJbZ9AEwvLxBDOSdI/Material-3-Design-Kit-Code-Connect-UI) | Path-only via `npm run code-connect:publish:ui` |

Node IDs match `component-map.json` (same structure as the CLI file copy).

## 1. Publish components in Figma (required)

Code Connect only attaches to **published** library components. In the UI file:

1. Open the **Components** pages (not only Getting started).
2. Select component sets (Button, Chip, Text field, …).
3. **Assets** panel → **Publish** → publish to **Material 3 Design Kit Code Connect UI**.

Until this is done, API/MCP returns `Published component not found`.

## 2. Apply path-only mappings from the repo

```bash
export FIGMA_ACCESS_TOKEN=your_token   # Code Connect scope

npm run code-connect:publish:ui:export   # optional: regenerate payloads
npm run code-connect:publish:ui          # POST 65 React + SwiftUI path mappings
```

Mappings point at the same sources as the CLI library, for example:

- React: `packages/react/src/components/Button/Button.tsx`
- SwiftUI: `packages/swift/Sources/Material3DS/Components/M3Button.swift`

No `template` field is sent — Dev Mode shows **links to source files**, not generated snippets.

## 3. Verify in Dev Mode

1. Enable the **Material 3 Design Kit Code Connect UI** library in a test file.
2. Place a **published** Button instance.
3. Dev Mode → Inspect → choose **React** or **SwiftUI**.
4. Expect a path to `Button.tsx` / `M3Button.swift`, not dynamic JSX/Swift from props.

Compare with the CLI file, where the same instance should show template-driven snippets.

## MCP alternative

With Figma MCP in Cursor, after components are published:

> Publish all mappings from `code-connect/ui-publish-payload-1.json` through `ui-publish-payload-6.json` using `send_code_connect_mappings` (no `template` field).

Payloads are gitignored; regenerate with `npm run code-connect:publish:ui:export`.
