# Android - midigen

IT: app WebView offline, zero dipendenze. Sorgenti in `android/`, i file web restano in root (single source).

## Build locale
```sh
sh android/copy-www.sh
# apri android/ in Android Studio (JDK 17) e premi Run, oppure:
cd android && gradle assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk -> copia sul telefono e installa (sideload ditta)
```

EN: offline WebView app, zero deps. Run copy-www.sh first, then assembleDebug. APK is a build product (Actions artifacts), not committed to git.

BoduareLabs (c)
