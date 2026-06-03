import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Banner,
  Snackbar,
  Badge,
  Tooltip,
  IconButton,
  Button,
} from '@material-3-ds/react';
import { StoryIcon } from '../src/decorators';

const meta: Meta = { title: 'Communication' };
export default meta;

export const BannerDemo: StoryObj = {
  name: 'Banner',
  render: () => (
    <Banner
      text="Single line banner message with optional action."
      actionLabel="Action"
      onAction={() => undefined}
      onDismiss={() => undefined}
    />
  ),
};

export const SnackbarDemo: StoryObj = {
  name: 'Snackbar',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="filled" onClick={() => setOpen(true)}>
          Show snackbar
        </Button>
        <Snackbar
          open={open}
          message="Snackbar supporting text"
          actionLabel="Undo"
          onAction={() => setOpen(false)}
        />
      </>
    );
  },
};

export const BadgeDemo: StoryObj = {
  name: 'Badge',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <Badge count={3} />
      <Badge label="New" />
      <Badge count={99}>
        <IconButton variant="standard" icon={<StoryIcon>⚙</StoryIcon>} aria-label="Settings" />
      </Badge>
    </div>
  ),
};

export const TooltipDemo: StoryObj = {
  name: 'Plain tooltip',
  render: () => (
    <Tooltip label="Plain tooltip">
      <IconButton variant="standard" icon={<StoryIcon>★</StoryIcon>} aria-label="Favorite" />
    </Tooltip>
  ),
};
