#!/usr/bin/env node
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REACT = join(ROOT, 'code-connect/react');
const SWIFT = join(ROOT, 'code-connect/swift');
mkdirSync(REACT, { recursive: true });
mkdirSync(SWIFT, { recursive: true });

const FILE = 'ZafHkexL0Zdnw1CqMnEt6v';

function nodeUrl(nodeId) {
  return `https://www.figma.com/design/${FILE}/Material-3-Design-Kit?node-id=${nodeId.replace(':', '-')}`;
}

function buttonReact(variant, nodeId, file) {
  return `// url=${nodeUrl(nodeId)}
// source=packages/react/src/components/Button/Button.tsx
// component=Button
import figma from 'figma';

const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const size = instance.getEnum('Size', {
  XSmall: 'xSmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xLarge',
});
const shape = instance.getEnum('Type', { Round: 'round', Square: 'square' });
const state = instance.getEnum('State', {
  Enabled: 'enabled', Hovered: 'hovered', Focused: 'focused', Pressed: 'pressed', Disabled: 'disabled',
});
const disabled = state === 'disabled';
const showIcon = instance.getBoolean('Show icon');
const icon = showIcon ? instance.getInstanceSwap('Icon') : null;
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;

export default {
  example: figma.code\`
    <Button variant="${variant}" size="\${size}" shape="\${shape}" \${disabled ? 'disabled' : ''}\${iconCode ? figma.code\` leadingIcon={\${iconCode}}\` : ''}>
      \${label}
    </Button>
  \`,
  imports: ['import { Button } from "@material-3-ds/react"'],
  id: 'm3-button-${variant}',
  metadata: { nestable: true },
};
`;
}

function buttonSwift(variant, nodeId, file) {
  return `// url=${nodeUrl(nodeId)}
// source=packages/swift/Sources/Material3DS/Components/M3Button.swift
// component=M3Button
import figma from 'figma';

const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const size = instance.getEnum('Size', {
  XSmall: 'xSmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xLarge',
});
const shape = instance.getEnum('Type', { Round: 'round', Square: 'square' });
const state = instance.getEnum('State', {
  Enabled: 'enabled', Hovered: 'hovered', Focused: 'focused', Pressed: 'pressed', Disabled: 'disabled',
});
const disabled = state === 'disabled';

export default {
  example: figma.swift\`
    M3Button("\${label}", variant: .${variant === 'outlined' ? 'outlined' : variant}, size: .\${size}, shapeStyle: .\${shape}, isEnabled: \${!disabled}) {
    }
  \`,
  imports: ['import Material3DS'],
  id: 'm3-button-${variant}-swift',
  metadata: { nestable: true },
};
`;
}

const buttons = [
  ['filled', '57994:2227', 'Button.filled'],
  ['tonal', '58651:11237', 'Button.tonal'],
  ['outlined', '58650:10213', 'Button.outlined'],
  ['elevated', '58650:9294', 'Button.elevated'],
  ['text', '58650:8094', 'Button.text'],
];

for (const [variant, nodeId, name] of buttons) {
  writeFileSync(join(REACT, `${name}.figma.ts`), buttonReact(variant, nodeId, name));
  writeFileSync(join(SWIFT, `${name}.figma.ts`), buttonSwift(variant, nodeId, name));
}

