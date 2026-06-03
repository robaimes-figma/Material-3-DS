// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=52798-24373
// source=packages/swift/Sources/Material3DS/Components/M3TextField.swift
// component=M3TextField
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const state = instance.getEnum('State', { Enabled: 'e', Hovered: 'h', Focused: 'f', Error: 'err', Disabled: 'd' });
export default {
  example: figma.swift`@State private var text = ""
M3TextField("${label}", text: $text, isError: ${state === 'err'})`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-text-field-swift',
  metadata: { nestable: true },
};