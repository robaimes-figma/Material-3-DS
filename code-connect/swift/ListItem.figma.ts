// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=59106-13183
// source=packages/swift/Sources/Material3DS/Components/M3List.swift
// component=M3ListItem
import figma from 'figma';
const instance = figma.selectedInstance;
const headline = instance.findText('Headline')?.textContent ?? 'List item';
const supporting = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.swift`M3ListItem("${headline}"${supporting ? ', supportingText: "' + supporting + '"' : ''})`,
  imports: ['import Material3DS'],
  id: 'm3-list-item-swift',
  metadata: { nestable: true },
};