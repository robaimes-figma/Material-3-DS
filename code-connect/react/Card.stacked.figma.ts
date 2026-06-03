// url=https://www.figma.com/design/ZafHkexL0Zdnw1CqMnEt6v/Material-3-Design-Kit?node-id=52346-27573
// source=packages/react/src/components/Card/Card.tsx
// component=Card
import figma from 'figma';
const instance = figma.selectedInstance;
const headline = instance.findText('Headline')?.textContent ?? 'Headline';
const subhead = instance.findText('Subhead')?.textContent;
export default {
  example: figma.code`<Card variant="elevated" layout="vertical" headline="${headline}"${subhead ? figma.code` subhead="${subhead}"` : ''} />`,
  imports: ['import { Card } from "@material-3-ds/react"'],
  id: 'm3-card-stacked',
  metadata: { nestable: true },
};