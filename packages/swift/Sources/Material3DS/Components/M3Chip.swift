import SwiftUI

public enum M3ChipVariant { case assist, filter, input, suggestion }

public struct M3Chip: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    let title: String
    var variant: M3ChipVariant = .assist
    var isSelected: Bool = false
    let action: () -> Void

    public init(
        _ title: String,
        variant: M3ChipVariant = .assist,
        isSelected: Bool = false,
        action: @escaping () -> Void
    ) {
        self.title = title
        self.variant = variant
        self.isSelected = isSelected
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                if variant == .filter && isSelected {
                    Image(systemName: "checkmark")
                        .font(.caption.weight(.bold))
                }
                M3Text(title, role: .labelLarge, color: foreground)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 6)
            .background(background)
            .overlay(
                RoundedRectangle(cornerRadius: shape.small)
                    .stroke(scheme.outline, lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: shape.small))
        }
        .buttonStyle(.plain)
    }

    private var background: Color {
        isSelected ? scheme.secondaryContainer : .clear
    }

    private var foreground: Color {
        isSelected ? scheme.onSecondaryContainer : scheme.onSurfaceVariant
    }
}
