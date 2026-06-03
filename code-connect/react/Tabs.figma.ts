// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=54563-40023
// source=packages/react/src/components/Tabs/Tabs.tsx
// component=Tabs
import figma from 'figma';
export default {
  example: figma.code`<Tabs items={[{ id: 'one', label: 'Tab 1' }, { id: 'two', label: 'Tab 2' }]} value="one" onChange={() => undefined} />`,
  imports: ['import { Tabs } from "@material-3-ds/react"'],
  id: 'm3-tabs',
  metadata: { nestable: true },
};