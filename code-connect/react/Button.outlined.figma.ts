// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=58650-10213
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
  example: figma.code`
    <Button variant="outlined" size="${size}" shape="${shape}" ${disabled ? 'disabled' : ''}${iconCode ? figma.code` leadingIcon={${iconCode}}` : ''}>
      ${label}
    </Button>
  `,
  imports: ['import { Button } from "@material-3-ds/react"'],
  id: 'm3-button-outlined',
  metadata: { nestable: true },
};
