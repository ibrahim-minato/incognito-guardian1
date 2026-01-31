# Incognito Guardian - Android Prototype

This folder contains the complete source code for the "Incognito Guardian" Android application.

## How to Run

### Option 1: Android Studio (Recommended)
1. Download this entire `android-project` folder to your local machine.
2. Open Android Studio.
3. Select **File > Open** and choose the `android-project` folder.
4. Wait for Gradle to sync.
5. Connect an Android device or start an Emulator.
6. Click the **Run** button (Green arrow).

### Option 2: Replit Android Environment
If you are moving this to a Replit Android Repl:
1. Copy the contents of `android-project/` to the root of your Android Repl.
2. Ensure the `.replit` file is configured for Android (usually standard in Android templates).
3. Hit Run.

## Testing the Prototype
1. **Install** the app on your device/emulator.
2. Open the **Incognito Guardian** app.
3. Click **"Enable Accessibility Service"**.
   - You will be redirected to system settings.
   - Find "Incognito Detector Service" in the list.
   - Toggle it **ON** and allow permissions.
4. Go back to the app. The status should say "Service is ACTIVE" (in Green).
5. Open **Chrome** or **Firefox**.
6. Open an **Incognito Tab**.
   - The app should detect the "Incognito" text.
   - It will automatically force the phone to the **Home Screen**.
   - It will show a Toast message: "Incognito Mode is Disabled by Guardian!".
7. Open the app again and click **"Parent Settings"**.
8. Enter PIN: `1234`.
9. You can view the logs of blocked attempts at the bottom of the screen.

## Project Structure
- `app/src/main/java/com/incognitoguardian/`
  - `MainActivity.kt`: Home screen.
  - `SettingsActivity.kt`: Admin panel.
  - `IncognitoDetectorService.kt`: The core logic that monitors the screen.
- `app/src/main/res/layout/`: XML UI layouts.
- `app/src/main/AndroidManifest.xml`: Permissions and service declarations.
