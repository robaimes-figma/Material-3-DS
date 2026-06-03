import SwiftUI

public enum M3TypographyRole: String, CaseIterable, Sendable {
    case displayLarge
    case headlineSmall
    case titleLarge
    case titleMedium
    case bodyLarge
    case bodyMedium
    case bodySmall
    case labelLarge
    case labelMedium
}

public struct M3TypographyStyle: Sendable {
    public let size: CGFloat
    public let lineHeight: CGFloat
    public let weight: Font.Weight

    public func font() -> Font {
        .system(size: size, weight: weight)
    }
}

public enum M3Typography {
    public static func style(for role: M3TypographyRole) -> M3TypographyStyle {
        switch role {
        case .displayLarge:
            return .init(size: 57, lineHeight: 64, weight: .regular)
        case .headlineSmall:
            return .init(size: 24, lineHeight: 32, weight: .regular)
        case .titleLarge:
            return .init(size: 22, lineHeight: 28, weight: .regular)
        case .titleMedium:
            return .init(size: 16, lineHeight: 24, weight: .medium)
        case .bodyLarge:
            return .init(size: 16, lineHeight: 24, weight: .regular)
        case .bodyMedium:
            return .init(size: 14, lineHeight: 20, weight: .regular)
        case .bodySmall:
            return .init(size: 12, lineHeight: 16, weight: .regular)
        case .labelLarge:
            return .init(size: 14, lineHeight: 20, weight: .medium)
        case .labelMedium:
            return .init(size: 12, lineHeight: 16, weight: .medium)
        }
    }
}

public struct M3Text: View {
    let role: M3TypographyRole
    let text: String
    var color: Color?

    public init(_ text: String, role: M3TypographyRole, color: Color? = nil) {
        self.text = text
        self.role = role
        self.color = color
    }

    public var body: some View {
        let style = M3Typography.style(for: role)
        Text(text)
            .font(style.font())
            .lineSpacing(style.lineHeight - style.size)
            .foregroundStyle(color ?? Color.primary)
    }
}