const reactOnly = {
  'ToggleButton.figma.ts': `// url=${nodeUrl('57994:2328')}
// source=packages/react/src/components/ToggleButton/ToggleButton.tsx
// component=ToggleButton
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
const size = instance.getEnum('Size', { XSmall: 'xSmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xLarge' });
const shape = instance.getEnum('Type', { Round: 'round', Square: 'square' });
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Pressed: 'p', Disabled: 'd' });
const disabled = state === 'd';
const showIcon = instance.getBoolean('Show icon');
const icon = showIcon ? instance.getInstanceSwap('Icon') : null;
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;
export default {
  example: figma.code\`<ToggleButton selected={\${selected}} size="\${size}" shape="\${shape}" variant="outlined" \${disabled ? 'disabled' : ''}\${iconCode ? figma.code\` leadingIcon={\${iconCode}}\` : ''}>\${label}</ToggleButton>\`,
  imports: ['import { ToggleButton } from "@material-3-ds/react"'],
  id: 'm3-toggle-button',
  metadata: { nestable: true },
};`,

  'IconButton.figma.ts': `// url=${nodeUrl('57994:10081')}
// source=packages/react/src/components/IconButton/IconButton.tsx
// component=IconButton
import figma from 'figma';
const instance = figma.selectedInstance;
const size = instance.getEnum('Size', { XSmall: 'xSmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xLarge' });
const shape = instance.getEnum('Type', { Round: 'round', Square: 'square' });
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Pressed: 'p', Disabled: 'd' });
const disabled = state === 'd';
const icon = instance.getInstanceSwap('Icon');
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;
export default {
  example: figma.code\`<IconButton variant="standard" size="\${size}" icon={\${iconCode}} aria-label="Action" \${disabled ? 'disabled' : ''} />\`,
  imports: ['import { IconButton } from "@material-3-ds/react"'],
  id: 'm3-icon-button',
  metadata: { nestable: true },
};`,

  'IconButton.toggable.figma.ts': `// url=${nodeUrl('57994:10368')}
// source=packages/react/src/components/IconButton/IconButton.tsx
// component=IconButton
import figma from 'figma';
const instance = figma.selectedInstance;
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
const size = instance.getEnum('Size', { XSmall: 'xSmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xLarge' });
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Pressed: 'p', Disabled: 'd' });
const disabled = state === 'd';
const icon = instance.getInstanceSwap('Icon');
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;
export default {
  example: figma.code\`<IconButton selected={\${selected}} variant="standard" size="\${size}" icon={\${iconCode}} aria-label="Toggle" \${disabled ? 'disabled' : ''} />\`,
  imports: ['import { IconButton } from "@material-3-ds/react"'],
  id: 'm3-icon-button-toggable',
  metadata: { nestable: true },
};`,

  'TextField.figma.ts': `// url=${nodeUrl('52798:24373')}
// source=packages/react/src/components/TextField/TextField.tsx
// component=TextField
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const placeholder = instance.getString('Placeholder text');
const supporting = instance.getBoolean('Show supporting text') ? instance.getString('Supporting text') : undefined;
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Error: 'err', Disabled: 'd' });
const error = state === 'err';
const disabled = state === 'd';
export default {
  example: figma.code\`<TextField label="\${label}" placeholder="\${placeholder}"\${supporting ? figma.code\` supportingText="\${supporting}"\` : ''}\${error ? ' error' : ''}\${disabled ? ' disabled' : ''} />\`,
  imports: ['import { TextField } from "@material-3-ds/react"'],
  id: 'm3-text-field',
  metadata: { nestable: true },
};`,

  'Chip.filter.figma.ts': `// url=${nodeUrl('53923:28270')}
// source=packages/react/src/components/Chip/Chip.tsx
// component=Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Pressed: 'p', Dragged: 'dr', Disabled: 'd' });
const disabled = state === 'd';
export default {
  example: figma.code\`<Chip variant="filter" selected={\${selected}} \${disabled ? 'disabled' : ''}>\${label}</Chip>\`,
  imports: ['import { Chip } from "@material-3-ds/react"'],
  id: 'm3-chip-filter',
  metadata: { nestable: true },
};`,

  'Card.stacked.figma.ts': `// url=${nodeUrl('52346:27573')}
// source=packages/react/src/components/Card/Card.tsx
// component=Card
import figma from 'figma';
const instance = figma.selectedInstance;
const headline = instance.findText('Headline')?.textContent ?? 'Headline';
const subhead = instance.findText('Subhead')?.textContent;
export default {
  example: figma.code\`<Card variant="elevated" layout="vertical" headline="\${headline}"\${subhead ? figma.code\` subhead="\${subhead}"\` : ''} />\`,
  imports: ['import { Card } from "@material-3-ds/react"'],
  id: 'm3-card-stacked',
  metadata: { nestable: true },
};`,

  'Dialog.figma.ts': `// url=${nodeUrl('50723:10929')}
// source=packages/react/src/components/Dialog/Dialog.tsx
// component=Dialog
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Title')?.textContent ?? instance.getString('Headline') ?? 'Dialog title';
const description = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.code\`<Dialog open title="\${title}"\${description ? figma.code\` description="\${description}"\` : ''} onClose={() => undefined} onConfirm={() => undefined} />\`,
  imports: ['import { Dialog } from "@material-3-ds/react"'],
  id: 'm3-dialog',
  metadata: { nestable: true },
};`,

  'Snackbar.figma.ts': `// url=${nodeUrl('53977:33575')}
// source=packages/react/src/components/Snackbar/Snackbar.tsx
// component=Snackbar
import figma from 'figma';
const instance = figma.selectedInstance;
const message = instance.findText('Label')?.textContent ?? instance.findText('Supporting text')?.textContent ?? 'Snackbar message';
export default {
  example: figma.code\`<Snackbar open message="\${message}" actionLabel="Undo" onAction={() => undefined} />\`,
  imports: ['import { Snackbar } from "@material-3-ds/react"'],
  id: 'm3-snackbar',
  metadata: { nestable: true },
};`,

  'Fab.figma.ts': `// url=${nodeUrl('57998:43426')}
// source=packages/react/src/components/Fab/Fab.tsx
// component=Fab
import figma from 'figma';
const instance = figma.selectedInstance;
const icon = instance.getInstanceSwap('Icon');
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;
export default {
  example: figma.code\`<Fab icon={\${iconCode}} aria-label="Create" />\`,
  imports: ['import { Fab } from "@material-3-ds/react"'],
  id: 'm3-fab',
  metadata: { nestable: true },
};`,

  'Tabs.figma.ts': `// url=${nodeUrl('54563:40023')}
// source=packages/react/src/components/Tabs/Tabs.tsx
// component=Tabs
import figma from 'figma';
export default {
  example: figma.code\`<Tabs items={[{ id: 'one', label: 'Tab 1' }, { id: 'two', label: 'Tab 2' }]} value="one" onChange={() => undefined} />\`,
  imports: ['import { Tabs } from "@material-3-ds/react"'],
  id: 'm3-tabs',
  metadata: { nestable: true },
};`,

  'SearchBar.figma.ts': `// url=${nodeUrl('52977:33813')}
// source=packages/react/src/components/SearchBar/SearchBar.tsx
// component=SearchBar
import figma from 'figma';
export default {
  example: figma.code\`<SearchBar placeholder="Search" value="" onChange={() => undefined} />\`,
  imports: ['import { SearchBar } from "@material-3-ds/react"'],
  id: 'm3-search-bar',
  metadata: { nestable: true },
};`,
};

