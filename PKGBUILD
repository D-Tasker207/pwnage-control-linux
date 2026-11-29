pkgname=pwnage-control
pkgver=0.1.2
pkgrel=1
pkgdesc="Unofficial Pwnage device configuration utility"
arch=('any')
url="https://pwnage.com/pages/drivers-hub"
license=('MIT')

depends=(
    'electron'
    'systemd'
)

package() {
    local appdir="$pkgdir/usr/lib/$pkgname"
    local project="$startdir"

    # Application metadata
    install -Dm644 "$project/package.json" \
        "$appdir/package.json"

    # Application source
    for file in main config permissions security; do
        install -Dm644 "$project/src/$file.js" \
            "$appdir/src/$file.js"
    done

    # Application assets
    install -Dm644 "$project/assets/icon.svg" \
        "$appdir/assets/icon.svg"

    # Executable
    install -Dm755 "$project/packaging/pwnage-control" \
        "$pkgdir/usr/bin/pwnage-control"

    # Desktop launcher
    install -Dm644 "$project/packaging/pwnage-control.desktop" \
        "$pkgdir/usr/share/applications/pwnage-control.desktop"

    # Application icon
    install -Dm644 "$project/assets/icon.svg" \
        "$pkgdir/usr/share/icons/hicolor/scalable/apps/pwnage-control.svg"

    # Hardware permissions
    install -Dm644 "$project/packaging/70-pwnage.rules" \
        "$pkgdir/usr/lib/udev/rules.d/70-pwnage.rules"

    # License
    install -Dm644 "$project/LICENSE" \
        "$pkgdir/usr/share/licenses/$pkgname/LICENSE"
}
