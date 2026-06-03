import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Card,
  Dialog,
  ListDialog,
  BottomSheet,
  SideSheet,
  Button,
} from '@material-3-ds/react';
import type { CardVariant } from '@material-3-ds/react';
import { MatrixCell, MatrixGrid } from '../src/decorators';

const meta: Meta = { title: 'Containment' };
export default meta;

const cardVariants: CardVariant[] = ['elevated', 'filled', 'outlined'];

export const CardMatrix: StoryObj = {
  name: 'Card / variants & layouts',
  render: () => (
    <MatrixGrid columns={3}>
      {cardVariants.map((variant) => (
        <MatrixCell key={variant} label={variant}>
          <Card variant={variant} headline="Headline" subhead="Supporting line" />
        </MatrixCell>
      ))}
      <MatrixCell label="horizontal">
        <Card
          layout="horizontal"
          variant="outlined"
          headline="Horizontal card"
          subhead="Figma horizontal card"
          media={
            <div
              style={{
                width: 120,
                height: '100%',
                minHeight: 80,
                background: 'var(--m3-color-tertiary-container)',
              }}
            />
          }
        />
      </MatrixCell>
    </MatrixGrid>
  ),
};

export const DialogDemo: StoryObj = {
  name: 'Dialog',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="filled" onClick={() => setOpen(true)}>
          Open dialog
        </Button>
        <Dialog
          open={open}
          title="Basic dialog"
          description="Maps to Basic dialog in the Figma kit."
          onClose={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
        />
      </>
    );
  },
};

export const ListDialogDemo: StoryObj = {
  name: 'List dialog',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="tonal" onClick={() => setOpen(true)}>
          Open list dialog
        </Button>
        <ListDialog
          open={open}
          title="Choose an option"
          items={[
            { id: '1', headline: 'List item 1' },
            { id: '2', headline: 'List item 2' },
            { id: '3', headline: 'List item 3' },
          ]}
          onSelect={() => undefined}
          onClose={() => setOpen(false)}
        />
      </>
    );
  },
};

export const BottomSheetDemo: StoryObj = {
  name: 'Bottom sheet',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outlined" onClick={() => setOpen(true)}>
          Open bottom sheet
        </Button>
        <BottomSheet open={open} onClose={() => setOpen(false)} title="Bottom sheet">
          Supplementary content anchored to the bottom edge.
        </BottomSheet>
      </>
    );
  },
};

export const SideSheetDemo: StoryObj = {
  name: 'Side sheet',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="text" onClick={() => setOpen(true)}>
          Open side sheet
        </Button>
        <SideSheet open={open} onClose={() => setOpen(false)} title="Side sheet">
          Standard or modal side sheet from the kit.
        </SideSheet>
      </>
    );
  },
};
