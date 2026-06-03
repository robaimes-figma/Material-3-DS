import SwiftUI

public struct M3SegmentedOption: Identifiable, Sendable {
    public let id: String
    public let label: String
    public init(id: String, label: String) { self.id = id; self.label = label }
}

public struct M3SegmentedButton: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape
    @Binding var selection: String
    let options: [M3SegmentedOption]

    public init(selection: Binding<String>, options: [M3SegmentedOption]) {
        self._selection = selection
        self.options = options
    }

    public var body: some View {
        HStack(spacing: 0) {
            ForEach(Array(options.enumerated()), id: \.element.id) { index, opt in
                let selected = selection == opt.id
                Button { selection = opt.id } label: {
                    M3Text(opt.label, role: .labelLarge, color: selected ? scheme.onSecondaryContainer : scheme.onSurface)
                        .padding(.horizontal, 16)
                        .padding(.vertical, 10)
                        .frame(maxWidth: .infinity)
                        .background(selected ? scheme.secondaryContainer : Color.clear)
                }
                .buttonStyle(.plain)
                if index < options.count - 1 {
                    Divider().frame(height: 24)
                }
            }
        }
        .overlay(RoundedRectangle(cornerRadius: shape.full).stroke(scheme.outline, lineWidth: 1))
        .clipShape(RoundedRectangle(cornerRadius: shape.full))
    }
}
