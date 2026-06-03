// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=52798-24373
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
  example: figma.code`<TextField label="${label}" placeholder="${placeholder}"${supporting ? figma.code` supportingText="${supporting}"` : ''}${error ? ' error' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { TextField } from "@material-3-ds/react"'],
  id: 'm3-text-field',
  metadata: { nestable: true },
};