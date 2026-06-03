import SwiftUI

public enum M3ButtonVariant: Sendable {
    case filled, tonal, elevated, outlined, text
}

public enum M3ButtonSize: Sendable {
    case xSmall, small, medium, large, xLarge

    var metrics: (height: CGFloat, paddingH: CGFloat, paddingV: CGFloat, icon: CGFloat) {
        switch self {
        case .xSmall: return (32, 12, 6, 18)
        case .small: return (40, 16, 10, 20)
        case .medium: return (48, 24, 14, 24)
        case .large: return (56, 32, 18, 24)
        case .xLarge: return (96, 48, 36, 32)
        }
    }
}

public struct M3Button: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    let title: String
    var variant: M3ButtonVariant = .filled
    var size: M3ButtonSize = .medium
    var shapeStyle: M3ButtonShape = .round
    var leadingIcon: Image?
    var isEnabled: Bool = true
    let action: () -> Void

    public enum M3ButtonShape { case round, square }

    public init(
        _ title: String,
        variant: M3ButtonVariant = .filled,
        size: M3ButtonSize = .medium,
        shapeStyle: M3ButtonShape = .round,
        leadingIcon: Image? = nil,
        isEnabled: Bool = true,
        action: @escaping () -> Void
    ) {
        self.title = title
        self.variant = variant
        self.size = size
        self.shapeStyle = shapeStyle
        self.leadingIcon = leadingIcon
        self.isEnabled = isEnabled
        self.action = action
    }

    public var body: some View {
        let m = size.metrics
        Button(action: action) {
            HStack(spacing: 8) {
                if let leadingIcon { leadingIcon.font(.system(size: m.icon * 0.6)) }
                M3Text(title, role: .labelLarge, color: foreground)
            }
            .padding(.horizontal, m.paddingH)
            .padding(.vertical, m.paddingV)
            .frame(minHeight: m.height)
            .background(background)
            .foregroundStyle(foreground)
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius)
                    .stroke(border, lineWidth: variant == .outlined ? 1 : 0)
            )
            .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
            .shadow(color: .black.opacity(variant == .elevated ? 0.15 : 0), radius: 4, y: 2)
        }
        .disabled(!isEnabled)
        .opacity(isEnabled ? 1 : 0.38)
    }

    private var cornerRadius: CGFloat {
        shapeStyle == .round ? shape.full : (size == .xSmall || size == .small ? shape.small : shape.large)
    }

    private var background: Color {
        guard isEnabled else { return scheme.onSurface.opacity(0.12) }
        switch variant {
        case .filled: return scheme.primary
        case .tonal: return scheme.secondaryContainer
        case .elevated: return scheme.surfaceContainerHigh
        case .outlined, .text: return .clear
        }
    }

    private var foreground: Color {
        guard isEnabled else { return scheme.onSurface.opacity(0.38) }
        switch variant {
        case .filled: return scheme.onPrimary
        case .tonal: return scheme.onSecondaryContainer
        case .elevated, .outlined, .text: return scheme.primary
        }
    }

    private var border: Color {
        variant == .outlined ? scheme.outline : .clear
    }
}
