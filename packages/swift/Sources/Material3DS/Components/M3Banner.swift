import SwiftUI

public struct M3Banner: View {
    @Environment(\.m3ColorScheme) private var scheme
    let text: String
    var onDismiss: (() -> Void)?

    public init(_ text: String, onDismiss: (() -> Void)? = nil) {
        self.text = text
        self.onDismiss = onDismiss
    }

    public var body: some View {
        HStack(alignment: .top, spacing: 16) {
            M3Text(text, role: .bodyMedium, color: scheme.onSurface)
            Spacer()
            if let onDismiss {
                Button(action: onDismiss) {
                    Image(systemName: "xmark")
                        .foregroundStyle(scheme.onSurfaceVariant)
                }
            }
        }
        .padding(12)
        .background(scheme.surfaceContainerHigh)
        .clipShape(RoundedRectangle(cornerRadius: 4))
    }
}