const swiftOnly = {};
swiftOnly['ToggleButton.figma.ts'] = `// url=${nodeUrl('57994:2328')}
// source=packages/swift/Sources/Material3DS/Components/M3ToggleButton.swift
// component=M3ToggleButton
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
export default {
  example: figma.swift\`@State private var isOn = \${selected}
M3ToggleButton("\${label}", isSelected: $isOn) { }\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-toggle-button-swift',
  metadata: { nestable: true },
};`;

swiftOnly['TextField.figma.ts'] = `// url=${nodeUrl('52798:24373')}
// source=packages/swift/Sources/Material3DS/Components/M3TextField.swift
// component=M3TextField
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Error: 'err', Disabled: 'd' });
export default {
  example: figma.swift\`@State private var text = ""
M3TextField("\${label}", text: $text, isError: \${state === 'err'})\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-text-field-swift',
  metadata: { nestable: true },
};`;

swiftOnly['Chip.filter.figma.ts'] = `// url=${nodeUrl('53923:28270')}
// source=packages/swift/Sources/Material3DS/Components/M3Chip.swift
// component=M3Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
export default {
  example: figma.swift\`M3Chip("\${label}", variant: .filter, isSelected: \${selected}) { }\`,
  imports: ['import Material3DS'],
  id: 'm3-chip-filter-swift',
  metadata: { nestable: true },
};`;

swiftOnly['Fab.figma.ts'] = `// url=${nodeUrl('57998:43426')}
// source=packages/swift/Sources/Material3DS/Components/M3Fab.swift
// component=M3Fab
import figma from 'figma';
export default {
  example: figma.swift\`M3Fab(icon: Image(systemName: "plus")) { }\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-fab-swift',
  metadata: { nestable: true },
};`;

