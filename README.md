# Capacitor Demo App

A modern, feature-rich demonstration of Capacitor's native capabilities.

## Features

### 📷 Camera
- Take photos with device camera
- Select photos from gallery
- Image preview

### 📍 Geolocation
- Get current GPS coordinates
- Display latitude, longitude, altitude
- Speed and accuracy info
- Link to Google Maps

### 📱 Device Info
- Device model and manufacturer
- Operating system version
- Battery status
- Memory usage
- Unique device ID

### 🌐 Network
- Network connection type (WiFi/Cellular/None)
- Online/offline status
- Real-time network monitoring
- Connection type detection

### 🔔 Local Notifications
- Send instant notifications
- Schedule delayed notifications
- Permission handling

### 📳 Haptics
- Light, medium, heavy impact feedback
- Selection changed feedback
- Tactile user experience

### 🔗 Share
- Share text content
- Share URLs
- System share sheet integration

### 📁 Filesystem
- Create and write files
- Read file contents
- Delete files
- List directory contents

## Getting Started

### Prerequisites

- Node.js 16+
- Android Studio (for Android development)
- Android SDK with Platform 33+

### Installation

```bash
# Install dependencies
npm install

# Add Android platform
npm run cap:add

# Sync web assets to native project
npm run cap:sync
```

### Development

```bash
# Run development server
npm run dev
# Open http://localhost:3000
```

### Build & Run on Android

```bash
# Build and open in Android Studio
npm run android
```

Or manually:

```bash
# Build web assets
npm run build

# Sync to Android
npm run cap:sync

# Open Android Studio
npm run cap:open
```

Then click "Run" in Android Studio.

## Project Structure

```
.
├── src/
│   ├── main.js              # App entry point
│   ├── style.css            # Modern UI styles
│   └── modules/             # Feature modules
│       ├── CameraModule.js
│       ├── GeolocationModule.js
│       ├── DeviceModule.js
│       ├── NetworkModule.js
│       ├── NotificationModule.js
│       ├── HapticsModule.js
│       ├── ShareModule.js
│       └── FilesystemModule.js
├── index.html               # Main HTML
├── capacitor.config.ts      # Capacitor configuration
├── android/                 # Android native project (generated)
└── dist/                    # Build output
```

## Required Permissions

The app automatically requests these Android permissions when needed:

- `CAMERA` - For camera access
- `ACCESS_FINE_LOCATION` - For GPS
- `ACCESS_COARSE_LOCATION` - For GPS
- `POST_NOTIFICATIONS` - For local notifications (Android 13+)
- `READ_EXTERNAL_STORAGE` - For photo gallery
- `WRITE_EXTERNAL_STORAGE` - For filesystem

## Building for Production

1. Update version in `package.json`
2. Build web assets: `npm run build`
3. Sync to Android: `npm run cap:sync`
4. Open Android Studio: `npm run cap:open`
5. Build > Generate Signed Bundle / APK
6. Follow Android Studio's APK signing wizard

## Customization

### App Name & ID

Edit [`capacitor.config.ts`](capacitor.config.ts):

```typescript
const config: CapacitorConfig = {
  appId: 'com.yourcompany.appname',
  appName: 'Your App Name',
  // ...
};
```

### Theme Colors

Edit CSS variables in [`src/style.css`](src/style.css):

```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  /* ... */
}
```

## Tech Stack

- **Build Tool**: Vite 5.0
- **Framework**: Vanilla JavaScript (ES6 Modules)
- **Native Bridge**: Capacitor 5.5
- **Target**: Android (iOS support ready)
- **UI**: Modern CSS with gradients, backdrop-filter, animations

## Troubleshooting

### Android Studio Errors

If you see Gradle errors:
1. Open `android/` in Android Studio
2. Let Gradle sync complete
3. Update Android Gradle Plugin if prompted

### Plugin Not Working

```bash
# Re-sync native projects
npm run cap:sync
```

### Permissions Denied

Check `android/app/src/main/AndroidManifest.xml` has required permissions.

## License

MIT

## Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Capacitor Plugins](https://capacitorjs.com/docs/plugins)
- [Android Developer Guide](https://developer.android.com/)
