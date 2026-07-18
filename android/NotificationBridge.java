package com.muslim.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import android.webkit.JavascriptInterface;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

/**
 * NotificationBridge — JS interface injected into the WebView as
 * `window.AndroidNotifications`.
 *
 * The Muslim PWA calls these methods to schedule, cancel, and send
 * immediate (test) notifications.
 *
 * Inject in MainActivity:
 *   webView.addJavascriptInterface(new NotificationBridge(this), "AndroidNotifications");
 *
 * This class uses NotificationManagerCompat (AndroidX) for posting notifications,
 * which handles Android 8+ channel requirements automatically.
 */
public class NotificationBridge {
    private static final String TAG = "MuslimNotifBridge";

    public static final String CHANNEL_REMINDERS = "muslim_reminders";
    public static final String CHANNEL_BADGES = "muslim_badges";
    public static final String CHANNEL_TEST = "muslim_test";

    private static final String PREFS_NAME = "muslim_notifs";
    private static final String KEY_SCHEDULED = "scheduled";
    private static final int NOTIF_ID_BASE = 50000;

    private final Context context;
    private final NotificationScheduler scheduler;

    public NotificationBridge(Context context) {
        this.context = context.getApplicationContext();
        this.scheduler = new NotificationScheduler(this.context);
        createNotificationChannels();
    }

    // ---- Notification channels (required for Android 8+) -------------------

    private void createNotificationChannels() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        // Daily reminders channel (default importance)
        NotificationChannel reminders = new NotificationChannel(
            CHANNEL_REMINDERS,
            "Daily Reminders",
            NotificationManager.IMPORTANCE_DEFAULT
        );
        reminders.setDescription("Morning, evening, adhkar, dua, hadith, and other daily reminders");
        nm.createNotificationChannel(reminders);

        // Badge unlocks channel (high importance — should pop on screen)
        NotificationChannel badges = new NotificationChannel(
            CHANNEL_BADGES,
            "Badge Unlocked",
            NotificationManager.IMPORTANCE_HIGH
        );
        badges.setDescription("Notifications when you unlock a new badge");
        nm.createNotificationChannel(badges);

