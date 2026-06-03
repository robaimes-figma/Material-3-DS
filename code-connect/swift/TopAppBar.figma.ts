// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=58114-20565
// source=packages/swift/Sources/Material3DS/Components/M3TopAppBar.swift
// component=M3TopAppBar
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Headline')?.textContent ?? instance.findText('Title')?.textContent ?? 'Title';
export default {
  example: figma.swift`M3TopAppBar(title: "${title}")`,
  imports: ['import Material3DS'],
  id: 'm3-top-app-bar-swift',
  metadata: { nestable: true },
};