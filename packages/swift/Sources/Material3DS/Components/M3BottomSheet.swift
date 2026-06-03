import SwiftUI

public struct M3BottomSheet<Content: View>: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Binding var isPresented: Bool
    var title: String?
    let content: Content

    public init(isPresented: Binding<Bool>, title: String? = nil, @ViewBuilder content: () -> Content) {
        self._isPresented = isPresented
        self.title = title
        self.content = content()
    }

    public var body: some View {
        if isPresented {
            ZStack(alignment: .bottom) {
                Color.black.opacity(0.32).ignoresSafeArea()
                    .onTapGesture { isPresented = false }
                VStack(alignment: .leading, spacing: 16) {
                    Capsule()
                        .fill(Color.secondary.opacity(0.5))
                        .frame(width: 32, height: 4)
                        .frame(maxWidth: .infinity)
                        .padding(.top, 8)
                    if let title {
                        M3Text(title, role: .titleLarge)
                    }
                    content
                }
                .padding(16)
                .frame(maxWidth: .infinity)
                .background(scheme.surfaceContainer)
                .clipShape(RoundedRectangle(cornerRadius: 28, style: .continuous))
            }
        }
    }
}
