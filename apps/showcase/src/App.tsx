import { useRef, useState } from 'react';
import {
  M3ThemeProvider,
  Typography,
  Button,
  ToggleButton,
  IconButton,
  SegmentedButton,
  SplitButton,
  TextField,
  SearchBar,
  Card,
  Chip,
  Checkbox,
  Switch,
  Radio,
  RadioGroup,
  Slider,
  Fab,
  FabMenu,
  Badge,
  Dialog,
  ListDialog,
  Snackbar,
  Banner,
  Tooltip,
  List,
  ListItem,
  Menu,
  Tabs,
  TabPanel,
  Accordion,
  NavigationBar,
  NavigationRail,
  TopAppBar,
  Toolbar,
  BottomSheet,
  Carousel,
  Divider,
  LinearProgress,
} from '@material-3-ds/react';

function Icon({ name }: { name: string }) {
  const map: Record<string, string> = {
    home: '⌂',
    search: '⌕',
    settings: '⚙',
    add: '+',
    menu: '☰',
    star: '★',
    mail: '✉',
  };
  return (
    <span aria-hidden style={{ fontSize: 20, lineHeight: 1 }}>
      {map[name] ?? '•'}
    </span>
  );
}

const navDestinations = [
  { id: 'home', label: 'Home', icon: <Icon name="home" /> },
  { id: 'search', label: 'Search', icon: <Icon name="search" /> },
  { id: 'settings', label: 'Settings', icon: <Icon name="settings" /> },
];

