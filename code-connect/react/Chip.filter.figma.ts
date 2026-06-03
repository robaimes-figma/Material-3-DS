// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=53923-28270
// source=packages/react/src/components/Chip/Chip.tsx
// component=Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Pressed: 'p', Dragged: 'dr', Disabled: 'd' });
const disabled = state === 'd';
export default {
  example: figma.code`<Chip variant="filter" selected={${selected}} ${disabled ? 'disabled' : ''}>${label}</Chip>`,
  imports: ['import { Chip } from "@material-3-ds/react"'],
  id: 'm3-chip-filter',
  metadata: { nestable: true },
};