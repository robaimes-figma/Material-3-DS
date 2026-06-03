import SwiftUI

public struct M3SearchBar: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape
    @Binding var text: String
    var placeholder: String

    public init(_ placeholder: String = "Search", text: Binding<String>) {
        self.placeholder = placeholder
        self._text = text
    }

    public var body: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .foregroundStyle(scheme.onSurfaceVariant)
            TextField(placeholder, text: $text)
            if !text.isEmpty {
                Button { text = "" } label: {
                    Image(systemName: "xmark.circle.fill")
                        .foregroundStyle(scheme.onSurfaceVariant)
                }
            }
        }
        .padding(.horizontal, 16)
        .frame(minHeight: 56)
        .background(scheme.surfaceContainerHighest)
        .clipShape(RoundedRectangle(cornerRadius: shape.full))
    }
}
