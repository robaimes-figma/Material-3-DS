import SwiftUI

public struct M3Dialog: View {
    @Environment(\.m3ColorScheme) private var scheme
    @Environment(\.m3Shape) private var shape

    @Binding var isPresented: Bool
    let title: String
    var message: String?
    var confirmTitle: String = "OK"
    var dismissTitle: String = "Cancel"
    var onConfirm: (() -> Void)?

    public init(
        isPresented: Binding<Bool>,
        title: String,
        message: String? = nil,
        confirmTitle: String = "OK",
        dismissTitle: String = "Cancel",
        onConfirm: (() -> Void)? = nil
    ) {
        self._isPresented = isPresented
        self.title = title
        self.message = message
        self.confirmTitle = confirmTitle
        self.dismissTitle = dismissTitle
        self.onConfirm = onConfirm
    }

    public var body: some View {
        if isPresented {
            ZStack {
                Color.black.opacity(0.32).ignoresSafeArea()
                    .onTapGesture { isPresented = false }
                VStack(alignment: .leading, spacing: 16) {
                    M3Text(title, role: .headlineSmall, color: scheme.onSurface)
                    if let message {
                        M3Text(message, role: .bodyMedium, color: scheme.onSurfaceVariant)
                    }
                    HStack {
                        Spacer()
                        M3Button(dismissTitle, variant: .text) { isPresented = false }
                        if let onConfirm {
                            M3Button(confirmTitle, variant: .filled, action: {
                                onConfirm()
                                isPresented = false
                            })
                        }
                    }
                }
                .padding(24)
                .frame(maxWidth: 312)
                .background(scheme.surfaceContainerHigh)
                .clipShape(RoundedRectangle(cornerRadius: shape.extraLarge))
                .shadow(radius: 12)
            }
        }
    }
}
