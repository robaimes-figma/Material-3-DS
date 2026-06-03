# Material 3 Design Kit — Component inventory

Maps Figma library primitives to code APIs. Multiple Figma component sets collapse into one code component with variants.

| Figma kit (representative) | React | Swift | Notes |
|---------------------------|-------|-------|-------|
| Button, Button - * | `Button` | `M3Button` | `variant`: filled, tonal, elevated, outlined, text |
| Toggle button* | `ToggleButton` | `M3ToggleButton` | Selected state |
| Icon button*, Icon button togglable | `IconButton` | `M3IconButton` | `selected` for togglable |
| Segmented button, Connected button group | `SegmentedButton` | `M3SegmentedButton` | Single/multi select |
| Standard button group | `ButtonGroup` | `M3ButtonGroup` | Adjacent buttons |
| Split button | `SplitButton` | `M3SplitButton` | Primary + menu |
| Text field | `TextField` | `M3TextField` | |
| Checkbox | `Checkbox` | `M3Checkbox` | |
| Switch | `Switch` | `M3Switch` | |
| radio_button_* | `Radio`, `RadioGroup` | `M3Radio`, `M3RadioGroup` | |
| Standard slider, Range slider | `Slider` | `M3Slider` | `range` for dual thumb |
| Filter/Input/Assist/Suggestion chip | `Chip` | `M3Chip` | `variant` prop |
| Stacked card, Horizontal card | `Card` | `M3Card` | `layout`: vertical, horizontal |
| List, List item | `List`, `ListItem` | `M3List`, `M3ListItem` | `density` prop |
| List item - Accordion | `Accordion` | `M3Accordion` | |
| Menu, Menu list item | `Menu` | `M3Menu` | |
| Tabs | `Tabs` | `M3Tabs` | `variant`: primary, secondary |
| FAB, FAB menu | `Fab`, `FabMenu` | `M3Fab`, `M3FabMenu` | |
| Badge | `Badge` | `M3Badge` | |
| Basic/List/Scrollable list dialog | `Dialog`, `ListDialog` | `M3Dialog`, `M3ListDialog` | |
| Snackbar | `Snackbar` | `M3Snackbar` | |
| Banner | `Banner` | `M3Banner` | |
| Plain Tooltip | `Tooltip` | `M3Tooltip` | |
| Navigation Bar* | `NavigationBar` | `M3NavigationBar` | |
| Navigation Rail* | `NavigationRail` | `M3NavigationRail` | |
| Navigation Drawer | `NavigationDrawer` | `M3NavigationDrawer` | |
| Top app bar | `TopAppBar` | `M3TopAppBar` | |
| Toolbar | `Toolbar` | `M3Toolbar` | |
| Search* | `SearchBar` | `M3SearchBar` | |
| Bottom sheet | `BottomSheet` | `M3BottomSheet` | |
| Side Sheet | `SideSheet` | `M3SideSheet` | |
| Scrim | (overlay in sheets/dialogs) | — | Built into overlays |
| Linear/Circular progress | `LinearProgress`, `CircularProgress` | `M3LinearProgress` | |
| Divider | `Divider` | `M3Divider` | |
| Carousel | `Carousel` | `M3Carousel` | Simplified horizontal scroll |
| Building Blocks/* | — | — | Composed via primitives |
| Examples/*, XR/* | — | — | App templates, not DS API |
| Modal date picker | — | — | Future phase |

## Code Connect

Parserless `.figma.ts` templates live in `code-connect/react` and `code-connect/swift`. See `code-connect/README.md` and `code-connect/component-map.json` for Figma node IDs.
