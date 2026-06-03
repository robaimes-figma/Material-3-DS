import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  TextField,
  SearchBar,
  Checkbox,
  Switch,
  Radio,
  RadioGroup,
  Slider,
  Chip,
} from '@material-3-ds/react';
import type { ChipVariant } from '@material-3-ds/react';
import { MatrixCell, MatrixGrid, Row } from '../src/decorators';

const meta: Meta = { title: 'Inputs' };
export default meta;

export const TextFieldStates: StoryObj = {
  name: 'Text field',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 360 }}>
      <TextField label="Label" placeholder="Input" />
      <TextField label="With support" supportingText="Supporting text" />
      <TextField label="Error" error supportingText="Error message" />
    </div>
  ),
};

export const SearchBarDemo: StoryObj = {
  name: 'Search bar',
  render: function Render() {
    const [q, setQ] = useState('');
    return <SearchBar value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} />;
  },
};

export const SelectionControls: StoryObj = {
  name: 'Checkbox & Switch',
  render: () => (
    <Row>
      <Checkbox label="Checkbox" defaultChecked />
      <Switch label="Switch" defaultChecked />
    </Row>
  ),
};

export const RadioDemo: StoryObj = {
  name: 'Radio',
  render: function Render() {
    const [value, setValue] = useState('1');
    return (
      <RadioGroup name="demo" value={value} onChange={setValue}>
        <Radio value="1" label="Option 1" />
        <Radio value="2" label="Option 2" />
        <Radio value="3" label="Option 3" />
      </RadioGroup>
    );
  },
};

export const SliderDemo: StoryObj = {
  name: 'Slider',
  render: function Render() {
    const [v, setV] = useState(40);
    return <Slider label="Standard slider" showValue value={v} onValueChange={setV} />;
  },
};

const chipVariants: ChipVariant[] = ['assist', 'filter', 'input', 'suggestion'];

export const ChipMatrix: StoryObj = {
  name: 'Chip / variants',
  render: function Render() {
    const [filterOn, setFilterOn] = useState(true);
    return (
      <MatrixGrid columns={2}>
        {chipVariants.map((variant) => (
          <MatrixCell key={variant} label={variant}>
            {variant === 'filter' ? (
              <Chip variant="filter" selected={filterOn} onClick={() => setFilterOn(!filterOn)}>
                Filter
              </Chip>
            ) : (
              <Chip variant={variant}>{variant}</Chip>
            )}
          </MatrixCell>
        ))}
      </MatrixGrid>
    );
  },
};
