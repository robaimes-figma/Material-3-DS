// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=58650-10213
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
  example: figma.swift`
    M3Button("${label}", variant: .outlined, size: .${size}, shapeStyle: .${shape}, isEnabled: ${!disabled}) {
    }
  `,
  imports: ['import Material3DS'],
  id: 'm3-button-outlined-swift',
  metadata: { nestable: true },
};
