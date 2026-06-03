import SwiftUI

public struct M3List<Content: View>: View {
    let content: Content
    public init(@ViewBuilder content: () -> Content) { self.content = content() }
    public var body: some View { VStack(spacing: 0) { content } }
}

public struct M3ListItem: View {
    @Environment(\.m3ColorScheme) private var scheme
    let headline: String
    var supportingText: String?
    var selected: Bool = false
    let action: (() -> Void)?

    public init(_ headline: String, supportingText: String? = nil, selected: Bool = false, action: (() -> Void)? = nil) {
        self.headline = headline
        self.supportingText = supportingText
        self.selected = selected
        self.action = action
    }

    public var body: some View {
        Button(action: { action?() }) {
            HStack(alignment: .center, spacing: 16) {
                VStack(alignment: .leading, spacing: 2) {
                    M3Text(headline, role: .bodyLarge, color: selected ? scheme.onSecondaryContainer : scheme.onSurface)
                    if let supportingText {
                        M3Text(supportingText, role: .bodyMedium, color: scheme.onSurfaceVariant)
                    }
                }
                Spacer()
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .frame(minHeight: 56)
            .background(selected ? scheme.secondaryContainer : Color.clear)
            .clipShape(RoundedRectangle(cornerRadius: 28))
        }
        .buttonStyle(.plain)
        .disabled(action == nil)
    }
}