        // Developer test channel (high importance for immediate visibility)
        NotificationChannel test = new NotificationChannel(
            CHANNEL_TEST,
            "Developer Tests",
            NotificationManager.IMPORTANCE_HIGH
        );
        test.setDescription("Test notifications from the Founder Developer Tools");
        nm.createNotificationChannel(test);
    }

    // ---- JS-exposed methods -------------------------------------------------

    /**
     * Called by JS to check if native notifications are supported.
     * Always returns true since this bridge only exists when the native side is wired up.
     */
    @JavascriptInterface
    public boolean isSupported() {
        return areNotificationsEnabled();
    }

    /**
     * Check if the user has granted POST_NOTIFICATIONS permission (Android 13+).
     */
    public boolean areNotificationsEnabled() {
        return NotificationManagerCompat.from(context).areNotificationsEnabled();
    }

    /**
     * Send an IMMEDIATE notification — this is what "Send Test Notification" calls.
     * The notification appears instantly using NotificationManagerCompat.notify().
     *
     * @param json JSON string: { type, title, message, deepLink }
     */
    @JavascriptInterface
    public void sendTestNotification(String json) {
        Log.d(TAG, "sendTestNotification called with: " + json);
        try {
            JSONObject p = new JSONObject(json);
            String type = p.optString("type", "test");
            String title = p.optString("title", "Muslim");
            String message = p.optString("message", "Test notification");
            String deepLink = p.optString("deepLink", "#/");

            // Pick the channel based on type
            String channelId;
            if ("badge".equals(type)) {
                channelId = CHANNEL_BADGES;
            } else {
                channelId = CHANNEL_TEST;
            }

            showNotification(type, title, message, deepLink, channelId, 999);
            Log.d(TAG, "Notification shown: " + title);
        } catch (Exception e) {
            Log.e(TAG, "sendTestNotification failed", e);
        }
    }

    /**
     * Schedule a daily notification at a specific time.
     * @param json JSON string: { id, type, title, message, deepLink, time }
     */
    @JavascriptInterface
    public void scheduleNotification(String json) {
        Log.d(TAG, "scheduleNotification: " + json);
        try {
            JSONObject p = new JSONObject(json);
            String id = p.optString("id", "");
            String type = p.optString("type", "reminder");
            String title = p.optString("title", "Muslim");
            String message = p.optString("message", "Reminder");
            String deepLink = p.optString("deepLink", "#/");
            String time = p.optString("time", null);

            // Persist to SharedPreferences so BootReceiver can re-schedule
            saveScheduled(id, type, title, message, deepLink, time);

            // Schedule via AlarmManager
            if (time != null && !time.isEmpty()) {
                int notifId = getNotifId(id);
                scheduler.schedule(notifId, id, type, title, message, deepLink, time);
            }
        } catch (Exception e) {
            Log.e(TAG, "scheduleNotification failed", e);
        }
    }

    /**
     * Cancel a scheduled notification by its ID.
     */
    @JavascriptInterface
    public void cancelNotification(String id) {
        try {
            int notifId = getNotifId(id);
            scheduler.cancel(notifId);
            removeScheduled(id);
        } catch (Exception e) {
            Log.e(TAG, "cancelNotification failed", e);
        }
    }

    /**
     * Cancel ALL scheduled notifications.
     */
    @JavascriptInterface
    public void cancelAll() {
        try {
            scheduler.cancelAll();
            clearScheduled();
            Log.d(TAG, "All scheduled notifications cancelled");
        } catch (Exception e) {
            Log.e(TAG, "cancelAll failed", e);
        }
    }

    /**
     * Get all scheduled notifications (for the Status panel).
     * @return JSON array string
     */
    @JavascriptInterface
    public String getAllScheduled() {
        try {
            List<ScheduledNotif> list = getScheduledList();
            JSONArray arr = new JSONArray();
            for (ScheduledNotif n : list) {
                arr.put(n.toJson());
            }
            return arr.toString();
        } catch (Exception e) {
            return "[]";
        }
    }

    /**
     * Get diagnostics info (for the Diagnostics panel).
     * @return JSON string
     */
    @JavascriptInterface
    public String getDiagnostics() {
        try {
            JSONObject diag = new JSONObject();
            diag.put("nativeBridge", true);
            diag.put("notificationsEnabled", areNotificationsEnabled());
            diag.put("sdkInt", Build.VERSION.SDK_INT);
            diag.put("channelsCreated", Build.VERSION.SDK_INT >= Build.VERSION_CODES.O);
            diag.put("scheduledCount", getScheduledList().size());
            diag.put("packageName", context.getPackageName());
            return diag.toString();
        } catch (Exception e) {
            return "{\"error\":\"" + e.getMessage() + "\"}";
        }
    }

    // ---- Core notification display (used by both test + scheduled) ----------

    /**
     * Build and show a notification immediately using NotificationManagerCompat.
     * This is the single method that actually displays a notification.
     */
    public void showNotification(String type, String title, String message, String deepLink, String channelId, int notifId) {
        // Build the tap intent — opens MainActivity with the deep link
        Intent tapIntent = new Intent(context, MainActivity.class);
        tapIntent.putExtra("deepLink", deepLink);
        tapIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);

        PendingIntent pendingIntent = PendingIntent.getActivity(
            context, notifId, tapIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        // Build the notification
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, channelId)
            .setSmallIcon(context.getResources().getIdentifier("ic_notification", "drawable", context.getPackageName()))
            .setContentTitle(title)
            .setContentText(message)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(message))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(pendingIntent)
            .setCategory(NotificationCompat.CATEGORY_REMINDER);

        // Post it via NotificationManagerCompat
        try {
            NotificationManagerCompat.from(context).notify(notifId, builder.build());
            Log.d(TAG, "✅ Notification posted: id=" + notifId + " title=" + title);
        } catch (SecurityException e) {
            // Android 13+ POST_NOTIFICATIONS permission not granted
            Log.e(TAG, "❌ Cannot post notification — permission denied. Request POST_NOTIFICATIONS.", e);
        }
    }

    // ---- SharedPreferences for scheduled notifs (survives reboot) -----------

    private static class ScheduledNotif {
        String id, type, title, message, deepLink, time;
        ScheduledNotif(String id, String type, String title, String message, String deepLink, String time) {
            this.id = id; this.type = type; this.title = title;
            this.message = message; this.deepLink = deepLink; this.time = time;
        }
        JSONObject toJson() throws Exception {
            JSONObject o = new JSONObject();
            o.put("id", id); o.put("type", type); o.put("title", title);
            o.put("message", message); o.put("deepLink", deepLink); o.put("time", time);
            return o;
        }
    }

    private void saveScheduled(String id, String type, String title, String message, String deepLink, String time) {
        try {
            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            JSONArray arr = new JSONArray(prefs.getString(KEY_SCHEDULED, "[]"));
            // Remove existing entry with same id
            JSONArray filtered = new JSONArray();
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                if (!id.equals(o.optString("id"))) filtered.put(o);
            }
            JSONObject entry = new JSONObject();
            entry.put("id", id); entry.put("type", type); entry.put("title", title);
            entry.put("message", message); entry.put("deepLink", deepLink); entry.put("time", time);
            filtered.put(entry);
            prefs.edit().putString(KEY_SCHEDULED, filtered.toString()).apply();
        } catch (Exception e) {
            Log.e(TAG, "saveScheduled failed", e);
        }
    }

    private void removeScheduled(String id) {
        try {
            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            JSONArray arr = new JSONArray(prefs.getString(KEY_SCHEDULED, "[]"));
            JSONArray filtered = new JSONArray();
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                if (!id.equals(o.optString("id"))) filtered.put(o);
            }
            prefs.edit().putString(KEY_SCHEDULED, filtered.toString()).apply();
        } catch (Exception e) {
            Log.e(TAG, "removeScheduled failed", e);
        }
    }

    private void clearScheduled() {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit().remove(KEY_SCHEDULED).apply();
    }

    private List<ScheduledNotif> getScheduledList() {
        List<ScheduledNotif> list = new ArrayList<>();
        try {
            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            JSONArray arr = new JSONArray(prefs.getString(KEY_SCHEDULED, "[]"));
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                list.add(new ScheduledNotif(
                    o.optString("id"), o.optString("type"), o.optString("title"),
                    o.optString("message"), o.optString("deepLink"), o.optString("time")
                ));
            }
        } catch (Exception e) {
            Log.e(TAG, "getScheduledList failed", e);
        }
        return list;
    }

    /**
     * Re-schedule all saved notifications (called by BootReceiver after reboot).
     */
    public void rescheduleAllFromPrefs() {
        List<ScheduledNotif> list = getScheduledList();
        for (ScheduledNotif n : list) {
            if (n.time != null && !n.time.isEmpty()) {
                int notifId = getNotifId(n.id);
                scheduler.schedule(notifId, n.id, n.type, n.title, n.message, n.deepLink, n.time);
            }
        }
        Log.d(TAG, "Re-scheduled " + list.size() + " notifications from prefs");
    }

    private int getNotifId(String id) {
        return NOTIF_ID_BASE + Math.abs(id.hashCode() % 10000);
    }
}
