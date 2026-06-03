import SwiftUI

public struct M3NavigationRail: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape
    @Binding var selection: String
    let destinations: [M3NavigationDestination]

    public init(destinations: [M3NavigationDestination], selection: Binding<String>) {
        self.destinations = destinations
        self._selection = selection
    }

    public var body: some View {
        VStack(spacing: 12) {
            ForEach(destinations) { dest in
                let selected = dest.id == selection
                Button { selection = dest.id } label: {
                    VStack(spacing: 4) {
                        Image(systemName: dest.systemImage)
                        M3Text(dest.label, role: .labelMedium, color: selected ? scheme.onSecondaryContainer : scheme.onSurfaceVariant)
                    }
                    .frame(width: 56)
                    .padding(.vertical, 4)
                    .background(selected ? scheme.secondaryContainer : Color.clear)
                    .clipShape(RoundedRectangle(cornerRadius: shape.full))
                }
                .buttonStyle(.plain)
            }
            Spacer()
        }
        .padding(.vertical, 8)
        .frame(width: 80)
        .background(scheme.surfaceContainer)
    }
}
