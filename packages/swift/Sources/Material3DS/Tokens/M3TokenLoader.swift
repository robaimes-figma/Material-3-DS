import SwiftUI

enum M3TokenLoader {
    private struct TokenFile: Decodable {
        struct Schemes: Decodable {
            let light: [String: String]
            let dark: [String: String]
        }

        let colorSchemes: Schemes
    }

    static let lightScheme: M3ColorScheme = loadScheme(mode: .light)
    static let darkScheme: M3ColorScheme = loadScheme(mode: .dark)

    static let shape = M3Shape(
        none: 0,
        extraSmall: 4,
        small: 8,
        medium: 12,
        large: 16,
        extraLarge: 28,
        full: 1000
    )

    private static func loadScheme(mode: M3ThemeMode) -> M3ColorScheme {
        guard let url = Bundle.module.url(forResource: "tokens", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let file = try? JSONDecoder().decode(TokenFile.self, from: data)
        else {
            return fallbackScheme(mode: mode)
        }

        let map = mode == .light ? file.colorSchemes.light : file.colorSchemes.dark
        return M3ColorScheme(
            primary: color(map["primary"]),
            onPrimary: color(map["onPrimary"]),
            primaryContainer: color(map["primaryContainer"]),
            onPrimaryContainer: color(map["onPrimaryContainer"]),
            secondary: color(map["secondary"]),
            onSecondary: color(map["onSecondary"]),
            secondaryContainer: color(map["secondaryContainer"]),
            onSecondaryContainer: color(map["onSecondaryContainer"]),
            tertiary: color(map["tertiary"]),
            onTertiary: color(map["onTertiary"]),
            tertiaryContainer: color(map["tertiaryContainer"]),
            onTertiaryContainer: color(map["onTertiaryContainer"]),
            error: color(map["error"]),
            onError: color(map["onError"]),
            errorContainer: color(map["errorContainer"]),
            onErrorContainer: color(map["onErrorContainer"]),
            background: color(map["background"]),
            onBackground: color(map["onBackground"]),
            surface: color(map["surface"]),
            onSurface: color(map["onSurface"]),
            surfaceVariant: color(map["surfaceVariant"]),
            onSurfaceVariant: color(map["onSurfaceVariant"]),
            outline: color(map["outline"]),
            outlineVariant: color(map["outlineVariant"]),
            inverseSurface: color(map["inverseSurface"]),
            inverseOnSurface: color(map["inverseOnSurface"]),
            inversePrimary: color(map["inversePrimary"]),
            surfaceContainer: color(map["surfaceContainer"]),
            surfaceContainerHigh: color(map["surfaceContainerHigh"]),
            surfaceContainerHighest: color(map["surfaceContainerHighest"])
        )
    }

    private static func color(_ hex: String?) -> Color {
        guard let hex else { return .clear }
        return Color(hex: hex)
    }

    private static func fallbackScheme(mode: M3ThemeMode) -> M3ColorScheme {
        let hex = mode == .light
            ? ["primary": "#6750A4", "onPrimary": "#FFFFFF", "background": "#FEF7FF", "onBackground": "#1D1B20", "surface": "#FEF7FF", "onSurface": "#1D1B20"]
            : ["primary": "#D0BCFF", "onPrimary": "#381E72", "background": "#141218", "onBackground": "#E6E0E9", "surface": "#141218", "onSurface": "#E6E0E9"]
        return M3ColorScheme(
            primary: color(hex["primary"]),
            onPrimary: color(hex["onPrimary"]),
            primaryContainer: color(hex["primary"]),
            onPrimaryContainer: color(hex["onPrimary"]),
            secondary: color(hex["primary"]),
            onSecondary: color(hex["onPrimary"]),
            secondaryContainer: color(hex["primary"]),
            onSecondaryContainer: color(hex["onPrimary"]),
            tertiary: color(hex["primary"]),
            onTertiary: color(hex["onPrimary"]),
            tertiaryContainer: color(hex["primary"]),
            onTertiaryContainer: color(hex["onPrimary"]),
            error: .red,
            onError: .white,
            errorContainer: .red.opacity(0.2),
            onErrorContainer: .red,
            background: color(hex["background"]),
            onBackground: color(hex["onBackground"]),
            surface: color(hex["surface"]),
            onSurface: color(hex["onSurface"]),
            surfaceVariant: color(hex["surface"]),
            onSurfaceVariant: color(hex["onSurface"]).opacity(0.7),
            outline: color(hex["onSurface"]).opacity(0.5),
            outlineVariant: color(hex["onSurface"]).opacity(0.3),
            inverseSurface: color(hex["onSurface"]),
            inverseOnSurface: color(hex["surface"]),
            inversePrimary: color(hex["primary"]),
            surfaceContainer: color(hex["surface"]),
            surfaceContainerHigh: color(hex["surface"]),
            surfaceContainerHighest: color(hex["surface"])
        )
    }
}

public struct M3Shape: Sendable {
    public let none: CGFloat
    public let extraSmall: CGFloat
    public let small: CGFloat
    public let medium: CGFloat
    public let large: CGFloat
    public let extraLarge: CGFloat
    public let full: CGFloat

    public static let baseline = M3TokenLoader.shape
}

extension Color {
    init(hex: String) {
        let cleaned = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var value: UInt64 = 0
        Scanner(string: cleaned).scanHexInt64(&value)
        let r = Double((value >> 16) & 0xFF) / 255
        let g = Double((value >> 8) & 0xFF) / 255
        let b = Double(value & 0xFF) / 255
        self.init(red: r, green: g, blue: b)
    }
}
