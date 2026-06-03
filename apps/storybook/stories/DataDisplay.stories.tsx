import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useState } from 'react';
import {
  List,
  ListItem,
  Menu,
  Tabs,
  TabPanel,
  Accordion,
  Divider,
  LinearProgress,
  CircularProgress,
  Carousel,
  Card,
  Button,
  IconButton,
} from '@material-3-ds/react';
import { StoryIcon } from '../src/decorators';

const meta: Meta = { title: 'Data display' };
export default meta;

export const ListDemo: StoryObj = {
  name: 'List / List item',
  render: () => (
    <List style={{ maxWidth: 400, background: 'var(--m3-color-surface-container-low)', borderRadius: 12 }}>
      <ListItem headline="List item" supportingText="Supporting text" leading={<StoryIcon>✉</StoryIcon>} />
      <ListItem headline="Selected" selected leading={<StoryIcon>★</StoryIcon>} trailing={<StoryIcon>›</StoryIcon>} />
      <ListItem headline="With divider" divider />
    </List>
  ),
};

export const MenuDemo: StoryObj = {
  name: 'Menu',
  render: function Render() {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLButtonElement>(null);
    return (
      <>
        <Button ref={anchorRef} variant="filled" onClick={() => setOpen(true)}>
          Open menu
        </Button>
        <Menu
          open={open}
          anchorRef={anchorRef}
          onClose={() => setOpen(false)}
          onSelect={() => undefined}
          items={[
            { id: '1', label: 'Menu item' },
            { id: '2', label: 'Selected', selected: true },
            { id: '3', label: 'With divider', dividerAfter: true },
            { id: '4', label: 'Disabled', disabled: true },
          ]}
        />
      </>
    );
  },
};

export const TabsDemo: StoryObj = {
  name: 'Tabs',
  render: function Render() {
    const [tab, setTab] = useState('one');
    return (
      <div style={{ maxWidth: 480 }}>
        <Tabs
          items={[
            { id: 'one', label: 'Tab 1' },
            { id: 'two', label: 'Tab 2' },
            { id: 'three', label: 'Tab 3' },
          ]}
          value={tab}
          onChange={setTab}
        />
        <TabPanel id="one" activeId={tab}>
          Primary tab panel 1
        </TabPanel>
        <TabPanel id="two" activeId={tab}>
          Primary tab panel 2
        </TabPanel>
      </div>
    );
  },
};

export const TabsSecondary: StoryObj = {
  name: 'Tabs / secondary',
  render: function Render() {
    const [tab, setTab] = useState('a');
    return (
      <Tabs
        variant="secondary"
        items={[
          { id: 'a', label: 'Albums' },
          { id: 'b', label: 'Photos' },
        ]}
        value={tab}
        onChange={setTab}
      />
    );
  },
};

export const AccordionDemo: StoryObj = {
  name: 'Accordion',
  render: () => (
    <Accordion
      items={[
        { id: '1', title: 'Accordion item 1', content: 'Expandable content for section one.' },
        { id: '2', title: 'Accordion item 2', content: 'Content for section two.' },
      ]}
    />
  ),
};

export const ProgressDemo: StoryObj = {
  name: 'Progress',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 400 }}>
      <LinearProgress value={65} />
      <LinearProgress indeterminate />
      <CircularProgress />
    </div>
  ),
};

export const CarouselDemo: StoryObj = {
  name: 'Carousel',
  render: () => (
    <Carousel itemWidth={240}>
      {[1, 2, 3, 4].map((n) => (
        <Card key={n} variant="elevated" headline={`Item ${n}`} />
      ))}
    </Carousel>
  ),
};

export const DividerDemo: StoryObj = {
  name: 'Divider',
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <p>Above</p>
      <Divider />
      <p>Below</p>
      <Divider inset />
      <p>Inset divider</p>
    </div>
  ),
};
