// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=53923-28270
// source=packages/swift/Sources/Material3DS/Components/M3Chip.swift
// component=M3Chip
import figma from 'figma';
const instance = figma.selectedInstance;
const label = instance.getString('Label text');
const selected = instance.getEnum('Selected', { False: 'false', True: 'true' }) === 'true';
export default {
  example: figma.swift`M3Chip("${label}", variant: .filter, isSelected: ${selected}) { }`,
  imports: ['import Material3DS'],
  id: 'm3-chip-filter-swift',
  metadata: { nestable: true },
};