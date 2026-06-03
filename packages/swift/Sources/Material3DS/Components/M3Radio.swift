import SwiftUI

public struct M3RadioGroup<Content: View>: View {
    @Binding var selection: String
    let content: Content

    public init(selection: Binding<String>, @ViewBuilder content: () -> Content) {
        self._selection = selection
        self.content = content()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 8) { content }
            .environment(\.m3RadioSelection, selection)
            .environment(\.m3RadioOnSelect, M3RadioOnSelect { selection = $0 })
    }
}

private struct M3RadioSelectionKey: EnvironmentKey {
    static let defaultValue = ""
}
private struct M3RadioOnSelectKey: EnvironmentKey {
    static let defaultValue = M3RadioOnSelect { _ in }
}
private struct M3RadioOnSelect {
    let handler: (String) -> Void
}

private extension EnvironmentValues {
    var m3RadioSelection: String {
        get { self[M3RadioSelectionKey.self] }
        set { self[M3RadioSelectionKey.self] = newValue }
    }
    var m3RadioOnSelect: M3RadioOnSelect {
        get { self[M3RadioOnSelectKey.self] }
        set { self[M3RadioOnSelectKey.self] = newValue }
    }
}

public struct M3Radio: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3RadioSelection) private var selection
    @Environment(\.m3RadioOnSelect) private var onSelect
    let value: String
    let label: String

    public init(_ label: String, value: String) {
        self.label = label
        self.value = value
    }

    public var body: some View {
        Button { onSelect.handler(value) } label: {
            HStack(spacing: 12) {
                Image(systemName: selection == value ? "largecircle.fill.circle" : "circle")
                    .foregroundStyle(scheme.primary)
                M3Text(label, role: .bodyMedium, color: scheme.onSurface)
            }
        }
        .buttonStyle(.plain)
    }
}
