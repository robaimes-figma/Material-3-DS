import SwiftUI

public struct M3NavigationDestination: Identifiable, Sendable {
    public let id: String
    public let label: String
    public let systemImage: String

    public init(id: String, label: String, systemImage: String) {
        self.id = id
        self.label = label
        self.systemImage = systemImage
    }
}

public struct M3NavigationBar: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    let destinations: [M3NavigationDestination]
    @Binding var selection: String

    public init(destinations: [M3NavigationDestination], selection: Binding<String>) {
        self.destinations = destinations
        self._selection = selection
    }

    public var body: some View {
        HStack {
            ForEach(destinations) { dest in
                let selected = dest.id == selection
                Button {
                    selection = dest.id
                } label: {
                    VStack(spacing: 4) {
                        Image(systemName: dest.systemImage)
                            .font(.system(size: 24))
                        M3Text(dest.label, role: .labelMedium, color: selected ? scheme.onSecondaryContainer : scheme.onSurfaceVariant)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 4)
                    .background(selected ? scheme.secondaryContainer : Color.clear)
                    .clipShape(RoundedRectangle(cornerRadius: shape.full))
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 8)
        .padding(.top, 12)
        .padding(.bottom, 24)
        .background(scheme.surfaceContainer)
    }
}
