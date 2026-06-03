import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Button,
  ToggleButton,
  IconButton,
  SegmentedButton,
  SplitButton,
  ButtonGroup,
  Fab,
  FabMenu,
} from '@material-3-ds/react';
import type { ButtonVariant, ButtonSize } from '@material-3-ds/react';
import { MatrixCell, MatrixGrid, Row, StoryIcon } from '../src/decorators';

const meta: Meta<typeof Button> = {
  title: 'Actions',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'tonal', 'elevated', 'outlined', 'text'] satisfies ButtonVariant[],
    },
    size: {
      control: 'select',
      options: ['xSmall', 'small', 'medium', 'large', 'xLarge'] satisfies ButtonSize[],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {
  args: {
    children: 'Label',
    variant: 'filled',
    size: 'medium',
  },
};

const variants: ButtonVariant[] = ['filled', 'tonal', 'elevated', 'outlined', 'text'];
const sizes: ButtonSize[] = ['xSmall', 'small', 'medium', 'large', 'xLarge'];

/** Figma: Button — all color variants */
export const ButtonVariants: Story = {
  name: 'Button / variants',
  render: () => (
    <Row>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} leadingIcon={<StoryIcon />}>
          {variant}
        </Button>
      ))}
    </Row>
  ),
};

/** Figma: Button — size scale */
export const ButtonSizes: Story = {
  name: 'Button / sizes',
  render: () => (
    <Row>
      {sizes.map((size) => (
        <Button key={size} size={size} variant="filled">
          {size}
        </Button>
      ))}
    </Row>
  ),
};

/** Full variant × size matrix (filled style) */
export const ButtonMatrix: Story = {
  name: 'Button / variant × size matrix',
  render: () => (
    <MatrixGrid columns={sizes.length}>
      {variants.map((variant) =>
        sizes.map((size) => (
          <MatrixCell key={`${variant}-${size}`} label={`${variant} / ${size}`}>
            <Button variant={variant} size={size}>
              Label
            </Button>
          </MatrixCell>
        )),
      )}
    </MatrixGrid>
  ),
};

export const ToggleButtonStates: StoryObj = {
  name: 'Toggle button',
  render: function Render() {
    const [on, setOn] = useState(false);
    return (
      <Row>
        <ToggleButton selected={on} onClick={() => setOn(!on)}>
          {on ? 'Selected' : 'Unselected'}
        </ToggleButton>
        <ToggleButton selected variant="tonal">
          Tonal on
        </ToggleButton>
      </Row>
    );
  },
};

export const IconButtonMatrix: StoryObj = {
  name: 'Icon button',
  render: () => (
    <Row>
      <IconButton variant="standard" icon={<StoryIcon />} aria-label="Standard" />
      <IconButton variant="filled" icon={<StoryIcon />} aria-label="Filled" />
      <IconButton variant="tonal" icon={<StoryIcon />} aria-label="Tonal" />
      <IconButton variant="outlined" icon={<StoryIcon />} aria-label="Outlined" />
      <IconButton selected variant="standard" icon={<StoryIcon />} aria-label="Toggled" />
    </Row>
  ),
};

export const SegmentedButtonDemo: StoryObj = {
  name: 'Segmented button',
  render: function Render() {
    const [value, setValue] = useState('day');
    return (
      <SegmentedButton
        value={value}
        onChange={(v) => setValue(v as string)}
        options={[
          { id: 'day', label: 'Day' },
          { id: 'week', label: 'Week' },
          { id: 'month', label: 'Month' },
        ]}
      />
    );
  },
};

export const SplitButtonDemo: StoryObj = {
  name: 'Split button',
  render: () => (
    <SplitButton
      label="Save"
      onClick={() => undefined}
      onMenuClick={() => undefined}
    />
  ),
};

export const ButtonGroupDemo: StoryObj = {
  name: 'Button group',
  render: () => (
    <ButtonGroup>
      <Button variant="outlined" shape="square">
        One
      </Button>
      <Button variant="outlined" shape="square">
        Two
      </Button>
      <Button variant="outlined" shape="square">
        Three
      </Button>
    </ButtonGroup>
  ),
};

export const FabDemo: StoryObj = {
  name: 'FAB',
  render: () => <Fab icon={<StoryIcon>+</StoryIcon>} aria-label="Create" />,
};

export const FabMenuDemo: StoryObj = {
  name: 'FAB menu',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <FabMenu
        open={open}
        onToggle={() => setOpen(!open)}
        icon={<StoryIcon>+</StoryIcon>}
        actions={[
          { id: 'a', label: 'Compose', icon: <StoryIcon>✉</StoryIcon>, onClick: () => undefined },
          { id: 'b', label: 'Archive', icon: <StoryIcon>⌂</StoryIcon>, onClick: () => undefined },
        ]}
      />
    );
  },
};
