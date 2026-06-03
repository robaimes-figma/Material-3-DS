// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "Material3DS",
    platforms: [
        .iOS(.v16),
        .macOS(.v13),
    ],
    products: [
        .library(
            name: "Material3DS",
            targets: ["Material3DS"]
        ),
    ],
    targets: [
        .target(
            name: "Material3DS",
            resources: [.process("Resources")]
        ),
    ]
)
