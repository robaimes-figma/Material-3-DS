// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=50723-10929
// source=packages/swift/Sources/Material3DS/Components/M3Dialog.swift
// component=M3Dialog
import figma from 'figma';
const instance = figma.selectedInstance;
const title = instance.findText('Title')?.textContent ?? 'Dialog title';
const message = instance.findText('Supporting text')?.textContent;
export default {
  example: figma.swift`@State private var showDialog = true
M3Dialog(isPresented: $showDialog, title: "${title}"${message ? ', message: "' + message + '"' : ''})`,
  imports: ['import Material3DS', 'import SwiftUI'],
  id: 'm3-dialog-swift',
  metadata: { nestable: true },
};