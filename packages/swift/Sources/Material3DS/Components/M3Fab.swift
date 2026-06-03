import SwiftUI

public struct M3Fab: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    let icon: Image
    var label: String?
    let action: () -> Void

    public init(icon: Image, label: String? = nil, action: @escaping () -> Void) {
        self.icon = icon
        self.label = label
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            HStack(spacing: label == nil ? 0 : 12) {
                icon.font(.title2)
                if let label {
                    M3Text(label, role: .labelLarge, color: scheme.onPrimaryContainer)
                }
            }
            .padding(.horizontal, label == nil ? 0 : 16)
            .frame(width: label == nil ? 56 : nil, height: 56)
            .background(scheme.primaryContainer)
            .foregroundStyle(scheme.onPrimaryContainer)
            .clipShape(RoundedRectangle(cornerRadius: label == nil ? shape.large : shape.large))
            .shadow(color: .black.opacity(0.2), radius: 8, y: 4)
        }
        .buttonStyle(.plain)
    }
}
