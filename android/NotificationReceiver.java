package com.muslim.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

/**
 * Receives an AlarmManager alarm → builds + shows the notification immediately
 * via NotificationManagerCompat (through the NotificationBridge).
 *
 * When the user taps the notification, MainActivity is launched with the
 * deepLink extra, which is injected into the WebView's localStorage so the
 * Muslim PWA can navigate to the correct page on focus.
 */
public class NotificationReceiver extends BroadcastReceiver {
    private static final String TAG = "NotifReceiver";

    @Override
    public void onReceive(Context context, Intent intent) {
        Log.d(TAG, "Received alarm, showing notification");

        String id = intent.getStringExtra("id");
        int notifId = intent.getIntExtra("notifId", 0);
        String type = intent.getStringExtra("type");
        String title = intent.getStringExtra("title");
        String message = intent.getStringExtra("message");
        String deepLink = intent.getStringExtra("deepLink");
        String time = intent.getStringExtra("time");

        if (title == null) title = "Muslim";
        if (message == null) message = "ذكر الله";
        if (deepLink == null) deepLink = "#/";
        if (type == null) type = "reminder";

        // Determine channel
        String channelId = "badge".equals(type)
            ? NotificationBridge.CHANNEL_BADGES
            : NotificationBridge.CHANNEL_REMINDERS;

        // Show the notification via the bridge (uses NotificationManagerCompat)
        NotificationBridge bridge = new NotificationBridge(context);
        bridge.showNotification(type, title, message, deepLink, channelId, notifId);

        // Re-schedule for tomorrow if this was a daily reminder with a time
        if (time != null && !time.isEmpty()) {
            NotificationScheduler scheduler = new NotificationScheduler(context);
            scheduler.schedule(notifId, id, type, title, message, deepLink, time);
        }
    }
}
