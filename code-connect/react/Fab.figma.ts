// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=57998-43426
// source=packages/react/src/components/Fab/Fab.tsx
// component=Fab
import figma from 'figma';
const instance = figma.selectedInstance;
const icon = instance.getInstanceSwap('Icon');
let iconCode;
if (icon && icon.type === 'INSTANCE') iconCode = icon.executeTemplate().example;
export default {
  example: figma.code`<Fab icon={${iconCode}} aria-label="Create" />`,
  imports: ['import { Fab } from "@material-3-ds/react"'],
  id: 'm3-fab',
  metadata: { nestable: true },
};