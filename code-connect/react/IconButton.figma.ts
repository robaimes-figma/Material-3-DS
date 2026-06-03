// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=57994-10081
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
  example: figma.code`<IconButton variant="standard" size="${size}" icon={${iconCode}} aria-label="Action" ${disabled ? 'disabled' : ''} />`,
  imports: ['import { IconButton } from "@material-3-ds/react"'],
  id: 'm3-icon-button',
  metadata: { nestable: true },
};