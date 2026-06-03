// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=50723-10929
// source=packages/react/src/components/Dialog/Dialog.tsx
// component=Dialog
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Title')?.textContent ?? instance.getString('Headline') ?? 'Dialog title';
const description = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.code`<Dialog open title="${title}"${description ? figma.code` description="${description}"` : ''} onClose={() => undefined} onConfirm={() => undefined} />`,
  imports: ['import { Dialog } from "@material-3-ds/react"'],
  id: 'm3-dialog',
  metadata: { nestable: true },
};