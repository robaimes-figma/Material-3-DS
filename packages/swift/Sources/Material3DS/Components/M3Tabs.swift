import SwiftUI

public struct M3TabItem: Identifiable, Sendable {
    public let id: String
    public let label: String
    public init(id: String, label: String) { self.id = id; self.label = label }
}

public struct M3Tabs: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Binding var selectedId: String
    let tabs: [M3TabItem]
    var variant: M3TabsVariant = .primary

    public enum M3TabsVariant { case primary, secondary }

    public init(selection: Binding<String>, items: [M3TabItem], variant: M3TabsVariant = .primary) {
        self._selectedId = selection
        self.tabs = items
        self.variant = variant
    }

    public var body: some View {
        HStack(spacing: variant == .secondary ? 0 : 8) {
            ForEach(tabs) { item in
                tabButton(for: item)
            }
        }
        .overlay(alignment: .bottom) {
            if variant == .primary {
                Divider().background(scheme.surfaceVariant)
            }
        }
    }

    private func tabButton(for item: M3TabItem) -> some View {
        let selected = selectedId == item.id
        return Button(action: { selectedId = item.id }) {
            VStack(spacing: 4) {
                M3Text(item.label, role: .titleMedium, color: selected ? scheme.primary : scheme.onSurfaceVariant)
                if variant == .primary {
                    Rectangle()
                        .fill(selected ? scheme.primary : Color.clear)
                        .frame(height: 3)
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
            .background(variant == .secondary && selected ? scheme.secondaryContainer : Color.clear)
            .clipShape(RoundedRectangle(cornerRadius: variant == .secondary ? 20 : 0))
        }
        .buttonStyle(.plain)
    }
}
