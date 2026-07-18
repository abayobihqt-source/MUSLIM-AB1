package com.muslim.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

/**
 * Re-schedules all notifications after device reboot.
 * Reads the saved notification settings from SharedPreferences (saved by
 * NotificationBridge) and re-creates the AlarmManager entries.
 *
 * Register in AndroidManifest:
 *   <receiver android:name=".BootReceiver" android:exported="true">
 *     <intent-filter>
 *       <action android:name="android.intent.action.BOOT_COMPLETED" />
 *     </intent-filter>
 *   </receiver>
 */
public class BootReceiver extends BroadcastReceiver {
    private static final String TAG = "BootReceiver";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) {
            Log.d(TAG, "Boot completed — re-scheduling notifications");
            NotificationBridge bridge = new NotificationBridge(context);
            bridge.rescheduleAllFromPrefs();
        }
    }
}