export function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [nav, setNav] = useState('home');
  const [tab, setTab] = useState('one');
  const [segment, setSegment] = useState('a');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [listDialogOpen, setListDialogOpen] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [fabMenuOpen, setFabMenuOpen] = useState(false);
  const [filterChip, setFilterChip] = useState(false);
  const [toggleOn, setToggleOn] = useState(false);
  const [search, setSearch] = useState('');
  const [slider, setSlider] = useState(40);
  const [radio, setRadio] = useState('1');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuAnchor = useRef<HTMLButtonElement>(null);

  return (
    <M3ThemeProvider mode={mode}>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <TopAppBar
          title="M3 Kit Inventory"
          leading={
            <IconButton
              ref={menuAnchor}
              variant="standard"
              size="medium"
              icon={<Icon name="menu" />}
              aria-label="Menu"
              onClick={() => setMenuOpen(true)}
            />
          }
          trailing={
            <Button variant="text" size="small" onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
              {mode === 'light' ? 'Dark' : 'Light'}
            </Button>
          }
        />

        <Menu
          open={menuOpen}
          anchorRef={menuAnchor}
          onClose={() => setMenuOpen(false)}
          onSelect={() => undefined}
          items={[
            { id: '1', label: 'Menu item one' },
            { id: '2', label: 'Menu item two', dividerAfter: true },
            { id: '3', label: 'Disabled', disabled: true },
          ]}
        />

        <main
          style={{
            flex: 1,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            maxWidth: 960,
            margin: '0 auto',
            width: '100%',
            paddingBottom: 120,
          }}
        >
          <Banner text="Expanded primitives mapped from the Figma Material 3 Design Kit inventory." actionLabel="OK" onDismiss={() => undefined} />

          <section>
            <Typography variant="titleMedium" style={{ marginBottom: 12 }}>
              Actions
            </Typography>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <Button variant="filled">Filled</Button>
              <ToggleButton selected={toggleOn} onClick={() => setToggleOn(!toggleOn)}>
                Toggle
              </ToggleButton>
              <SplitButton label="Save" onClick={() => undefined} onMenuClick={() => setMenuOpen(true)} />
            </div>
            <div style={{ marginTop: 12 }}>
              <SegmentedButton
                options={[
                  { id: 'a', label: 'Day' },
                  { id: 'b', label: 'Week' },
                  { id: 'c', label: 'Month' },
                ]}
                value={segment}
                onChange={(v) => setSegment(v as string)}
              />
            </div>
          </section>

          <Divider />

          <section>
            <Typography variant="titleMedium" style={{ marginBottom: 12 }}>
              Inputs & selection
            </Typography>
            <div style={{ display: 'grid', gap: 16, maxWidth: 400 }}>
              <TextField label="Label" placeholder="Text" supportingText="Supporting" />
              <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} onClear={() => setSearch('')} />
              <RadioGroup name="demo" value={radio} onChange={setRadio}>
                <Radio value="1" label="Option 1" />
                <Radio value="2" label="Option 2" />
              </RadioGroup>
              <Slider label="Volume" showValue value={slider} onValueChange={setSlider} />
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Checkbox label="Checkbox" defaultChecked />
                <Switch label="Switch" defaultChecked />
                <Chip variant="filter" selected={filterChip} onClick={() => setFilterChip(!filterChip)}>
                  Filter
                </Chip>
              </div>
            </div>
          </section>

          <section>
            <Typography variant="titleMedium" style={{ marginBottom: 12 }}>
              Tabs & accordion
            </Typography>
            <Tabs
              items={[
                { id: 'one', label: 'Tab 1' },
                { id: 'two', label: 'Tab 2' },
              ]}
              value={tab}
              onChange={setTab}
            />
            <TabPanel id="one" activeId={tab}>
              <Typography variant="bodyMedium">Primary tab content</Typography>
            </TabPanel>
            <Accordion
              items={[
                { id: '1', title: 'Section 1', content: <Typography variant="bodyMedium">Accordion body</Typography> },
                { id: '2', title: 'Section 2', content: <Typography variant="bodyMedium">More content</Typography> },
              ]}
            />
          </section>

          <section>
            <Typography variant="titleMedium" style={{ marginBottom: 12 }}>
              Lists & cards
            </Typography>
            <List style={{ maxWidth: 400, background: 'var(--m3-color-surface-container-low)', borderRadius: 12 }}>
              <ListItem headline="List item" supportingText="Supporting text" leading={<Icon name="mail" />} />
              <ListItem headline="Selected" selected leading={<Icon name="star" />} />
            </List>
            <div style={{ display: 'flex', gap: 16, marginTop: 16, flexWrap: 'wrap' }}>
              <Card variant="elevated" headline="Stacked card" subhead="Vertical layout" />
              <Card layout="horizontal" variant="outlined" headline="Horizontal" subhead="Side media" media={<div style={{ width: '100%', height: '100%', background: 'var(--m3-color-primary-container)' }} />} />
            </div>
            <div style={{ marginTop: 16 }}>
            <Carousel itemWidth={260}>
              {[1, 2, 3].map((n) => (
                <Card key={n} variant="filled" headline={`Slide ${n}`} />
              ))}
            </Carousel>
            </div>
          </section>

          <section>
            <Typography variant="titleMedium" style={{ marginBottom: 12 }}>
              Overlays
            </Typography>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Button variant="filled" onClick={() => setDialogOpen(true)}>
                Dialog
              </Button>
              <Button variant="tonal" onClick={() => setListDialogOpen(true)}>
                List dialog
              </Button>
              <Button variant="outlined" onClick={() => setSheetOpen(true)}>
                Bottom sheet
              </Button>
              <Button variant="text" onClick={() => setSnackOpen(true)}>
                Snackbar
              </Button>
              <Tooltip label="Plain tooltip">
                <IconButton variant="standard" size="medium" icon={<Icon name="star" />} aria-label="Favorite" />
              </Tooltip>
            </div>
            <LinearProgress value={65} style={{ marginTop: 16, maxWidth: 400 }} />
          </section>
        </main>

        <Toolbar variant="docked">
          <Typography variant="labelLarge" style={{ flex: 1 }}>
            Toolbar actions
          </Typography>
          <IconButton variant="standard" size="medium" icon={<Icon name="search" />} aria-label="Search" />
        </Toolbar>

        <NavigationBar destinations={navDestinations} activeId={nav} onChange={setNav} />

        <FabMenu
          open={fabMenuOpen}
          onToggle={() => setFabMenuOpen(!fabMenuOpen)}
          icon={<Icon name="add" />}
          actions={[
            { id: 'a', label: 'Compose', icon: <Icon name="mail" />, onClick: () => undefined },
          ]}
        />

        <Dialog open={dialogOpen} title="Basic dialog" description="From Basic dialog in the kit." onClose={() => setDialogOpen(false)} onConfirm={() => setDialogOpen(false)} />
        <ListDialog open={listDialogOpen} title="Choose one" items={[{ id: '1', headline: 'Item 1' }, { id: '2', headline: 'Item 2' }]} onSelect={() => undefined} onClose={() => setListDialogOpen(false)} />
        <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Bottom sheet">
          <Typography variant="bodyMedium">Supplementary content anchored to the bottom.</Typography>
        </BottomSheet>
        <Snackbar open={snackOpen} message="Snackbar message" actionLabel="Undo" onAction={() => setSnackOpen(false)} />
      </div>
    </M3ThemeProvider>
  );
}
