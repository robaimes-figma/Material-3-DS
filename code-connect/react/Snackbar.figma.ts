// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=53977-33575
// source=packages/react/src/components/Snackbar/Snackbar.tsx
// component=Snackbar
import figma from 'figma';
const instance = figma.selectedInstance;
const message = instance.findText('Label')?.textContent ?? instance.findText('Supporting text')?.textContent ?? 'Snackbar message';
export default {
  example: figma.code`<Snackbar open message="${message}" actionLabel="Undo" onAction={() => undefined} />`,
  imports: ['import { Snackbar } from "@material-3-ds/react"'],
  id: 'm3-snackbar',
  metadata: { nestable: true },
};