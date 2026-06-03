import SwiftUI

public struct M3TextField: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Binding var text: String

    let label: String
    var supportingText: String?
    var isError: Bool = false

    public init(
        _ label: String,
        text: Binding<String>,
        supportingText: String? = nil,
        isError: Bool = false
    ) {
        self.label = label
        self._text = text
        self.supportingText = supportingText
        self.isError = isError
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            M3Text(label, role: .bodySmall, color: scheme.onSurfaceVariant)
            TextField("", text: $text)
                .font(M3Typography.style(for: .bodyLarge).font())
                .padding(.horizontal, 16)
                .padding(.vertical, 8)
                .frame(minHeight: 56)
                .background(scheme.surfaceContainerHighest)
                .overlay(alignment: .bottom) {
                    Rectangle()
                        .fill(isError ? scheme.error : scheme.onSurfaceVariant)
                        .frame(height: 1)
                }
            if let supportingText {
                M3Text(
                    supportingText,
                    role: .bodySmall,
                    color: isError ? scheme.error : scheme.onSurfaceVariant
                )
            }
        }
    }
}
