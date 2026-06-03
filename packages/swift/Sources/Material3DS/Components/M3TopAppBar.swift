import SwiftUI

public struct M3TopAppBar: View {
    @Environment(\.m3ColorScheme) private var scheme

    let title: String
    var leading: AnyView?
    var trailing: AnyView?

    public init(
        title: String,
        leading: (any View)? = nil,
        trailing: (any View)? = nil
    ) {
        self.title = title
        self.leading = leading.map { AnyView($0) }
        self.trailing = trailing.map { AnyView($0) }
    }

    public var body: some View {
        HStack(spacing: 4) {
            if let leading {
                leading.frame(width: 48)
            }
            M3Text(title, role: .titleLarge, color: scheme.onSurface)
                .frame(maxWidth: .infinity, alignment: .leading)
            if let trailing { trailing }
        }
        .padding(.horizontal, 4)
        .frame(minHeight: 64)
        .background(scheme.surface)
    }
}
