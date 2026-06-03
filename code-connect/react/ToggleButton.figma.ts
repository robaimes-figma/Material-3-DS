// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=57994-2328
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
  example: figma.code`<ToggleButton selected={${selected}} size="${size}" shape="${shape}" variant="outlined" ${disabled ? 'disabled' : ''}${iconCode ? figma.code` leadingIcon={${iconCode}}` : ''}>${label}</ToggleButton>`,
  imports: ['import { ToggleButton } from "@material-3-ds/react"'],
  id: 'm3-toggle-button',
  metadata: { nestable: true },
};