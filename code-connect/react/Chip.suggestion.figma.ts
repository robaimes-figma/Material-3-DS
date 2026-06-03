// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=53923-28679
// source=packages/react/src/components/Chip/Chip.tsx
// component=Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
export default {
  example: figma.code`<Chip variant="suggestion">${label}</Chip>`,
  imports: ['import { Chip } from "@material-3-ds/react"'],
  id: 'm3-chip-suggestion',
  metadata: { nestable: true },
};