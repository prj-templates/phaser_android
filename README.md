# Capacitor Demo App

A modern demonstration of Capacitor's native capabilities with a sleek UI.

## Features

- 📷 **Camera** - Take photos, select from gallery
- 📍 **Geolocation** - GPS coordinates, Maps integration
- 📱 **Device Info** - Model, OS, battery status
- 🌐 **Network** - Connection monitoring
- 🔔 **Notifications** - Local notifications
- 📳 **Haptics** - Vibration feedback
- 🔗 **Share** - System share sheet
- 📁 **Filesystem** - File operations

## Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Build and run on Android
pnpm run android
```

## Project Structure

```
.
├── src/
│   ├── main.js              # App entry
│   ├── style.css            # Modern UI
│   └── modules/             # Feature modules
│       ├── CameraModule.js
│       ├── GeolocationModule.js
│       ├── DeviceModule.js
│       ├── NetworkModule.js
│       ├── NotificationModule.js
│       ├── HapticsModule.js
│       ├── ShareModule.js
│       └── FilesystemModule.js
├── android/                 # Android project
├── capacitor.config.ts      # Capacitor config
└── index.html
```

## Permissions

Permissions are declared in `android/app/src/main/AndroidManifest.xml` and requested at runtime.

**Note**: After modifying AndroidManifest.xml, run:
```bash
pnpm run cap:sync
```

## Building APK

### Debug APK
```bash
cd android
./gradlew assembleDebug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK
```bash
cd android
./gradlew assembleRelease
# Output: android/app/build/outputs/apk/release/app-release-unsigned.apk
```

### Using Android Studio
```bash
pnpm run cap:open
# Build → Build Bundle(s) / APK(s) → Build APK(s)
```

## Tech Stack

- Capacitor 7.x
- Vite 6.x
- Vanilla JavaScript (ES6 Modules)
- Modern CSS (Gradients, Backdrop Filter, Animations)

## License

MIT
