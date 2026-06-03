import SwiftUI

public struct M3Slider: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Binding var value: Double
    var label: String?
    var range: ClosedRange<Double> = 0...100

    public init(_ label: String? = nil, value: Binding<Double>, in range: ClosedRange<Double> = 0...100) {
        self.label = label
        self._value = value
        self.range = range
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            if let label {
                M3Text(label, role: .bodySmall, color: scheme.onSurfaceVariant)
            }
            Slider(value: $value, in: range)
                .tint(scheme.primary)
        }
    }
}
