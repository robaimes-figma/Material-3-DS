import SwiftUI

public enum M3CardVariant { case elevated, filled, outlined }

public struct M3Card<Content: View>: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    let variant: M3CardVariant
    var layout: M3CardLayout = .vertical
    let headline: String?
    let subhead: String?
    let content: Content

    public enum M3CardLayout { case vertical, horizontal }

    public init(
        variant: M3CardVariant = .elevated,
        layout: M3CardLayout = .vertical,
        headline: String? = nil,
        subhead: String? = nil,
        @ViewBuilder content: () -> Content
    ) {
        self.variant = variant
        self.layout = layout
        self.headline = headline
        self.subhead = subhead
        self.content = content()
    }

    public var body: some View {
        Group {
            if layout == .horizontal {
                HStack(alignment: .top, spacing: 16) { cardBody }
            } else {
                VStack(alignment: .leading, spacing: 8) { cardBody }
            }
        }
        .padding(16)
        .frame(maxWidth: layout == .horizontal ? 480 : 360, alignment: .leading)
        .background(background)
        .overlay(RoundedRectangle(cornerRadius: shape.medium).stroke(border, lineWidth: variant == .outlined ? 1 : 0))
        .clipShape(RoundedRectangle(cornerRadius: shape.medium))
        .shadow(color: .black.opacity(variant == .elevated ? 0.12 : 0), radius: 6, y: 2)
    }

    @ViewBuilder private var cardBody: some View {
            if let headline {
                M3Text(headline, role: .titleLarge, color: scheme.onSurface)
            }
            if let subhead {
                M3Text(subhead, role: .bodyMedium, color: scheme.onSurfaceVariant)
            }
            content
    }

    private var background: Color {
        switch variant {
        case .filled: return scheme.surfaceContainerHighest
        case .outlined: return scheme.surface
        case .elevated: return scheme.surfaceContainerHigh
        }
    }

    private var border: Color {
        variant == .outlined ? scheme.outlineVariant : .clear
    }
}
