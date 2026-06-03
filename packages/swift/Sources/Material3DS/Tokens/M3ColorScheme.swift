import SwiftUI

/// Semantic color roles from the Figma M3 variable collection (`Schemes/*`).
public struct M3ColorScheme: Equatable, Sendable {
    public var primary: Color
    public var onPrimary: Color
    public var primaryContainer: Color
    public var onPrimaryContainer: Color
    public var secondary: Color
    public var onSecondary: Color
    public var secondaryContainer: Color
    public var onSecondaryContainer: Color
    public var tertiary: Color
    public var onTertiary: Color
    public var tertiaryContainer: Color
    public var onTertiaryContainer: Color
    public var error: Color
    public var onError: Color
    public var errorContainer: Color
    public var onErrorContainer: Color
    public var background: Color
    public var onBackground: Color
    public var surface: Color
    public var onSurface: Color
    public var surfaceVariant: Color
    public var onSurfaceVariant: Color
    public var outline: Color
    public var outlineVariant: Color
    public var inverseSurface: Color
    public var inverseOnSurface: Color
    public var inversePrimary: Color
    public var surfaceContainer: Color
    public var surfaceContainerHigh: Color
    public var surfaceContainerHighest: Color

    public static let light = M3TokenLoader.lightScheme
    public static let dark = M3TokenLoader.darkScheme
}

public enum M3ThemeMode: String, CaseIterable, Sendable {
    case light
    case dark
}
