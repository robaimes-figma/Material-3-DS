// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=53923-28089
// source=packages/swift/Sources/Material3DS/Components/M3Chip.swift
// component=M3Chip
import figma from 'figma';
const label = figma.selectedInstance.getString('Label text');
export default {
  example: figma.swift`M3Chip("${label}", variant: .assist) { }`,
  imports: ['import Material3DS'],
  id: 'm3-chip-assist-swift',
  metadata: { nestable: true },
};