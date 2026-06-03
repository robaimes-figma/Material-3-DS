# Material 3 Design System (Code)

Code implementations of the [Material 3 Design Kit](https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit) Figma file — design tokens, themes, and components for **React** (web) and **Swift** (iOS / SwiftUI).

Tokens were extracted from the Figma file’s variable collections:

| Collection | Contents |
|------------|----------|
| **M3** | Color schemes (Light / Dark + contrast & theme modes in Figma) |
| **Typescale** | Display, headline, title, body, label scales |
| **Shape** | Corner radii (`Extra-small` → `Full`) |
| **Font theme** | Brand / plain typefaces (Roboto baseline) |

## Repository structure

```
packages/
  tokens/     Shared JSON tokens + TypeScript types
  react/      @material-3-ds/react — React components + CSS variables
  swift/      Material3DS — Swift Package (SwiftUI)
apps/
  showcase/   Vite + React demo app
  storybook/  Component docs & variant matrices
```

## React

### Install & build

```bash
npm install
npm run build
npm run dev
```

Open http://localhost:5173 for the component showcase.

### Storybook

Browse every component with Figma-aligned variant matrices and a light/dark theme toolbar:

```bash
npm install
npm run storybook
```

Open http://localhost:6006. Static build: `npm run build-storybook`.

### Figma Code Connect

Parserless `.figma.ts` templates in `code-connect/react` and `code-connect/swift` map published kit components to `@material-3-ds/react` and `Material3DS`. In Dev Mode, switch the snippet label between **React** and **SwiftUI**.

```bash
npm run code-connect:generate   # regenerate templates from scripts/generate-code-connect.mjs
```

Publish mappings to Figma via the Figma MCP `send_code_connect_mappings` tool (see `code-connect/README.md`) or ask Cursor to publish `code-connect/publish-payload-*.json` batches.

### Usage

```tsx
import '@material-3-ds/react/styles.css';
import { M3ThemeProvider, Button, Typography } from '@material-3-ds/react';

function App() {
  return (
    <M3ThemeProvider mode="light">
      <Typography variant="headlineSmall">Hello M3</Typography>
      <Button variant="filled">Action</Button>
    </M3ThemeProvider>
  );
}
```

### Components (React)

See [docs/COMPONENT-INVENTORY.md](docs/COMPONENT-INVENTORY.md) for the full Figma → code mapping.

| Category | Components |
|----------|------------|
| **Actions** | `Button`, `ToggleButton`, `IconButton`, `SegmentedButton`, `SplitButton`, `ButtonGroup`, `Fab`, `FabMenu` |
| **Inputs** | `TextField`, `SearchBar`, `Checkbox`, `Switch`, `Radio`, `RadioGroup`, `Slider`, `Chip` |
| **Containment** | `Card`, `Dialog`, `ListDialog`, `BottomSheet`, `SideSheet` |
| **Navigation** | `TopAppBar`, `NavigationBar`, `NavigationRail`, `NavigationDrawer`, `Toolbar` |
| **Communication** | `Banner`, `Snackbar`, `Badge`, `Tooltip` |
| **Data display** | `List`, `ListItem`, `Tabs`, `TabPanel`, `Accordion`, `Carousel`, `Divider`, `LinearProgress`, `CircularProgress` |
| **Typography** | `Typography` (full M3 type scale) |

## Swift (iOS)

### Build

```bash
cd packages/swift
swift build
```

### Usage

Add the local package in Xcode: **File → Add Package Dependencies → Add Local…** → `packages/swift`.

```swift
import Material3DS
import SwiftUI

struct ContentView: View {
    @State private var mode: M3ThemeMode = .light

    var body: some View {
        M3Theme(mode: $mode) {
            M3Button("Filled", variant: .filled) { }
        }
    }
}
```

Preview the full gallery with `M3ShowcaseView()` in Xcode previews.

### Components (SwiftUI)

Mirrors the React inventory where noted in [docs/COMPONENT-INVENTORY.md](docs/COMPONENT-INVENTORY.md).

| Category | Views |
|----------|--------|
| **Actions** | `M3Button`, `M3ToggleButton`, `M3Chip`, `M3Fab` |
| **Inputs** | `M3TextField`, `M3SearchBar`, `M3Radio`, `M3RadioGroup`, `M3Slider` |
| **Containment** | `M3Card`, `M3Dialog`, `M3BottomSheet` |
| **Navigation** | `M3TopAppBar`, `M3NavigationBar`, `M3NavigationRail`, `M3SegmentedButton` |
| **Communication** | `M3Banner` |
| **Data display** | `M3List`, `M3ListItem`, `M3Tabs`, `M3Text` |
| **Theme** | `M3Theme`, `M3ColorScheme` |

## Figma source

- **File:** [Material 3 Design Kit](https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=11-1833)
- **Library components** (Button, Text field, Navigation, Chips, Dialogs, etc.) are published as a Figma library; this repo maps their tokens and core patterns to code.

## Extending

The Figma kit includes additional components (segmented buttons, split buttons, navigation drawer, sliders, tabs, etc.). Add new React/Swift components following the same token + `M3ThemeProvider` / `M3Theme` patterns. Re-export tokens from Figma with the `use_figma` variable export script when the kit updates.

## License

Design assets © Google / Material Design. Code in this repository is provided for implementation of the public Material 3 specification aligned with the linked Figma kit.
