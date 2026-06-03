import SwiftUI

public struct M3ShowcaseView: View {
    @State private var themeMode: M3ThemeMode = .light
    @State private var navSelection = "home"
    @State private var tabSelection = "one"
    @State private var segmentSelection = "a"
    @State private var text = ""
    @State private var search = ""
    @State private var sliderValue = 40.0
    @State private var radioSelection = "1"
    @State private var toggleOn = false
    @State private var filterSelected = false
    @State private var dialogOpen = false
    @State private var sheetOpen = false

    public init() {}

    public var body: some View {
        M3Theme(mode: $themeMode) {
            VStack(spacing: 0) {
                M3TopAppBar(
                    title: "M3 Kit Inventory",
                    trailing: M3Button(themeMode == .light ? "Dark" : "Light", variant: .text) {
                        themeMode = themeMode == .light ? .dark : .light
                    }
                )

                ScrollView {
                    VStack(alignment: .leading, spacing: 24) {
                        M3Banner("Expanded primitives from the Figma kit inventory.")

                        M3Text("Actions", role: .titleMedium)
                        HStack {
                            M3Button("Filled", variant: .filled) {}
                            M3ToggleButton("Toggle", isSelected: $toggleOn) {}
                        }
                        M3SegmentedButton(
                            selection: $segmentSelection,
                            options: [
                                .init(id: "a", label: "Day"),
                                .init(id: "b", label: "Week"),
                            ]
                        )

                        M3Text("Inputs", role: .titleMedium)
                        M3TextField("Label", text: $text, supportingText: "Supporting")
                        M3SearchBar(text: $search)
                        M3RadioGroup(selection: $radioSelection) {
                            M3Radio("Option 1", value: "1")
                            M3Radio("Option 2", value: "2")
                        }
                        M3Slider("Volume", value: $sliderValue)
                        M3Chip("Filter", variant: .filter, isSelected: filterSelected) {
                            filterSelected.toggle()
                        }

                        M3Text("Tabs", role: .titleMedium)
                        M3Tabs(selection: $tabSelection, items: [
                            M3TabItem(id: "one", label: "One"),
                            M3TabItem(id: "two", label: "Two"),
                        ])

                        M3Text("Lists", role: .titleMedium)
                        M3List {
                            M3ListItem("List item", supportingText: "Supporting", selected: true)
                            M3ListItem("Another row")
                        }

                        M3Card(variant: .elevated, headline: "Card", subhead: "Vertical") { EmptyView() }
                        M3Button("Open dialog", variant: .filled) { dialogOpen = true }
                        M3Button("Bottom sheet", variant: .tonal) { sheetOpen = true }
                    }
                    .padding(24)
                }

                M3NavigationBar(
                    destinations: [
                        .init(id: "home", label: "Home", systemImage: "house.fill"),
                        .init(id: "search", label: "Search", systemImage: "magnifyingglass"),
                        .init(id: "settings", label: "Settings", systemImage: "gearshape.fill"),
                    ],
                    selection: $navSelection
                )
            }
            .overlay {
                M3Dialog(isPresented: $dialogOpen, title: "Dialog", message: "From the kit.", onConfirm: {})
            }
            .overlay {
                M3BottomSheet(isPresented: $sheetOpen, title: "Bottom sheet") {
                    M3Text("Supplementary content", role: .bodyMedium)
                }
            }
        }
    }
}
