// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=57994-2328
// source=packages/swift/Sources/Material3DS/Components/M3ToggleButton.swift
// component=M3ToggleButton
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
export default {
  example: figma.swift`@State private var isOn = ${selected}
M3ToggleButton("${label}", isSelected: $isOn) { }`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-toggle-button-swift',
  metadata: { nestable: true },
};