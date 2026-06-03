import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  TopAppBar,
  NavigationBar,
  NavigationRail,
  NavigationDrawer,
  Toolbar,
  IconButton,
  Button,
} from '@material-3-ds/react';
import { StoryIcon } from '../src/decorators';

const meta: Meta = { title: 'Navigation' };
export default meta;

const destinations = [
  { id: 'home', label: 'Home', icon: <StoryIcon>⌂</StoryIcon> },
  { id: 'search', label: 'Search', icon: <StoryIcon>⌕</StoryIcon> },
  { id: 'settings', label: 'Settings', icon: <StoryIcon>⚙</StoryIcon> },
];

export const TopAppBarDemo: StoryObj = {
  name: 'Top app bar',
  render: () => (
    <TopAppBar
      title="Page title"
      leading={<IconButton variant="standard" icon={<StoryIcon>☰</StoryIcon>} aria-label="Menu" />}
      trailing={<Button variant="text">Action</Button>}
    />
  ),
};

export const NavigationBarDemo: StoryObj = {
  name: 'Navigation bar',
  render: function Render() {
    const [id, setId] = useState('home');
    return (
      <div style={{ maxWidth: 400, border: '1px solid var(--m3-color-outline-variant)' }}>
        <NavigationBar destinations={destinations} activeId={id} onChange={setId} />
      </div>
    );
  },
};

export const NavigationRailDemo: StoryObj = {
  name: 'Navigation rail',
  render: function Render() {
    const [id, setId] = useState('home');
    return (
      <div style={{ height: 360, display: 'flex' }}>
        <NavigationRail destinations={destinations} activeId={id} onChange={setId} />
        <div style={{ flex: 1, padding: 16 }}>Content</div>
      </div>
    );
  },
};

export const NavigationDrawerDemo: StoryObj = {
  name: 'Navigation drawer',
  render: function Render() {
    const [open, setOpen] = useState(true);
    const [id, setId] = useState('home');
    return (
      <>
        <Button variant="filled" onClick={() => setOpen(true)}>
          Open drawer
        </Button>
        <NavigationDrawer
          open={open}
          onClose={() => setOpen(false)}
          headline="Mail"
          destinations={destinations}
          activeId={id}
          onChange={setId}
        />
      </>
    );
  },
};

export const ToolbarDemo: StoryObj = {
  name: 'Toolbar',
  render: () => (
    <Toolbar>
      <IconButton variant="standard" icon={<StoryIcon>☰</StoryIcon>} aria-label="Menu" />
      <div style={{ flex: 1 }} />
      <IconButton variant="standard" icon={<StoryIcon>⌕</StoryIcon>} aria-label="Search" />
    </Toolbar>
  ),
};
