import SwiftUI

public struct M3ToggleButton: View {
    @Binding var isSelected: Bool
    let title: String
    var variant: M3ButtonVariant = .outlined
    let action: () -> Void

    public init(_ title: String, isSelected: Binding<Bool>, variant: M3ButtonVariant = .outlined, action: @escaping () -> Void) {
        self.title = title
        self._isSelected = isSelected
        self.variant = variant
        self.action = action
    }

    public var body: some View {
        M3Button(title, variant: isSelected ? .filled : variant, action: {
            isSelected.toggle()
            action()
        })
    }
}
