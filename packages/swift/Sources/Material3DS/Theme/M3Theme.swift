import SwiftUI

private struct M3ColorSchemeKey: EnvironmentKey {
    static let defaultValue = M3ColorScheme.light
}

private struct M3ThemeModeKey: EnvironmentKey {
    static let defaultValue = M3ThemeMode.light
}

private struct M3ShapeKey: EnvironmentKey {
    static let defaultValue = M3Shape.baseline
}

public extension EnvironmentValues {
    var m3ColorScheme: M3ColorScheme {
        get { self[M3ColorSchemeKey.self] }
        set { self[M3ColorSchemeKey.self] = newValue }
    }

    var m3ThemeMode: M3ThemeMode {
        get { self[M3ThemeModeKey.self] }
        set { self[M3ThemeModeKey.self] = newValue }
    }

    var m3Shape: M3Shape {
        get { self[M3ShapeKey.self] }
        set { self[M3ShapeKey.self] = newValue }
    }
}

public struct M3Theme<Content: View>: View {
    @Binding private var mode: M3ThemeMode
    private let content: Content

    public init(mode: Binding<M3ThemeMode>, @ViewBuilder content: () -> Content) {
        self._mode = mode
        self.content = content()
    }

    public var body: some View {
        let scheme = mode == .light ? M3ColorScheme.light : M3ColorScheme.dark
        content
            .environment(\.m3ColorScheme, scheme)
            .environment(\.m3ThemeMode, mode)
            .environment(\.m3Shape, .baseline)
            .background(scheme.background.ignoresSafeArea())
            .preferredColorScheme(mode == .dark ? .dark : .light)
    }
}