swiftOnly['Dialog.figma.ts'] = `// url=${nodeUrl('50723:10929')}
// source=packages/swift/Sources/Material3DS/Components/M3Dialog.swift
// component=M3Dialog
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Title')?.textContent ?? 'Dialog title';
const message = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.swift\`@State private var showDialog = true
M3Dialog(isPresented: $showDialog, title: "\${title}"\${message ? ', message: "' + message + '"' : ''})\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-dialog-swift',
  metadata: { nestable: true },
};`;

swiftOnly['Tabs.figma.ts'] = `// url=${nodeUrl('54563:40023')}
// source=packages/swift/Sources/Material3DS/Components/M3Tabs.swift
// component=M3Tabs
import figma from 'figma';
export default {
  example: figma.swift\`@State private var tab = "one"
M3Tabs(selection: $tab, items: [M3TabItem(id: "one", label: "Tab 1"), M3TabItem(id: "two", label: "Tab 2")])\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-tabs-swift',
  metadata: { nestable: true },
};`;

swiftOnly['ListItem.figma.ts'] = `// url=${nodeUrl('59106:13183')}
// source=packages/swift/Sources/Material3DS/Components/M3List.swift
// component=M3ListItem
import figma from 'figma';
const instance = figma.selectedInstance;
const headline = instance.findText('Headline')?.textContent ?? 'List item';
const supporting = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.swift\`M3ListItem("\${headline}"\${supporting ? ', supportingText: "' + supporting + '"' : ''})\`,
  imports: ['import Material3DS'],
  id: 'm3-list-item-swift',
  metadata: { nestable: true },
};`,

swiftOnly['TopAppBar.figma.ts'] = `// url=${nodeUrl('58114:20565')}
// source=packages/swift/Sources/Material3DS/Components/M3TopAppBar.swift
// component=M3TopAppBar
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Headline')?.textContent ?? instance.findText('Title')?.textContent ?? 'Title';
export default {
  example: figma.swift\`M3TopAppBar(title: "\${title}")\`,
  imports: ['import Material3DS'],
  id: 'm3-top-app-bar-swift',
  metadata: { nestable: true },
};`,

swiftOnly['SearchBar.figma.ts'] = `// url=${nodeUrl('52977:33813')}
// source=packages/swift/Sources/Material3DS/Components/M3SearchBar.swift
// component=M3SearchBar
import figma from 'figma';
export default {
  example: figma.swift\`@State private var query = ""
M3SearchBar(text: $query)\`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-search-bar-swift',
  metadata: { nestable: true },
};`;

for (const [name, body] of Object.entries(reactOnly)) {
  writeFileSync(join(REACT, name), body);
}
for (const [name, body] of Object.entries(swiftOnly)) {
  writeFileSync(join(SWIFT, name), body);
}

// Chip variants react
for (const [variant, nodeId] of [
  ['assist', '53923:28089'],
  ['input', '53923:27888'],
  ['suggestion', '53923:28679'],
]) {
  writeFileSync(
    join(REACT, `Chip.${variant}.figma.ts`),
    `// url=${nodeUrl(nodeId)}
// source=packages/react/src/components/Chip/Chip.tsx
// component=Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
export default {
  example: figma.code\`<Chip variant="${variant}">\${label}</Chip>\`,
  imports: ['import { Chip } from "@material-3-ds/react"'],
  id: 'm3-chip-${variant}',
  metadata: { nestable: true },
};`,
  );
  if (variant !== 'assist' || true) {
    writeFileSync(
      join(SWIFT, `Chip.${variant}.figma.ts`),
      `// url=${nodeUrl(nodeId)}
// source=packages/swift/Sources/Material3DS/Components/M3Chip.swift
// component=M3Chip
import figma from 'figma';
const label = figma.selectedInstance.getString('Label text');
export default {
  example: figma.swift\`M3Chip("\${label}", variant: .${variant}) { }\`,
  imports: ['import Material3DS'],
  id: 'm3-chip-${variant}-swift',
  metadata: { nestable: true },
};`,
    );
  }
}

console.log('Generated Code Connect templates in code-connect/react and code-connect/swift');
