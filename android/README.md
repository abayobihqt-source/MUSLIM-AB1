# Muslim — Android Native Notification Integration

This folder contains **complete, ready-to-use Android code** for enabling native
notifications in the Muslim PWA when it runs inside an Android WebView.

## The Fix: "Send Test Notification" does nothing

The root cause was that the JS-side `isNativeSupported()` check was too strict
(it required `window.AndroidNotifications.isSupported` to exist AND return true).
This is now fixed — the check only requires the `sendTestNotification` method to
exist on the bridge object.

The Android-side `NotificationBridge.sendTestNotification()` now calls
`NotificationManagerCompat.from(context).notify(...)` directly, which displays
the notification immediately.

## How it works

```
JS (PWA)                      Android (Java)
─────────────                 ─────────────────────────────────────
window.AndroidNotifications    NotificationBridge.sendTestNotification(json)
  .sendTestNotification(        → parses JSON
    JSON.stringify({...})       → picks channel (test/badge/reminder)
  )                             → NotificationCompat.Builder(...)
                                → NotificationManagerCompat.notify()
                                → ✅ notification appears immediately
```

## Files

| File | Purpose |
|---|---|
| `NotificationBridge.java` | JS interface (`window.AndroidNotifications`). Uses NotificationManagerCompat. Creates channels. |
| `NotificationScheduler.java` | AlarmManager scheduling (battery-efficient, doze-safe) |
| `NotificationReceiver.java` | Alarm fires → shows notification via bridge |
| `BootReceiver.java` | Re-schedules after device reboot |
| `MainActivity.java` | Injects bridge + requests permission + handles deep links |

## Integration (5 steps)

### 1. Add the AndroidX dependency

In `app/build.gradle`:
```gradle
dependencies {
    implementation 'androidx.core:core:1.12.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'androidx.activity:activity:1.8.0'
}
```

### 2. Copy the Java files

Place them in `app/src/main/java/com/muslim/app/` (or adjust the package name at the top of each file).

### 3. Create the notification icon

Create `app/src/main/res/drawable/ic_notification.xml` — a simple white icon (24x24dp):
```xml
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp" android:height="24dp"
    android:viewportWidth="24" android:viewportHeight="24"
    android:tint="#FFFFFF">
    <path android:fillColor="@android:color/white"
        android:pathData="M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10 10,-4.48 10,-10S17.52,2 12,2zM12,18c-1.1,0 -2,-0.9 -2,-2h4c0,1.1 -0.9,2 -2,2zM17,15H7v-1h10v1zM17,13H7L12,6l5,7z"/>
</vector>
```

### 4. Update AndroidManifest.xml

```xml
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />

<application ...>
    <activity android:name=".MainActivity" android:exported="true">
        <intent-filter>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LAUNCHER" />
        </intent-filter>
    </activity>

    <receiver android:name=".NotificationReceiver" android:exported="false" />
    <receiver android:name=".BootReceiver" android:exported="true">
        <intent-filter>
            <action android:name="android.intent.action.BOOT_COMPLETED" />
        </intent-filter>
    </receiver>
</application>
```

### 5. Build the PWA and copy into assets

```bash
cd AB1 && npm run build
# Copy dist/ contents to app/src/main/assets/web/
```

```java
// MainActivity loads:
webView.loadUrl("file:///android_asset/web/index.html");
```

## How "Send Test Notification" works now

1. User taps "Send Test Notification" in the PWA
2. JS calls `window.AndroidNotifications.sendTestNotification('{"type":"adhkar","title":"📿 ذِكْرُ اللَّهِ","message":"...","deepLink":"#/adhkar"}')`
3. `NotificationBridge.sendTestNotification(json)` parses the JSON
4. Picks the `muslim_test` channel (or `muslim_badges` for badge type)
5. Builds a `NotificationCompat` with the title + message
6. Calls `NotificationManagerCompat.from(context).notify(notifId, builder.build())`
7. **The notification appears immediately on the device** ✅

## Notification channels (Android 8+)

| Channel ID | Name | Importance | Used for |
|---|---|---|---|
| `muslim_reminders` | Daily Reminders | DEFAULT | Morning, Evening, Adhkar, Dua, Hadith, History, Quiz, Streak, Progress |
| `muslim_badges` | Badge Unlocked | HIGH | Badge unlock notifications |
| `muslim_test` | Developer Tests | HIGH | Founder Developer Tools test notifications |

## Deep linking

When a notification is tapped:
1. `NotificationReceiver` built a `PendingIntent` that launches `MainActivity` with `deepLink` extra
2. `MainActivity.handleDeepLink()` injects it: `localStorage.setItem('ab1:pendingDeepLink', '#/hadith')`
3. The PWA's `MainLayout` reads it on `focus`/`visibilitychange` and navigates

Works for:
- **App closed** → launches + navigates
- **Backgrounded** → brings to foreground + navigates
- **Already open** → switches immediately

## Battery efficiency

- `AlarmManager.setExactAndAllowWhileIdle()` — wakes the device only at the scheduled time (one-shot)
- `NotificationReceiver` re-schedules for the next day when it fires
- `BootReceiver` re-schedules all after reboot
- No background service running continuously
- The WebView JS only schedules/cancels — doesn't run in background

## Troubleshooting

| Problem | Fix |
|---|---|
| "Send Test Notification" does nothing | Ensure `NotificationBridge` is injected: `webView.addJavascriptInterface(bridge, "AndroidNotifications")`. Check `areNotificationsEnabled()` returns true. |
| Notification doesn't appear | Check `ic_notification.xml` exists in `res/drawable/`. Check permission granted (Android 13+). Check Logcat for `MuslimNotifBridge` errors. |
| `SecurityException` on notify | POST_NOTIFICATIONS permission not granted. The bridge logs this error. |
| Notifications don't survive reboot | Register `BootReceiver` in manifest for `BOOT_COMPLETED`. |
| Alarm doesn't fire on Samsung doze | Using `setExactAndAllowWhileIdle` — but Samsung's aggressive battery saver may still block. Add app to battery optimization whitelist. |
