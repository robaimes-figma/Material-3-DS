// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=54563-40023
// source=packages/swift/Sources/Material3DS/Components/M3Tabs.swift
// component=M3Tabs
import figma from 'figma';
export default {
  example: figma.swift`@State private var tab = "one"
M3Tabs(selection: $tab, items: [M3TabItem(id: "one", label: "Tab 1"), M3TabItem(id: "two", label: "Tab 2")])`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-tabs-swift',
  metadata: { nestable: true },
};