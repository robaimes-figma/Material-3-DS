// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=52977-33813
// source=packages/swift/Sources/Material3DS/Components/M3SearchBar.swift
// component=M3SearchBar
import figma from 'figma';
export default {
  example: figma.swift`@State private var query = ""
M3SearchBar(text: $query)`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-search-bar-swift',
  metadata: { nestable: true },
};